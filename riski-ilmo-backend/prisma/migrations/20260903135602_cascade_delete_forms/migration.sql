-- DropForeignKey
ALTER TABLE "forms" DROP CONSTRAINT "forms_eventId_fkey";

-- AddForeignKey
ALTER TABLE "forms" ADD CONSTRAINT "forms_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "events"("id") ON DELETE CASCADE ON UPDATE CASCADE;
