import { Expose } from 'class-transformer';

export class AttendanceResponseDto {
  @Expose()
  id: number;

  @Expose()
  employeeId: number;

  @Expose()
  date: Date;

  @Expose()
  checkIn: Date;

  @Expose()
  checkOut: Date;

  @Expose()
  totalHours: number;

  @Expose()
  createdAt: Date;

  @Expose()
  updatedAt: Date;
}
