-- Migrație aditivă (2026-12-29): tabelul AuditLog e declarat în schema.prisma
-- (folosit de importul pe loturi la tx.auditLog.create), dar nicio migrare
-- anterioară nu îl creează, deci importul eșua cu
-- "The table public.AuditLog does not exist in the current database".
-- Doar creare, fără ștergeri/modificări; idempotent prin IF NOT EXISTS.
CREATE TABLE IF NOT EXISTS "AuditLog" (
    "id" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "targetId" TEXT,
    "targetType" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "AuditLog_pkey" PRIMARY KEY ("id")
);
CREATE INDEX IF NOT EXISTS "AuditLog_action_createdAt_idx" ON "AuditLog"("action", "createdAt");
