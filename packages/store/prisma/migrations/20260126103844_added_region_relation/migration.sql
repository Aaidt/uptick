/*
  Warnings:

  - You are about to drop the column `websiteId` on the `website_status` table. All the data in the column will be lost.
  - Added the required column `region_id` to the `website_status` table without a default value. This is not possible if the table is not empty.
  - Added the required column `website_id` to the `website_status` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "website_status" DROP CONSTRAINT "website_status_websiteId_fkey";

-- AlterTable
ALTER TABLE "website_status" DROP COLUMN "websiteId",
ADD COLUMN     "region_id" TEXT NOT NULL,
ADD COLUMN     "website_id" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "website_status" ADD CONSTRAINT "website_status_region_id_fkey" FOREIGN KEY ("region_id") REFERENCES "region"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "website_status" ADD CONSTRAINT "website_status_website_id_fkey" FOREIGN KEY ("website_id") REFERENCES "website"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
