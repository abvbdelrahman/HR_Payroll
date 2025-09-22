import { Expose } from 'class-transformer';
import { LeaveStatus } from '@prisma/client';

export class LeaveResponseDto {
  @Expose()
  id: number;

  @Expose()
  employeeId: number;

  @Expose()
  startDate: Date;

  @Expose()
  endDate: Date;

  @Expose()
  reason: string;

  @Expose()
  status: LeaveStatus;

  @Expose()
  createdAt: Date;

  @Expose()
  updatedAt: Date;
}
