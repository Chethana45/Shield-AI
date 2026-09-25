import { Request, Response } from 'express';
import { HealthStatus } from '@shieldai/types';
import { sendSuccess } from '../utils/response';
import { prisma } from '../db/prisma';
import { env } from '../config/env';

export class HealthController {
  public async getHealth(_req: Request, res: Response): Promise<void> {
    let dbStatus: 'connected' | 'disconnected' | 'disabled' = 'connected';

    try {
      // Fast heartbeat query
      await prisma.$queryRaw`SELECT 1`;
    } catch {
      dbStatus = 'disconnected';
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
