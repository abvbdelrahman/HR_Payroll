import { IsNumber, IsDateString, Min } from 'class-validator';

export class CheckInDto {
  @IsNumber({}, { message: 'Employee ID must be a valid number' })
  @Min(1, { message: 'Employee ID must be greater than 0' })
  employeeId: number;

  @IsDateString({}, { message: 'Check-in time must be a valid date' })
  checkIn: string; // وقت الدخول
}
