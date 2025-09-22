import { Injectable, LoggerService } from '@nestjs/common';
import type { LoggerService as NestLoggerService } from '@nestjs/common';

@Injectable()
export class AppLoggerService implements LoggerService {
  constructor(private readonly logger: NestLoggerService) {}

  log(message: string, context?: string) {
    this.logger.log(message, context);
  }

  error(message: string, trace?: string, context?: string) {
    this.logger.error(message, trace, context);
  }

  warn(message: string, context?: string) {
    this.logger.warn(message, context);
  }

  debug(message: string, context?: string) {
    this.logger.debug?.(message, context);
  }

  verbose(message: string, context?: string) {
    this.logger.verbose?.(message, context);
  }

  // Custom methods for business logic logging
  logUserAction(action: string, userId: number, details?: any) {
    this.logger.log(
      `User Action: ${action} | User ID: ${userId} | Details: ${JSON.stringify(details)}`,
      'UserAction',
    );
  }

  logDatabaseOperation(operation: string, table: string, details?: any) {
    this.logger.log(
      `Database Operation: ${operation} | Table: ${table} | Details: ${JSON.stringify(details)}`,
      'Database',
    );
  }

  logSecurityEvent(event: string, details?: any) {
    this.logger.warn(
      `Security Event: ${event} | Details: ${JSON.stringify(details)}`,
      'Security',
    );
  }

  logPerformance(operation: string, duration: number, details?: any) {
    this.logger.log(
      `Performance: ${operation} took ${duration}ms | Details: ${JSON.stringify(details)}`,
      'Performance',
    );
  }
}
