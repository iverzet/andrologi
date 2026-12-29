# Import pe loturi — andrologi.ro

Generalizare a lotului fix de 3 (`import-verified.ts`, rămâne neatins):
`prisma/import-batch.ts` + `prisma/import-batch-core.ts` (validare pură, testată)
+ date lot în `prisma/batches/lot-2026-12-29.ts`.

## Reguli
- Publicabile automat doar fișele `VALIDATA`. `NECESITA_APROBARE` / `DE_VERIFICAT` /
  `RESPINSA` se salvează doar ca `Proposal` (stare + istoric), niciodată publicate.
- Specialitatea oficială e separată de aria de practică; urologul intră doar cu
  serviciu andrologic confirmat nominal. Serviciul are categorie + clinică + sursă;
  prețul are sursă + dată. Foto fără drepturi clare = fără foto (credit complet obligatoriu).
- Duplicate: slug, identificator profesional (CIP) sau nume normalizat + afiliere.
  Conflictele opresc lotul și se raportează pentru aprobare; nu se rezolvă automat.
- Idempotent: reluarea aceluiași lot sare fișele deja importate (Proposal PUBLICATA).
  Tranzacție serializabilă: la eșec nu rămâne nimic scris.
- Fără date de pacienți în lot sau în backup.

## Rulare (doar manual, din main)
Workflow `import-batch.yml`, confirmare tastată `PUBLICA-LOT-2026-12-29`:
validare offline → verificare existență secret `DATABASE_URL` (fără valoare) →
backup catalog JSON ca artifact (30 zile, fără Lead/Review/Claim) →
`prisma migrate deploy` (migrație aditivă 20261229) → dry-run conflicte →
import → verificare live (HTTP 200 + nume + canonical per slug; sitemap raportat,
se regenerează periodic) → la eșec de verificare, rollback = `isPublished=false`
pe slugurile lotului, fără ștergeri.

Dacă secretul `DATABASE_URL` lipsește, workflow-ul se oprește înainte de orice
scriere, cu mesaj exact. Secretul se adaugă de proprietar în
Settings → Secrets and variables → Actions; nu se introduce în formularul de rulare.

## Lot probă 2026-12-29
Publicabile: Ion Dragomirișteanu (Ovidiu), Ovidiu-Cătălin Nechita (București,
consult andrologie 395 lei la Regina Maria), Dragoș Mihail Trifu (Cluj-Napoca).
Reținute pentru aprobare: Bogdan Doroftei (Iași), Daniel Porav-Hodade (Târgu Mureș).
Nicio fotografie. CIP necunoscut (Registrul Medicilor neverificat pentru lot).

## Blocaj workflow (2026-12-29)
Scrierea în `.github/workflows/` prin integrarea GitHub a primit 403
(Resource not accessible by integration). Conținutul workflow-ului este în
`prisma/import-batch.workflow.yml`; trebuie mutat manual la
`.github/workflows/import-batch.yml` (sau acordată permisiunea Workflows
aplicației), apoi rulat cu confirmarea de mai sus. Până atunci importul
nu poate rula; codul, migrația și lotul sunt în PR.
