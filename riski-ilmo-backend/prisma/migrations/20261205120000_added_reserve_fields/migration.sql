-- AlterTable
ALTER TABLE "events" ADD COLUMN     "reserveEnabled" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "participants" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- CreateIndex
CREATE INDEX "participants_formId_createdAt_idx" ON "participants"("formId", "createdAt");
