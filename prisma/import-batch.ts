import { writeFileSync } from "node:fs";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient, type Prisma } from "../src/generated/prisma/client";
import { batch20261229 } from "./batches/lot-2026-12-29";
import { batch20261230 } from "./batches/lot-2026-12-30";
import { batch20261231 } from "./batches/lot-2026-12-31";
import { batch20270102 } from "./batches/lot-2027-01-02";
import type { Batch } from "./import-batch-core";
import { findConflicts, nameKey, validateBatch, type ExistingProvider } from "./import-batch-core";

// Importator generalizat pe loturi (modelul lotului fix de 3, parametrizat).
// Moduri: --batch <lot-id> (implicit lot-2027-01-02) + --check (offline) |
//         --backup <fișier> | --dry-run | (implicit) import
//         | --verify-live | --rollback
// Scrierea în producție cere workflow_dispatch pe main + ALLOW_PUBLIC_PROVIDER_IMPORT.
// Tranzacție serializabilă: la eșec/conflict nu se scrie nimic (restaurare = rollback DB).
// Reluare idempotentă: fișele deja importate din același lot se sar; conflictele
// (slug cu alt conținut, CIP duplicat, nume+afiliere) opresc lotul pentru aprobare.
// Fișele NECESITA_APROBARE se salvează doar ca Proposal, niciodată publicate automat.

const BATCHES: Record<string, Batch> = {
  "lot-2026-12-29": batch20261229,
  "lot-2026-12-30": batch20261230,
  "lot-2026-12-31": batch20261231,
  "lot-2027-01-02": batch20270102,
};
const args = process.argv.slice(2);
const batchFlag = args.indexOf("--batch");
const batchId = batchFlag >= 0 ? args[batchFlag + 1] : Object.keys(BATCHES).sort().at(-1);
const batch: Batch = BATCHES[batchId] ?? (() => {
  throw Error(`Lot necunoscut: ${batchId ?? "(lipsă)"}. Loturi disponibile: ${Object.keys(BATCHES).join(", ")}`);
})();
const mode = args.includes("--check") ? "check"
  : args.includes("--backup") ? "backup"
  : args.includes("--dry-run") ? "dry-run"
  : args.includes("--verify-live") ? "verify-live"
  : args.includes("--rollback") ? "rollback" : "import";

function guard() {
  if (!process.env.DATABASE_URL || process.env.ALLOW_PUBLIC_PROVIDER_IMPORT !== "true" ||
      !["workflow_dispatch","push","schedule"].includes(process.env.GITHUB_EVENT_NAME ?? "") ||
      process.env.GITHUB_REF !== "refs/heads/main" ||
      process.env.GITHUB_REPOSITORY !== "iverzet/andrologi" || process.env.VERCEL)
    throw Error("Import neautorizat sau DATABASE_URL lipsește (secret neadăugat?)");
}
function db() {
  return new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL, max: 1 }), log: [] });
}

async function existingProviders(client: PrismaClient): Promise<ExistingProvider[]> {
  const providers = await client.provider.findMany({
    select: { slug: true, name: true, professionalId: true, isPublished: true,
      locations: { select: { clinicName: true } },
      proposals: { where: { site: batch.site, state: "PUBLICATA" }, select: { id: true } } },
  });
  return providers.map((p) => ({
    slug: p.slug, name: p.name, professionalId: p.professionalId, isPublished: p.isPublished,
    clinicNames: p.locations.map((l) => l.clinicName ?? "").filter(Boolean),
    alreadyImported: p.proposals.length > 0,
  }));
}

async function backup(client: PrismaClient, path: string) {
  // Doar tabele de catalog public; fără date de pacienți (Lead/Review/Claim/Admin excluse).
  const tables: Record<string, unknown> = {};
  const grab = async (name: string, fn: () => Promise<unknown>) => {
    try { tables[name] = await fn(); } catch { tables[name] = "indisponibil (tabel absent înainte de migrare)"; }
  };
  await grab("provider", () => client.provider.findMany());
  await grab("location", () => client.location.findMany());
  await grab("service", () => client.service.findMany());
  await grab("providerService", () => client.providerService.findMany());
  await grab("specialty", () => client.specialty.findMany());
  await grab("credential", () => client.credential.findMany());
  await grab("practice", () => client.practice.findMany());
  await grab("practiceService", () => client.practiceService.findMany());
  await grab("proposal", () => client.proposal.findMany());
  const counts = Object.fromEntries(Object.entries(tables)
    .map(([k, v]) => [k, Array.isArray(v) ? v.length : v]));
  writeFileSync(path, JSON.stringify({ batch: batch.id, at: new Date().toISOString(), counts, tables }, null, 1));
  console.log("Backup catalog scris:", path, counts);
}

