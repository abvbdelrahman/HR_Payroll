import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import { PayrollService } from './payroll.service';
import { CreatePayrollDto } from './dto/create-payroll.dto';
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

@ApiTags('Payroll')
@Controller('payroll')
export class PayrollController {
  constructor(private readonly payrollService: PayrollService) {}

  @Post()
  @UseGuards(AuthGuard)
  @Roles([Role.SUPER_ADMIN, Role.HR_MANAGER])
  @Throttle({ short: { limit: 5, ttl: 60000 } }) // 5 payroll creations per minute
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Create payroll record' })
  @ApiResponse({ status: 201, description: 'Payroll created successfully' })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - HR Manager or Super Admin required',
  })
  create(@Body() dto: CreatePayrollDto) {
    return this.payrollService.create(dto);
  }

  @Post('generate/:month')
  @UseGuards(AuthGuard)
  @Roles([Role.SUPER_ADMIN, Role.HR_MANAGER])
  @Throttle({ short: { limit: 2, ttl: 300000 } }) // 2 payroll generations per 5 minutes
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Generate monthly payroll for all employees' })
  @ApiParam({ name: 'month', description: 'Month in YYYY-MM format' })
  @ApiResponse({
    status: 201,
    description: 'Monthly payroll generated successfully',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - HR Manager or Super Admin required',
  })
  generatePayroll(@Param('month') month: string) {
    return this.payrollService.generatePayroll(month);
  }

  @Get(':employeeId/:month')
  @UseGuards(AuthGuard)
  @Roles([Role.SUPER_ADMIN, Role.HR_MANAGER, Role.EMPLOYEE])
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Get payslip for employee' })
  @ApiParam({ name: 'employeeId', description: 'Employee ID' })
  @ApiParam({ name: 'month', description: 'Month in YYYY-MM format' })
  @ApiResponse({ status: 200, description: 'Payslip retrieved successfully' })
  @ApiResponse({ status: 404, description: 'Payslip not found' })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - Insufficient permissions',
  })
  getPayslip(
    @Param('employeeId', ParseIntPipe) employeeId: number,
    @Param('month') month: string,
  ) {
    return this.payrollService.getPayslip(employeeId, month);
  }
}
