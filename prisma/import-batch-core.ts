// Logică pură pentru importul pe loturi (fără acces la baza de date).
// Generalizează modelul lotului fix de 3 (import-verified.ts): lot parametrizat,
// validare offline, conflicte raportate, niciodată publicare automată a
// fișelor în starea NECESITA_APROBARE / DE_VERIFICAT / RESPINSA.

export type ProposalState = "DE_VERIFICAT" | "VALIDATA" | "NECESITA_APROBARE" | "PUBLICATA" | "RESPINSA";
export type ServiceCategory =
  | "ANDROLOGIE" | "INFERTILITATE_MASCULINA" | "DISFUNCTIE_ERECTILA"
  | "SANATATE_SEXUALA" | "DIAGNOSTIC" | "UROLOGIE";

export const PRACTICE_AREAS = [
  "Andrologie", "Infertilitate masculină", "Disfuncție erectilă", "Sănătate sexuală masculină",
] as const;

export type BatchService = {
  name: string;
  category: ServiceCategory;
  price?: number;
  currency?: string;
  priceSourceUrl?: string;
  priceVerifiedAt?: string;
  sourceUrl: string;
  verifiedAt: string;
};

export type BatchPractice = {
  clinicName: string;
  city: string;
  county: string;
  address: string;
  phone?: string;
  bookingUrl?: string;
  bookingPhone?: string;
  sourceUrl: string;
  verifiedAt: string;
  services: BatchService[];
};

export type BatchProposal = {
  field: string;
  proposedValue: string;
  oldValue?: string;
  sourceUrl: string;
  verifiedAt: string;
  reason?: string;
};

export type BatchProvider = {
  name: string;
  slug: string;
  kind: "DOCTOR" | "CLINIC";
  state: ProposalState;
  description: string;
  sourceUrl: string;
  verifiedAt: string;
  // Specialitatea oficială (declarată de furnizor sau din Registrul Medicilor)
  // este separată de aria de practică andrologică.
  officialSpecialty?: string;
  officialSpecialtySource?: string;
  specialtyVerifiedInRegistry?: boolean;
  practiceAreas: string[];
  professionalId?: string; // CIP; necunoscut = absent, niciodată inventat
  photoUrl?: string;
  photoCredit?: string;
  photoRights?: string;
  photoSourceUrl?: string;
  practices: BatchPractice[];
  proposals: BatchProposal[];
};

export type Batch = { id: string; site: string; providers: BatchProvider[] };

export function nameKey(name: string): string {
  return name.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w && !["dr", "doctor", "prof", "univ", "conf", "med", "hab"].includes(w))
    .sort().join(" ");
}

const ANDRO_CATEGORIES: ServiceCategory[] = [
  "ANDROLOGIE", "INFERTILITATE_MASCULINA", "DISFUNCTIE_ERECTILA", "SANATATE_SEXUALA",
];

function https(url: string | undefined): boolean {
  try { return !!url && new URL(url).protocol === "https:"; } catch { return false; }
}
function dateOk(value: string | undefined): boolean {
  return !!value && !Number.isNaN(Date.parse(value));
}