async function upsertProposals(
  tx: Prisma.TransactionClient,
  providerId: string | null, entityKey: string,
  proposals: typeof batch.providers[number]["proposals"],
  state: "PUBLICATA" | "NECESITA_APROBARE" | "DE_VERIFICAT" | "RESPINSA",
) {
  for (const proposal of proposals) {
    const found = await tx.proposal.findFirst({
      where: { site: batch.site, entityKey, field: proposal.field, proposedValue: proposal.proposedValue },
    });
    const entry = { at: new Date().toISOString(), batch: batch.id, state };
    if (found) {
      const previous = Array.isArray(found.history) ? found.history : [];
      await tx.proposal.update({ where: { id: found.id },
        data: { state, providerId: providerId ?? found.providerId,
          history: [...previous, entry] as Prisma.InputJsonValue } });
    } else {
      await tx.proposal.create({ data: {
        site: batch.site, entityKey, providerId, field: proposal.field,
        proposedValue: proposal.proposedValue, oldValue: proposal.oldValue ?? null,
        sourceUrl: proposal.sourceUrl, verifiedAt: new Date(proposal.verifiedAt),
        state, reason: proposal.reason ?? null, history: [entry] as Prisma.InputJsonValue,
      } });
    }
  }
}

async function runImport(client: PrismaClient, dryRun: boolean) {
  const { publishable, held } = validateBatch(batch);
  const existing = await existingProviders(client);
  const conflicts = findConflicts(batch, existing);
  if (conflicts.length) {
    console.error("CONFLICTE (necesită aprobare, nimic scris):\n" + conflicts.join("\n"));
    throw Error("Conflict");
  }
  const already = publishable.filter((p) =>
    existing.some((e) => e.slug === p.slug && e.alreadyImported && nameKey(e.name) === nameKey(p.name)));
  const fresh = publishable.filter((p) => !already.includes(p));
  console.log(`Lot ${batch.id}: publicabile ${publishable.length} (noi ${fresh.length}, deja importate ${already.length}), reținute ${held.length}`);
  if (dryRun) { console.log("Dry-run OK, nicio scriere."); return; }

  const result = await client.$transaction(async (tx) => {
    const specialty = await tx.specialty.upsert({
      where: { code: "andrologie" }, update: {}, create: { code: "andrologie", name: "Andrologie" },
    });
    const before = await tx.provider.count({ where: { isPublished: true } });
    for (const p of fresh) {
      const provider = await tx.provider.create({ data: {
        name: p.name, slug: p.slug, kind: p.kind, description: p.description,
        sourceUrl: p.sourceUrl, sourceCollectedAt: new Date(p.verifiedAt),
        isPublished: true, verification: "VERIFIED", verifiedAt: new Date(),
        officialSpecialty: p.officialSpecialty ?? null,
        officialSpecialtySource: p.officialSpecialtySource ?? null,
        specialtyVerifiedInRegistry: p.specialtyVerifiedInRegistry ?? false,
        practiceAreas: p.practiceAreas,
        professionalId: p.professionalId ?? null,
        photoUrl: p.photoUrl ?? null, photoCredit: p.photoCredit ?? null,
        photoRights: p.photoRights ?? null, photoSourceUrl: p.photoSourceUrl ?? null,
        specialties: { create: { specialtyId: specialty.id } },
      } });
      for (const practice of p.practices) {
        const location = await tx.location.create({ data: {
          providerId: provider.id, clinicName: practice.clinicName, city: practice.city,
          county: practice.county, address: practice.address,
          phone: practice.phone ?? null, bookingPhone: practice.bookingPhone ?? null,
          bookingUrl: practice.bookingUrl ?? null,
        } });
        const practiceRow = await tx.practice.create({ data: {
          providerId: provider.id, locationId: location.id, clinicName: practice.clinicName,
          sourceUrl: practice.sourceUrl, verifiedAt: new Date(practice.verifiedAt),
        } });
        for (const s of practice.services) {
          const service = await tx.service.findFirst({ where: { name: s.name, category: s.category } })
            ?? await tx.service.create({ data: { name: s.name, category: s.category } });
          await tx.practiceService.create({ data: {
            practiceId: practiceRow.id, serviceId: service.id,
            price: s.price ?? null, currency: s.currency ?? "RON",
            priceSourceUrl: s.priceSourceUrl ?? null,
            priceVerifiedAt: s.priceVerifiedAt ? new Date(s.priceVerifiedAt) : null,
            sourceUrl: s.sourceUrl, verifiedAt: new Date(s.verifiedAt),
          } });
          await tx.providerService.upsert({
            where: { providerId_serviceId: { providerId: provider.id, serviceId: service.id } },
            update: {},
            create: { providerId: provider.id, serviceId: service.id,
              minPrice: s.price ?? null, maxPrice: s.price ?? null, currency: s.currency ?? "RON",
              priceSourceUrl: s.priceSourceUrl ?? null,
              priceVerifiedAt: s.priceVerifiedAt ? new Date(s.priceVerifiedAt) : null },
          });
        }
      }
      await upsertProposals(tx, provider.id, p.slug, p.proposals, "PUBLICATA");
      await tx.auditLog.create({ data: { action: `import-batch:${batch.id}`, targetId: provider.id, targetType: "Provider" } });
    }
    for (const p of held)
      await upsertProposals(tx, null, p.slug, p.proposals,
        p.state === "NECESITA_APROBARE" ? "NECESITA_APROBARE" : p.state === "RESPINSA" ? "RESPINSA" : "DE_VERIFICAT");
    const after = await tx.provider.count({ where: { isPublished: true } });
    if (after !== before + fresh.length) throw Error("Total publicat incorect după import");
    return { before, after, added: fresh.length, skipped: already.length, held: held.length };
  }, { isolationLevel: "Serializable", timeout: 90000 });
  console.log("Import confirmat", result);
  for (const p of publishable) console.log(`https://andrologi.ro/medici/${p.slug}`);
}

