import { Request, Response } from 'express';
import { HealthStatus } from '@shieldai/types';
import { sendSuccess } from '../utils/response';
import { prisma } from '../db/prisma';
import { env } from '../config/env';

export class HealthController {
  public async getHealth(_req: Request, res: Response): Promise<void> {
    let dbStatus: 'connected' | 'disconnected' | 'disabled' = 'connected';

    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      // Fast heartbeat query with bounded timeout so /health never hangs
      const queryPromise = prisma.$queryRaw`SELECT 1`;
      // Prevent unhandled rejection if timeout wins the race
      queryPromise.catch(() => undefined);

      await Promise.race([
        queryPromise,
        new Promise<never>((_, reject) => {
          timer = setTimeout(() => reject(new Error('DB healthcheck timeout')), 1500);
        }),
      ]);
    } catch {
      dbStatus = 'disconnected';
    } finally {
      if (timer) clearTimeout(timer);
    }

    const isHealthy = dbStatus === 'connected';

    const health: HealthStatus = {
      status: isHealthy ? 'healthy' : 'degraded',
      uptimeSeconds: Math.floor(process.uptime()),
      timestamp: new Date().toISOString(),
      version: '0.1.0',
      environment: env.NODE_ENV,
      checks: {
        database: dbStatus,
        truthLensEngine: 'ready',
        storage: 'ready',
      },
    };

    sendSuccess(res, health, 200);
  }
}

export const healthController = new HealthController();
