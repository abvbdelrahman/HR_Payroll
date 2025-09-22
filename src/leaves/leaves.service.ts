import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateLeaveDto } from './dto/create-leaf.dto';

@Injectable()
export class LeavesService {
  constructor(private readonly prisma: PrismaService) {}

  async requestLeave(dto: CreateLeaveDto) {
    return this.prisma.leave.create({
      data: {
        employeeId: dto.employeeId,
        startDate: new Date(dto.startDate),
        endDate: new Date(dto.endDate),
        type: dto.type,
        status: 'PENDING',
      },
    });
  }

  async approveLeave(id: number) {
    const leave = await this.prisma.leave.findUnique({ where: { id } });
    if (!leave) {
      throw new NotFoundException(`Leave request with ID ${id} not found`);
    }

    return this.prisma.leave.update({
      where: { id },
      data: { status: 'APPROVED' },
    });
  }

  async rejectLeave(id: number) {
    const leave = await this.prisma.leave.findUnique({ where: { id } });
    if (!leave) {
      throw new NotFoundException(`Leave request with ID ${id} not found`);
    }

    return this.prisma.leave.update({
      where: { id },
      data: { status: 'REJECTED' },
    });
  }

  async findByStatus(status?: string) {
    return this.prisma.leave.findMany({
      where: status ? { status: status.toUpperCase() as any } : {},
      include: { employee: true },
      orderBy: { startDate: 'desc' },
    });
  }
}