export function validateBatch(batch: Batch): { publishable: BatchProvider[]; held: BatchProvider[] } {
  if (!batch.id || !batch.providers.length) throw Error("Lot gol sau fără identificator");
  const slugs = new Set<string>(), profIds = new Set<string>(), nameClinic = new Set<string>();
  for (const p of batch.providers) {
    const fail = (why: string) => { throw Error(`Candidat invalid (${p.slug}): ${why}`); };
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.slug)) fail("slug invalid");
    if (slugs.has(p.slug)) fail("slug duplicat în lot");
    slugs.add(p.slug);
    if (p.state === "PUBLICATA") fail("starea PUBLICATA nu este permisă la intrare");
    if (!https(p.sourceUrl) || !dateOk(p.verifiedAt)) fail("sursă/dată de verificare lipsă");
    if (p.professionalId) {
      if (profIds.has(p.professionalId)) fail("identificator profesional duplicat în lot");
      profIds.add(p.professionalId);
    }
    // Foto fără drepturi clare de republicare = fără foto. Creditul singur nu e permisiune.
    if (p.photoUrl && (!p.photoCredit || !p.photoRights || !https(p.photoSourceUrl)))
      fail("fotografie fără credit/drepturi/sursă complete");
    for (const area of p.practiceAreas)
      if (!(PRACTICE_AREAS as readonly string[]).includes(area)) fail(`arie de practică necunoscută: ${area}`);
    for (const practice of p.practices) {
      const key = `${nameKey(p.name)}|${nameKey(practice.clinicName)}`;
      if (nameClinic.has(key)) fail("duplicat nume+afiliere în lot");
      nameClinic.add(key);
      if (!practice.clinicName || !practice.city || !practice.county || !practice.address)
        fail("practică fără clinică/localitate/județ/adresă");
      if (!https(practice.sourceUrl) || !dateOk(practice.verifiedAt)) fail("practică fără sursă/dată");
      if (practice.bookingUrl && !https(practice.bookingUrl)) fail("bookingUrl ne-https");
      for (const s of practice.services) {
        if (!s.name || !https(s.sourceUrl) || !dateOk(s.verifiedAt)) fail(`serviciu fără sursă/dată: ${s.name}`);
        if (s.price !== undefined && (!(s.price > 0) || !https(s.priceSourceUrl) || !dateOk(s.priceVerifiedAt)))
          fail(`preț fără sursă/dată: ${s.name}`);
      }
    }
    for (const proposal of p.proposals)
      if (!proposal.field || !proposal.proposedValue || !https(proposal.sourceUrl) || !dateOk(proposal.verifiedAt))
        fail(`propunere incompletă: ${proposal.field}`);
    if (p.state === "VALIDATA") {
      if (!p.practices.length) fail("fișă validată fără practică verificabilă");
      if (!p.practiceAreas.length) fail("fișă validată fără arie de practică declarată");
      if (p.kind === "DOCTOR" && !p.officialSpecialty) fail("medic fără specialitate oficială separată");
      const services = p.practices.flatMap((practice) => practice.services);
      if (!services.length) fail("fișă validată fără servicii");
      // Un urolog intră doar cu serviciu andrologic confirmat nominal.
      if (/urolog/i.test(p.officialSpecialty ?? "") &&
          !services.some((s) => ANDRO_CATEGORIES.includes(s.category)))
        fail("urolog fără serviciu andrologic confirmat nominal");
    }
  }
  return {
    publishable: batch.providers.filter((p) => p.state === "VALIDATA"),
    held: batch.providers.filter((p) => p.state !== "VALIDATA"),
  };
}

export type ExistingProvider = {
  slug: string; name: string; professionalId: string | null; isPublished: boolean;
  clinicNames: string[]; alreadyImported: boolean;
};

// Conflictele nu se rezolvă automat: se raportează pentru aprobare.
export function findConflicts(batch: Batch, existing: ExistingProvider[]): string[] {
  const conflicts: string[] = [];
  const { publishable } = validateBatch(batch);
  for (const p of publishable) {
    const bySlug = existing.find((e) => e.slug === p.slug);
    if (bySlug && !(bySlug.alreadyImported && nameKey(bySlug.name) === nameKey(p.name)))
      conflicts.push(`${p.slug}: slug existent cu alt conținut (necesită aprobare)`);
    if (p.professionalId) {
      const byId = existing.find((e) => e.professionalId === p.professionalId && e.slug !== p.slug);
      if (byId) conflicts.push(`${p.slug}: identificator profesional deja folosit de ${byId.slug}`);
    }
    for (const practice of p.practices) {
      const dup = existing.find((e) => e.slug !== p.slug && nameKey(e.name) === nameKey(p.name) &&
        e.clinicNames.some((c) => nameKey(c) === nameKey(practice.clinicName)));
      if (dup) conflicts.push(`${p.slug}: posibil duplicat nume+afiliere cu ${dup.slug}`);
    }
  }
  return conflicts;
}
