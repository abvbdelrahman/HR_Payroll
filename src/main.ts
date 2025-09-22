import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';
import { loggerConfig } from './common/config/logger.config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import * as express from 'express';
import { join } from 'path';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: loggerConfig,
  });

  app.useGlobalPipes(
    new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }),
  );
  app.useGlobalFilters(new AllExceptionsFilter());
  app.use('/uploads', express.static(join(__dirname, '..', 'uploads')));

  // Health check endpoint
  app.getHttpAdapter().get('/', (req, res) => {
    res.json({
      message: 'HR Payroll System API',
      version: '1.0.0',
      status: 'running',
      documentation: '/api/docs',
      endpoints: {
        auth: '/auth',
        users: '/users',
        employees: '/employees',
        departments: '/departments',
        attendance: '/attendance',
        leaves: '/leaves',
        payroll: '/payroll',
        notifications: '/notifications',
      },
    });
  });

  // Health check endpoint
  app.getHttpAdapter().get('/health', (req, res) => {
    res.json({
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    });
  });

  // Swagger Documentation
  const config = new DocumentBuilder()
    .setTitle('HR Payroll System API')
    .setDescription('A comprehensive HR and Payroll management system API')
    .setVersion('1.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT',
        description: 'Enter JWT token',
        in: 'header',
      },
      'JWT-auth',
    )
    .addTag('Authentication', 'User authentication and authorization')
    .addTag('Users', 'User management operations')
    .addTag('Employees', 'Employee management operations')
    .addTag('Departments', 'Department management operations')
    .addTag('Attendance', 'Employee attendance tracking')
    .addTag('Leaves', 'Leave management system')
    .addTag('Payroll', 'Payroll and salary management')
    .addTag('Notifications', 'Email notification system')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
    },
  });

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
