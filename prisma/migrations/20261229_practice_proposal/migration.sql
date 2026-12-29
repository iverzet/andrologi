-- Migrație aditivă (2026-12-29): doar coloane/tabele noi, nullable sau cu default.
-- Nicio ștergere, nicio modificare a datelor existente.
CREATE TYPE "ServiceCategory" AS ENUM ('ANDROLOGIE', 'INFERTILITATE_MASCULINA', 'DISFUNCTIE_ERECTILA', 'SANATATE_SEXUALA', 'DIAGNOSTIC', 'UROLOGIE');
CREATE TYPE "ProposalState" AS ENUM ('DE_VERIFICAT', 'VALIDATA', 'NECESITA_APROBARE', 'PUBLICATA', 'RESPINSA');

ALTER TABLE "Provider" ADD COLUMN "officialSpecialty" TEXT;
ALTER TABLE "Provider" ADD COLUMN "officialSpecialtySource" TEXT;
ALTER TABLE "Provider" ADD COLUMN "specialtyVerifiedInRegistry" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "Provider" ADD COLUMN "practiceAreas" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[];
ALTER TABLE "Provider" ADD COLUMN "professionalId" TEXT;
ALTER TABLE "Provider" ADD COLUMN "photoCredit" TEXT;
ALTER TABLE "Provider" ADD COLUMN "photoRights" TEXT;
ALTER TABLE "Provider" ADD COLUMN "photoSourceUrl" TEXT;
CREATE UNIQUE INDEX "Provider_professionalId_key" ON "Provider"("professionalId");

ALTER TABLE "Location" ADD COLUMN "clinicName" TEXT;
ALTER TABLE "Location" ADD COLUMN "county" TEXT;
ALTER TABLE "Location" ADD COLUMN "bookingUrl" TEXT;
ALTER TABLE "Location" ADD COLUMN "bookingPhone" TEXT;

ALTER TABLE "Service" ADD COLUMN "category" "ServiceCategory";
CREATE INDEX "Service_category_idx" ON "Service"("category");

ALTER TABLE "ProviderService" ADD COLUMN "priceSourceUrl" TEXT;
ALTER TABLE "ProviderService" ADD COLUMN "priceVerifiedAt" TIMESTAMP(3);

CREATE TABLE "Practice" (
    "id" TEXT NOT NULL,
    "providerId" TEXT NOT NULL,
    "locationId" TEXT NOT NULL,
    "clinicName" TEXT NOT NULL,
    "sourceUrl" TEXT,
    "verifiedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "Practice_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "Practice_providerId_locationId_key" ON "Practice"("providerId", "locationId");
CREATE INDEX "Practice_providerId_idx" ON "Practice"("providerId");
CREATE INDEX "Practice_locationId_idx" ON "Practice"("locationId");
ALTER TABLE "Practice" ADD CONSTRAINT "Practice_providerId_fkey" FOREIGN KEY ("providerId") REFERENCES "Provider"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Practice" ADD CONSTRAINT "Practice_locationId_fkey" FOREIGN KEY ("locationId") REFERENCES "Location"("id") ON DELETE CASCADE ON UPDATE CASCADE;

CREATE TABLE "PracticeService" (
    "id" TEXT NOT NULL,
    "practiceId" TEXT NOT NULL,
    "serviceId" TEXT NOT NULL,
    "price" DECIMAL(10,2),
    "currency" TEXT NOT NULL DEFAULT 'RON',
    "priceSourceUrl" TEXT,
    "priceVerifiedAt" TIMESTAMP(3),
    "sourceUrl" TEXT,
    "verifiedAt" TIMESTAMP(3),
    CONSTRAINT "PracticeService_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "PracticeService_practiceId_serviceId_key" ON "PracticeService"("practiceId", "serviceId");
CREATE INDEX "PracticeService_serviceId_idx" ON "PracticeService"("serviceId");
ALTER TABLE "PracticeService" ADD CONSTRAINT "PracticeService_practiceId_fkey" FOREIGN KEY ("practiceId") REFERENCES "Practice"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "PracticeService" ADD CONSTRAINT "PracticeService_serviceId_fkey" FOREIGN KEY ("serviceId") REFERENCES "Service"("id") ON DELETE CASCADE ON UPDATE CASCADE;

CREATE TABLE "Proposal" (
    "id" TEXT NOT NULL,
    "site" TEXT NOT NULL DEFAULT 'andrologi.ro',
    "entityKey" TEXT NOT NULL,
    "providerId" TEXT,
    "field" TEXT NOT NULL,
    "proposedValue" TEXT NOT NULL,
    "oldValue" TEXT,
    "sourceUrl" TEXT,
    "verifiedAt" TIMESTAMP(3),
    "state" "ProposalState" NOT NULL DEFAULT 'DE_VERIFICAT',
    "reason" TEXT,
    "history" JSONB NOT NULL DEFAULT '[]',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "Proposal_pkey" PRIMARY KEY ("id")
);
CREATE INDEX "Proposal_site_entityKey_state_idx" ON "Proposal"("site", "entityKey", "state");
CREATE INDEX "Proposal_providerId_idx" ON "Proposal"("providerId");
ALTER TABLE "Proposal" ADD CONSTRAINT "Proposal_providerId_fkey" FOREIGN KEY ("providerId") REFERENCES "Provider"("id") ON DELETE SET NULL ON UPDATE CASCADE;
