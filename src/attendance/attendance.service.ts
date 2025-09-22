// src/attendance/attendance.service.ts
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CheckInDto } from './dto/check-in.dto';
import { CheckOutDto } from './dto/check-out.dto';

@Injectable()
export class AttendanceService {
  constructor(private readonly prisma: PrismaService) {}

  async checkIn(dto: CheckInDto) {
    try {
      const checkInDate = new Date(dto.checkIn);
      const todayStart = new Date(checkInDate);
      todayStart.setUTCHours(0, 0, 0, 0);

      // تأكد لو فيه record موجود اليوم
      const existing = await this.prisma.attendance.findFirst({
        where: {
          employeeId: dto.employeeId,
          date: todayStart,
        },
      });

      if (existing) {
        throw new Error('Already checked in today');
      }

      return await this.prisma.attendance.create({
        data: {
          employeeId: dto.employeeId,
          date: todayStart,
          checkIn: checkInDate,
        },
      });
    } catch (error) {
      if (error.message === 'Already checked in today') {
        throw error;
      }
      throw new Error('Failed to check in');
    }
  }

  async checkOut(dto: CheckOutDto) {
    try {
      const checkOutDate = new Date(dto.checkOut);
      const todayStart = new Date(checkOutDate);
      todayStart.setUTCHours(0, 0, 0, 0);

      const record = await this.prisma.attendance.findFirst({
        where: {
          employeeId: dto.employeeId,
          date: todayStart,
        },
      });

      if (!record) {
        throw new Error('Attendance record not found for today');
      }

      if (record.checkOut) {
        throw new Error('Already checked out today');
      }

      return await this.prisma.attendance.update({
        where: { id: record.id },
        data: { checkOut: checkOutDate },
      });
    } catch (error) {
      if (
        error.message === 'Attendance record not found for today' ||
        error.message === 'Already checked out today'
      ) {
        throw error;
      }
      throw new Error('Failed to check out');
    }
  }

  async getAttendance(employeeId: number) {
    return this.prisma.attendance.findMany({
      where: { employeeId },
      orderBy: { date: 'desc' },
    });
  }
}
