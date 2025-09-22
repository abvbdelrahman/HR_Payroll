import {
  Controller,
  Post,
  Patch,
  Get,
  Body,
  Param,
  ParseIntPipe,
  Query,
  UseGuards,
} from '@nestjs/common';
import { LeavesService } from './leaves.service';
import { CreateLeaveDto } from './dto/create-leaf.dto';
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
  ApiQuery,
} from '@nestjs/swagger';

@ApiTags('Leaves')
@Controller('leaves')
export class LeavesController {
  constructor(private readonly leavesService: LeavesService) {}

  @Post()
  @UseGuards(AuthGuard)
  @Roles([Role.EMPLOYEE])
  @Throttle({ short: { limit: 3, ttl: 300000 } }) // 3 leave requests per 5 minutes
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Request leave' })
  @ApiResponse({
    status: 201,
    description: 'Leave request submitted successfully',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - Employee role required',
  })
  requestLeave(@Body() dto: CreateLeaveDto) {
    return this.leavesService.requestLeave(dto);
  }

  @Patch(':id/approve')
  @UseGuards(AuthGuard)
  @Roles([Role.SUPER_ADMIN, Role.HR_MANAGER])
  @Throttle({ short: { limit: 10, ttl: 60000 } }) // 10 approvals per minute
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Approve leave request' })
  @ApiParam({ name: 'id', description: 'Leave request ID' })
  @ApiResponse({
    status: 200,
    description: 'Leave request approved successfully',
  })
  @ApiResponse({ status: 404, description: 'Leave request not found' })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - HR Manager or Super Admin required',
  })
  approveLeave(@Param('id', ParseIntPipe) id: number) {
    return this.leavesService.approveLeave(id);
  }

  @Patch(':id/reject')
  @UseGuards(AuthGuard)
  @Roles([Role.SUPER_ADMIN, Role.HR_MANAGER])
  @Throttle({ short: { limit: 10, ttl: 60000 } }) // 10 rejections per minute
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Reject leave request' })
  @ApiParam({ name: 'id', description: 'Leave request ID' })
  @ApiResponse({
    status: 200,
    description: 'Leave request rejected successfully',
  })
  @ApiResponse({ status: 404, description: 'Leave request not found' })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - HR Manager or Super Admin required',
  })
  rejectLeave(@Param('id', ParseIntPipe) id: number) {
    return this.leavesService.rejectLeave(id);
  }

  @Get()
  @UseGuards(AuthGuard)
  @Roles([Role.SUPER_ADMIN, Role.HR_MANAGER])
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Get all leave requests' })
  @ApiQuery({
    name: 'status',
    required: false,
    description: 'Filter by status (PENDING, APPROVED, REJECTED)',
  })
  @ApiResponse({
    status: 200,
    description: 'Leave requests retrieved successfully',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - HR Manager or Super Admin required',
  })
  findByStatus(@Query('status') status?: string) {
    return this.leavesService.findByStatus(status);
  }
}
