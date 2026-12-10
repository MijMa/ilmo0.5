/*
  Warnings:

  - You are about to drop the column `reserveEnabled` on the `events` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "events" DROP COLUMN "reserveEnabled",
ADD COLUMN     "maxReserveParticipants" INTEGER;

-- AlterTable
ALTER TABLE "participants" ALTER COLUMN "order" DROP DEFAULT;
DROP SEQUENCE "participants_order_seq";
