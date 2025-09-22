import { Expose } from 'class-transformer';

export class PayrollResponseDto {
  @Expose()
  id: number;

  @Expose()
  employeeId: number;

  @Expose()
  month: string;

  @Expose()
  baseSalary: number;

  @Expose()
  bonuses: number;

  @Expose()
  deductions: number;

  @Expose()
  tax: number;

  @Expose()
  netSalary: number;

  @Expose()
  createdAt: Date;

  @Expose()
  updatedAt: Date;
}
