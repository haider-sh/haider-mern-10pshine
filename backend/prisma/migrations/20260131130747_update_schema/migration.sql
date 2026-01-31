/*
  Warnings:

  - You are about to drop the column `status` on the `Note` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Note" DROP COLUMN "status",
ADD COLUMN     "is_completed" BOOLEAN NOT NULL DEFAULT false;

-- DropEnum
DROP TYPE "Status";
