import {
  IsInt,
  IsString,
  IsNumber,
  IsOptional,
  Min,
  Max,
  Matches,
} from 'class-validator';

export class CreatePayrollDto {
  @IsInt({ message: 'Employee ID must be an integer' })
  @Min(1, { message: 'Employee ID must be greater than 0' })
  employeeId: number;

  @IsString({ message: 'Month must be a string' })
  @Matches(/^\d{4}-\d{2}$/, { message: 'Month must be in YYYY-MM format' })
  month: string; // format: YYYY-MM

  @IsNumber({}, { message: 'Base salary must be a number' })
  @Min(0, { message: 'Base salary must be greater than or equal to 0' })
  @Max(1000000, { message: 'Base salary must not exceed 1,000,000' })
  baseSalary: number;

  @IsOptional()
  @IsNumber({}, { message: 'Bonuses must be a number' })
  @Min(0, { message: 'Bonuses must be greater than or equal to 0' })
  @Max(100000, { message: 'Bonuses must not exceed 100,000' })
  bonuses?: number;

  @IsOptional()
  @IsNumber({}, { message: 'Deductions must be a number' })
  @Min(0, { message: 'Deductions must be greater than or equal to 0' })
  @Max(100000, { message: 'Deductions must not exceed 100,000' })
  deductions?: number;

  @IsOptional()
  @IsNumber({}, { message: 'Tax must be a number' })
  @Min(0, { message: 'Tax must be greater than or equal to 0' })
  @Max(100000, { message: 'Tax must not exceed 100,000' })
  tax?: number;
}
