import { Injectable } from '@nestjs/common';
import { ThrottlerGuard } from '@nestjs/throttler';

@Injectable()
export class CustomThrottlerGuard extends ThrottlerGuard {
  protected getTracker(req: Record<string, any>): Promise<string> {
    // Use IP address as the tracker for rate limiting
    return Promise.resolve(
      req.ip || req.connection?.remoteAddress || 'unknown',
    );
  }
}
