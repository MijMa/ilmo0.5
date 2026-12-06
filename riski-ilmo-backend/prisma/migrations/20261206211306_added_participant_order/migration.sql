-- DropIndex
DROP INDEX "participants_formId_createdAt_idx";

-- AlterTable
ALTER TABLE "participants" ADD COLUMN     "order" SERIAL NOT NULL;
