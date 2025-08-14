import { Injectable } from '@nestjs/common';
import { CreateDepartmentDto } from './dto/create-department.dto';
import { UpdateDepartmentDto } from './dto/update-department.dto';
import { PrismaService } from 'src/db/prisma.service';

@Injectable()
export class DepartmentService {
  constructor(private prisma: PrismaService) { };

  async create(data: CreateDepartmentDto) {
    const newDepartment = this.prisma.departments.create({
      data
    })
    return newDepartment;
  }

  async findAll() {
    const departments = await this.prisma.departments.findMany({ include: { employees: true } });
    return departments;
  }

  async findOne(id: number) {
    const department = await this.prisma.departments.findUnique({
      where: { id },
      include: { employees: true }
    });
    return department;
  }

  async update(id: number, data: UpdateDepartmentDto) {
    const updatedDepartment = await this.prisma.departments.update({
      data,
      where: { id }
    });
    return updatedDepartment;
  }

  async remove(id: number) {
    const deletedUser = await this.prisma.departments.delete({ where: { id } });
    return { message: `Success` };
  }
}
