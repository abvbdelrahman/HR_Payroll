/* eslint-disable */

import { Body, Controller, Get, Post, UseGuards, Req } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { AuthGuard as PassportAuthGuard } from '@nestjs/passport';
import { AuthGuard as CustomAuthGuard } from 'src/common/Guards/auth.guard';
import { Throttle } from '@nestjs/throttler';
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';
import { AuthResponseDto } from './dto/auth-response.dto';
import { UserResponseDto } from 'src/users/dto/user-response.dto';

@ApiTags('Authentication')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @Throttle({ short: { limit: 2, ttl: 60000 } }) // 2 registrations per minute
  @ApiOperation({ summary: 'Register a new user' })
  @ApiResponse({
    status: 201,
    description: 'User registered successfully',
    type: UserResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiResponse({ status: 409, description: 'User already exists' })
  @ApiBody({ type: CreateUserDto })
  async register(@Body() createUserDto: CreateUserDto) {
    return this.authService.register(createUserDto);
  }

  @Post('login')
  @Throttle({ short: { limit: 5, ttl: 60000 } }) // 5 login attempts per minute
  @ApiOperation({ summary: 'Login user' })
  @ApiResponse({
    status: 200,
    description: 'Login successful',
    type: AuthResponseDto,
  })
  @ApiResponse({ status: 401, description: 'Invalid credentials' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        email: { type: 'string', example: 'user@example.com' },
        password: { type: 'string', example: 'password123' },
      },
    },
  })
  async login(@Body() Body: { email: string; password: string }) {
    return this.authService.login(Body.email, Body.password);
  }

  @Post('logout')
  @UseGuards(CustomAuthGuard)
  async logout() {
    return this.authService.logout();
  }

  @Get('google')
  @Throttle({ short: { limit: 10, ttl: 60000 } }) // 10 OAuth attempts per minute
  @UseGuards(PassportAuthGuard('google'))
  async googleAuth() {
    // بيروح يعمل Redirect لجوجل
  }

  @Get('google/callback')
  @Throttle({ short: { limit: 10, ttl: 60000 } }) // 10 OAuth callbacks per minute
  @UseGuards(PassportAuthGuard('google'))
  googleAuthRedirect(@Req() req) {
    return this.authService.generateJwt(req.user);
  }

  // --- Facebook ---
  @Get('facebook')
  @Throttle({ short: { limit: 10, ttl: 60000 } }) // 10 OAuth attempts per minute
  @UseGuards(PassportAuthGuard('facebook'))
  async facebookAuth() {
    // بيروح يعمل Redirect لفيسبوك
  }

  @Get('facebook/callback')
  @Throttle({ short: { limit: 10, ttl: 60000 } }) // 10 OAuth callbacks per minute
  @UseGuards(PassportAuthGuard('facebook'))
  facebookAuthRedirect(@Req() req) {
    return this.authService.generateJwt(req.user);
  }
}
