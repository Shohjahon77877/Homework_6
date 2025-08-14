/*
  Warnings:

  - You are about to drop the column `departmentsId` on the `Employee` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."Employee" DROP CONSTRAINT "Employee_departmentsId_fkey";

-- AlterTable
ALTER TABLE "public"."Employee" DROP COLUMN "departmentsId",
ADD COLUMN     "departmentId" INTEGER;

-- AddForeignKey
ALTER TABLE "public"."Employee" ADD CONSTRAINT "Employee_departmentId_fkey" FOREIGN KEY ("departmentId") REFERENCES "public"."Departments"("id") ON DELETE SET NULL ON UPDATE CASCADE;
