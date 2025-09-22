/* eslint-disable */

import { Injectable, UnauthorizedException, Logger } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { EmailService } from 'src/notifications/notifications.service';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
    private emailService: EmailService,
  ) {}

  async generateJwt(user: any) {
    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
      provider: user.provider,
    };
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  }
  async register(createUserDto: CreateUserDto) {
    const { email, password, name } = createUserDto;
    const startTime = Date.now();

    this.logger.log(`Registration attempt for email: ${email}`, 'AuthService');

    // Check if user already exists
    const existingUser = await this.prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      this.logger.warn(
        `Registration failed - user already exists: ${email}`,
        'AuthService',
      );
      throw new UnauthorizedException('User with this email already exists');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    try {
      const user = await this.prisma.user.create({
        data: {
          ...createUserDto,
          password: hashedPassword,
        },
      });

      this.logger.log(`User registered successfully: ${email}`, 'AuthService');

      // Return user without password
      const { password: _, ...userWithoutPassword } = user;
      return userWithoutPassword;

      // Send welcome email (don't fail registration if email fails)
      try {
        await this.emailService.sendMail({
          to: email,
          subject: 'Welcome to Our Service',
          html: `<h1>Welcome, ${name}!</h1><p>Thank you for registering.</p>`,
        });
        this.logger.log(`Welcome email sent to: ${email}`, 'AuthService');
      } catch (emailError) {
        this.logger.error(
          `Failed to send welcome email to ${email}:`,
          emailError.stack,
          'AuthService',
        );
        // Continue with registration even if email fails
      }

      const duration = Date.now() - startTime;
      this.logger.log(
        `Registration completed in ${duration}ms for: ${email}`,
        'AuthService',
      );

      const { password: _password, ...result } = user;
      return { data: result };
    } catch (error) {
      this.logger.error(
        `Registration failed for ${email}:`,
        error.stack,
        'AuthService',
      );
      throw new UnauthorizedException('Failed to create user account');
    }
  }

  async login(email: string, password: string) {
    const startTime = Date.now();
    this.logger.log(`Login attempt for email: ${email}`, 'AuthService');

    try {
      const user = await this.prisma.user.findUnique({
        where: { email: email },
      });

      if (!user) {
        this.logger.warn(
          `Login failed - user not found: ${email}`,
          'AuthService',
        );
        throw new UnauthorizedException('Invalid credentials');
      }

      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        this.logger.warn(
          `Login failed - invalid password for: ${email}`,
          'AuthService',
        );
        throw new UnauthorizedException('Invalid credentials');
      }

      const token = await this.generateJwt(user);
      this.logger.log(`User logged in successfully: ${email}`, 'AuthService');

      // Send login notification email (don't fail login if email fails)
      try {
        await this.emailService.sendMail({
          to: email,
          subject: 'New Login Alert',
          html: `<p>Hello ${user.name},</p><p>We noticed a new login to your account. If this wasn't you, please secure your account immediately.</p>`,
        });
        this.logger.log(`Login notification sent to: ${email}`, 'AuthService');
      } catch (emailError) {
        this.logger.error(
          `Failed to send login notification to ${email}:`,
          emailError.stack,
          'AuthService',
        );
        // Continue with login even if email fails
      }

      const duration = Date.now() - startTime;
      this.logger.log(
        `Login completed in ${duration}ms for: ${email}`,
        'AuthService',
      );

      return { data: token };
    } catch (error) {
      if (error instanceof UnauthorizedException) {
        throw error;
      }
      this.logger.error(
        `Login failed for ${email}:`,
        error.stack,
        'AuthService',
      );
      throw new UnauthorizedException('Login failed');
    }
  }

  async logout() {
    return { message: 'User logged out successfully' };
  }
}
