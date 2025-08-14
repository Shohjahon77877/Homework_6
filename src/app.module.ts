import { Module } from '@nestjs/common';
import { PrismaModule } from './db/prisma.module';
import { CompanyModule } from './company/company.module';
import { DepartmentModule } from './department/department.module';
import { EmployeeModule } from './employee/employee.module';

@Module({
  imports: [
    PrismaModule,
    CompanyModule,
    DepartmentModule,
    EmployeeModule
  ],
})
export class AppModule {}
