/* eslint-disable  */
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import * as fs from 'fs';
import * as path from 'path';
import PDFDocument = require('pdfkit');
import { CreatePayrollDto } from './dto/create-payroll.dto';

@Injectable()
export class PayrollService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreatePayrollDto) {
    const {
      employeeId,
      month,
      baseSalary,
      bonuses = 0,
      deductions = 0,
      tax = 0,
    } = dto;
    const netSalary = baseSalary + bonuses - deductions - tax;

    // generate pdf
    const uploadDir = path.join(__dirname, '../../uploads/payslips');
    if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

    const pdfPath = path.join(uploadDir, `payslip_${employeeId}_${month}.pdf`);
    await this.generatePayslipPDF(
      `Employee #${employeeId}`,
      month,
      {
        baseSalary,
        bonuses,
        deductions,
        tax,
        netSalary,
      },
      pdfPath,
    );

    return this.prisma.payroll.create({
      data: {
        employeeId,
        month,
        baseSalary,
        bonuses,
        deductions,
        tax,
        netSalary,
        payslipUrl: `/uploads/payslips/payslip_${employeeId}_${month}.pdf`,
      },
    });
  }

  async generatePayroll(month: string) {
    const employees = await this.prisma.employee.findMany({
      include: { user: true },
    });
    const payrolls: any[] = [];

    const uploadDir = path.join(__dirname, '../../uploads/payslips');
    if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

    for (const emp of employees) {
      const baseSalary = emp.salary;
      const bonuses = 500;
      const deductions = 200;
      const tax = baseSalary * 0.1;
      const netSalary = baseSalary + bonuses - deductions - tax;

      const pdfPath = path.join(uploadDir, `payslip_${emp.id}_${month}.pdf`);
      await this.generatePayslipPDF(
        emp.user.name,
        month,
        {
          baseSalary,
          bonuses,
          deductions,
          tax,
          netSalary,
        },
        pdfPath,
      );

      const payroll = await this.prisma.payroll.create({
        data: {
          employeeId: emp.id,
          month,
          baseSalary,
          bonuses,
          deductions,
          tax,
          netSalary,
          payslipUrl: `/uploads/payslips/payslip_${emp.id}_${month}.pdf`,
        },
      });

      payrolls.push(payroll);
    }

    return payrolls;
  }

  async getPayslip(employeeId: number, month: string) {
    const payslip = await this.prisma.payroll.findFirst({
      where: { employeeId, month },
      include: { employee: true },
    });

    if (!payslip) {
      throw new NotFoundException(
        `Payslip for Employee ${employeeId} in ${month} not found`,
      );
    }

    return payslip;
  }

  private async generatePayslipPDF(
    employeeName: string,
    month: string,
    details: {
      baseSalary: number;
      bonuses: number;
      deductions: number;
      tax: number;
      netSalary: number;
    },
    filePath: string,
  ) {
    return new Promise<void>((resolve, reject) => {
      const doc = new PDFDocument();
      const stream = fs.createWriteStream(filePath);
      doc.pipe(stream);

      doc.fontSize(20).text('Payslip', { align: 'center' });
      doc.moveDown();

      doc.fontSize(14).text(`Employee: ${employeeName}`);
      doc.text(`Month: ${month}`);
      doc.moveDown();

      doc.text(`Base Salary: ${details.baseSalary}`);
      doc.text(`Bonuses: ${details.bonuses}`);
      doc.text(`Deductions: ${details.deductions}`);
      doc.text(`Tax: ${details.tax}`);
      doc.text(`Net Salary: ${details.netSalary}`);
      doc.end();

      stream.on('finish', () => resolve());
      stream.on('error', (err) => reject(err));
    });
  }
}
