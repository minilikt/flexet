/*
  Warnings:

  - You are about to drop the column `name` on the `Waitlist` table. All the data in the column will be lost.
  - You are about to drop the column `referralLink` on the `Waitlist` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Waitlist" DROP COLUMN "name",
DROP COLUMN "referralLink";
