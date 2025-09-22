import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import { AttendanceService } from './attendance.service';
import { CheckInDto } from './dto/check-in.dto';
import { CheckOutDto } from './dto/check-out.dto';
import { Throttle } from '@nestjs/throttler';
import { AuthGuard } from '../common/Guards/auth.guard';
import { Roles } from '../common/decorators/user.decorator';
import { Role } from '@prisma/client';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
} from '@nestjs/swagger';

@ApiTags('Attendance')
@Controller('attendance')
export class AttendanceController {
  constructor(private readonly attendanceService: AttendanceService) {}

  @Post('check-in')
  @UseGuards(AuthGuard)
  @Roles([Role.EMPLOYEE])
  @Throttle({ short: { limit: 2, ttl: 60000 } }) // 2 check-ins per minute per user
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Check in for attendance' })
  @ApiResponse({ status: 201, description: 'Check-in successful' })
  @ApiResponse({ status: 400, description: 'Already checked in today' })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - Employee role required',
  })
  checkIn(@Body() dto: CheckInDto) {
    return this.attendanceService.checkIn(dto);
  }

  @Post('check-out')
  @UseGuards(AuthGuard)
  @Roles([Role.EMPLOYEE])
  @Throttle({ short: { limit: 2, ttl: 60000 } }) // 2 check-outs per minute per user
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Check out for attendance' })
  @ApiResponse({ status: 200, description: 'Check-out successful' })
  @ApiResponse({
    status: 400,
    description: 'No check-in found or already checked out',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - Employee role required',
  })
  checkOut(@Body() dto: CheckOutDto) {
    return this.attendanceService.checkOut(dto);
  }

  @Get(':employeeId')
  @UseGuards(AuthGuard)
  @Roles([Role.SUPER_ADMIN, Role.HR_MANAGER, Role.EMPLOYEE])
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Get attendance records for employee' })
  @ApiParam({ name: 'employeeId', description: 'Employee ID' })
  @ApiResponse({
    status: 200,
    description: 'Attendance records retrieved successfully',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - Insufficient permissions',
  })
  getAttendance(@Param('employeeId', ParseIntPipe) employeeId: number) {
    return this.attendanceService.getAttendance(employeeId);
  }
}
