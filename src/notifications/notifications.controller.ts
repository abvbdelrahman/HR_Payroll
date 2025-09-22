import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { AuthGuard } from 'src/common/Guards/auth.guard';
import { EmailService } from './notifications.service';
import { Roles } from 'src/common/decorators/user.decorator';
import { Role } from '@prisma/client';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiBody,
} from '@nestjs/swagger';

@ApiTags('Notifications')
@Controller('notifications')
export class NotificationsController {
  constructor(
    private readonly emailService: EmailService,
    private email: EmailService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Send email notification' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        email: { type: 'string', example: 'user@example.com' },
        subject: { type: 'string', example: 'Important Notice' },
        message: {
          type: 'string',
          example: 'Your leave request has been approved',
        },
      },
    },
  })
  @ApiResponse({ status: 200, description: 'Email sent successfully' })
  @ApiResponse({ status: 500, description: 'Failed to send email' })
  async send(
    @Body() body: { email: string; subject: string; message: string },
  ) {
    await this.email.sendMail({
      to: body.email,
      subject: body.subject,
      html: `<p>${body.message}</p>`,
    });
    return { message: 'Email sent' };
  }

  @UseGuards(AuthGuard)
  @Roles([Role.SUPER_ADMIN, Role.HR_MANAGER])
  @Post('send')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Send email with contact form data' })
  @ApiResponse({ status: 200, description: 'Email sent successfully' })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - HR Manager or Super Admin required',
  })
  @ApiResponse({ status: 500, description: 'Failed to send email' })
  async sendEmail(@Body() body: any) {
    const html = `
      <p>You have a new contact request</p>
      <h3>Contact Details</h3>
      <ul>  
        <li>Name: ${body.name}</li>
        <li>Company: ${body.company}</li>
        <li>Email: ${body.email}</li>
        <li>Phone: ${body.phone}</li>
      </ul>
      <h3>Message</h3>
      <p>${body.message}</p>
    `;
    await this.emailService.sendMail({
      to: body.recipientEmail,
      subject: 'New Contact Request',
      html,
    });
    return { message: 'Email sent' };
  }
}
