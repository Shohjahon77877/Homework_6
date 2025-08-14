import { IsNotEmpty, IsNumber, IsString } from "class-validator";

export class CreateEmployeeDto {
    @IsString()
    @IsNotEmpty()
    fullName: string

    @IsNumber()
    @IsNotEmpty()
    departmentId: number
}
