/*
  Warnings:

  - You are about to drop the column `regionId` on the `website` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "website" DROP CONSTRAINT "website_regionId_fkey";

-- AlterTable
ALTER TABLE "website" DROP COLUMN "regionId";
