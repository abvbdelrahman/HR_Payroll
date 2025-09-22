import { WinstonModule } from 'nest-winston';
import * as winston from 'winston';
import { join } from 'path';

export const loggerConfig = WinstonModule.createLogger({
  transports: [
    // Console transport for development
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.colorize(),
        winston.format.simple(),
        winston.format.printf(
          ({ timestamp, level, message, context, trace }) => {
            const contextStr = context ? String(context) : 'Application';
            const traceStr = trace ? `\n${String(trace)}` : '';
            return `${timestamp} [${contextStr}] ${level}: ${message}${traceStr}`;
          },
        ),
      ),
    }),

    // File transport for all logs
    new winston.transports.File({
      filename: join(process.cwd(), 'logs', 'application.log'),
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json(),
      ),
    }),

    // File transport for errors only
    new winston.transports.File({
      filename: join(process.cwd(), 'logs', 'error.log'),
      level: 'error',
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json(),
      ),
    }),
  ],
});