async function verifyLive() {
  const { publishable } = validateBatch(batch);
  for (const p of publishable) {
    const url = `https://andrologi.ro/medici/${p.slug}`;
    let ok = false, detail = "";
    for (let attempt = 1; attempt <= 6 && !ok; attempt++) {
      try {
        const res = await fetch(url, { redirect: "follow" });
        const html = await res.text();
        const surname = p.name.split(" ").at(-1) ?? p.name;
        ok = res.status === 200 && html.includes(surname) &&
          html.includes(`rel="canonical"`) && html.includes(`/medici/${p.slug}`);
        detail = `HTTP ${res.status}, nume ${html.includes(surname)}, canonical ${html.includes(`/medici/${p.slug}`)}`;
      } catch (error) { detail = String(error); }
      if (!ok && attempt < 6) await new Promise((r) => setTimeout(r, 30000));
    }
    console.log(url, ok ? "OK" : `EȘEC (${detail})`);
    if (!ok) throw Error(`Verificare live eșuată: ${url}`);
  }
  // Sitemapul se regenerează periodic (revalidate 3600): raportat, nu blocant.
  try {
    const xml = await (await fetch("https://andrologi.ro/sitemap.xml")).text();
    for (const p of publishable)
      console.log(`sitemap ${p.slug}:`, xml.includes(`/medici/${p.slug}`) ? "prezent" : "încă absent (regenerare periodică)");
  } catch { console.log("sitemap: neverificabil acum"); }
}

async function rollback(client: PrismaClient) {
  // Restaurare fără ștergeri: doar fișele acestui lot (Proposal PUBLICATA) se dezpublică.
  const { publishable } = validateBatch(batch);
  for (const p of publishable) {
    const provider = await client.provider.findUnique({ where: { slug: p.slug },
      include: { proposals: { where: { site: batch.site, state: "PUBLICATA" } } } });
    if (provider && provider.proposals.length) {
      await client.provider.update({ where: { id: provider.id }, data: { isPublished: false } });
      console.log("Dezpublicat (rollback lot):", p.slug);
    } else console.log("Nimic de dezpublicat pentru:", p.slug);
  }
}

async function main() {
  const { publishable, held } = validateBatch(batch);
  if (mode === "check") {
    console.log(`Validare offline OK: ${publishable.length} publicabile, ${held.length} reținute (nepublicate automat)`);
    for (const p of publishable) console.log("VALIDATA", p.slug);
    for (const p of held) console.log(p.state, p.slug);
    return;
  }
  if (mode === "verify-live") { await verifyLive(); return; }
  guard();
  const client = db();
  try {
    if (mode === "backup") await backup(client, args[args.indexOf("--backup") + 1] || "backup-catalog.json");
    else if (mode === "rollback") await rollback(client);
    else await runImport(client, mode === "dry-run");
  } finally { await client.$disconnect(); }
}

main().catch((error) => {
  console.error("Oprit:", error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
