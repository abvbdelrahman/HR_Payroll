import { Expose } from 'class-transformer';

export class EmployeeResponseDto {
  @Expose()
  id: number;

  @Expose()
  userId: number;

  @Expose()
  jobTitle: string;

  @Expose()
  salary: number;

  @Expose()
  hireDate: Date;

  @Expose()
  departmentId: number;

  @Expose()
  contractUrl: string;

  @Expose()
  createdAt: Date;

  @Expose()
  updatedAt: Date;
}
