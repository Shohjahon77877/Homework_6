-- CreateTable
CREATE TABLE "public"."Employee" (
    "id" SERIAL NOT NULL,
    "fullName" TEXT NOT NULL,
    "departmentsId" INTEGER,

    CONSTRAINT "Employee_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."Employee" ADD CONSTRAINT "Employee_departmentsId_fkey" FOREIGN KEY ("departmentsId") REFERENCES "public"."Departments"("id") ON DELETE SET NULL ON UPDATE CASCADE;
