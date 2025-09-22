import {
  IsNumber,
  IsString,
  IsDateString,
  IsOptional,
  Min,
  Max,
  IsUrl,
  MinLength,
  MaxLength,
} from 'class-validator';

export class CreateEmployeeDto {
  @IsNumber({}, { message: 'User ID must be a valid number' })
  @Min(1, { message: 'User ID must be greater than 0' })
  userId: number;

  @IsString({ message: 'Job title must be a string' })
  @MinLength(2, { message: 'Job title must be at least 2 characters long' })
  @MaxLength(100, { message: 'Job title must not exceed 100 characters' })
  jobTitle: string;

  @IsNumber({}, { message: 'Salary must be a valid number' })
  @Min(0, { message: 'Salary must be greater than or equal to 0' })
  @Max(1000000, { message: 'Salary must not exceed 1,000,000' })
  salary: number;

  @IsDateString({}, { message: 'Hire date must be a valid date' })
  hireDate: string;

  @IsOptional()
  @IsNumber({}, { message: 'Department ID must be a valid number' })
  @Min(1, { message: 'Department ID must be greater than 0' })
  departmentId?: number;

  @IsOptional()
  @IsString({ message: 'Contract URL must be a string' })
  @IsUrl({}, { message: 'Contract URL must be a valid URL' })
  @MaxLength(500, { message: 'Contract URL must not exceed 500 characters' })
  contractUrl?: string;
}
