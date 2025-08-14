import { Injectable } from '@nestjs/common';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import { PrismaService } from 'src/db/prisma.service';

@Injectable()
export class EmployeeService {
  constructor(private prisma: PrismaService) { };

  async create(data: CreateEmployeeDto) {
    const newEmployee = await this.prisma.employee.create({
      data
    })
    return newEmployee;
  }

  async findAll() {
    const employees = await this.prisma.employee.findMany();
    return employees;
  }

  async findOne(id: number) {
    const employee = await this.prisma.employee.findUnique({ where: { id } });
    return employee;
  }

  async update(id: number, data: UpdateEmployeeDto) {
    const updatedEmployee = await this.prisma.employee.update({
      data,
      where: { id }
    });
    return updatedEmployee;
  }

  async remove(id: number) {
    const deletedEmployee = await this.prisma.employee.delete({ where: { id } });
    return { message: 'Success' };
  }
}
