-- DropForeignKey
ALTER TABLE "participants" DROP CONSTRAINT "participants_formId_fkey";

-- AddForeignKey
ALTER TABLE "participants" ADD CONSTRAINT "participants_formId_fkey" FOREIGN KEY ("formId") REFERENCES "forms"("id") ON DELETE CASCADE ON UPDATE CASCADE;
