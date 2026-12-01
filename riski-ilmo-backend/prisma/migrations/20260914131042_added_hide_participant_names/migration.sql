/*
  Warnings:

  - You are about to drop the column `minParticipants` on the `events` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "events" DROP COLUMN "minParticipants",
ADD COLUMN     "hideParticipantNames" BOOLEAN NOT NULL DEFAULT false;
