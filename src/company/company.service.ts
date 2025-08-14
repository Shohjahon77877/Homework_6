import { Injectable } from '@nestjs/common';
import { CreateCompanyDto } from './dto/create-company.dto';
import { UpdateCompanyDto } from './dto/update-company.dto';
import { PrismaService } from 'src/db/prisma.service';

@Injectable()
export class CompanyService {
  constructor(private prisma: PrismaService) { };

  async create(data: CreateCompanyDto) {
    const newCompany = await this.prisma.company.create({
      data
    })
    return newCompany;
  }

  async findAll() {
    const companies = await this.prisma.company.findMany({ include: { departments: true } });
    return companies;
  }

  async findOne(id: number) {
    const company = await this.prisma.company.findUnique({
      where: { id },
      include: { departments: true }
    });
    return company;
  }

  async update(id: number, data: UpdateCompanyDto) {
    const updatedCompany = this.prisma.company.update({
      where: { id },
      data
    })
    return updatedCompany;
  }

  async remove(id: number) {
    const deletedUser = await this.prisma.company.delete({ where: { id } });
    return {message: 'Success'};
  }
}
