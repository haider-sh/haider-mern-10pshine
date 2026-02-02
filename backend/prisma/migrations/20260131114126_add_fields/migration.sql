/*
  Warnings:

  - You are about to drop the column `secret` on the `User` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Note" ADD COLUMN     "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- AlterTable
ALTER TABLE "User" DROP COLUMN "secret",
ADD COLUMN     "email" TEXT NOT NULL DEFAULT '';
