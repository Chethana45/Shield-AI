import express, { Express } from 'express';
import { env } from './config/env';
import { requestIdMiddleware } from './middleware/requestId';
import { helmetMiddleware, corsMiddleware } from './middleware/security';
import { standardRateLimiter } from './middleware/rateLimiter';
import { requestLogger } from './middleware/requestLogger';
import { errorHandler } from './middleware/errorHandler';
import { apiRoutes } from './routes';
import { healthRoutes } from './routes/health.routes';
import { NotFoundError } from './utils/errors';

export function createApp(): Express {
  const app = express();

  // 1. Trust proxy if in production / behind reverse proxy
  app.set('trust proxy', 1);

  // 2. Security Headers & Request Identification
  app.use(requestIdMiddleware);
  app.use(helmetMiddleware);
  app.use(corsMiddleware);

  // 3. Body Parsing with Safe Payload Size Limits
  app.use(express.json({ limit: '2mb' }));
  app.use(express.urlencoded({ extended: true, limit: '2mb' }));

  // 4. Rate Limiting & Structured Request Logging
  app.use(standardRateLimiter);
  app.use(requestLogger);

  // 5. Root Health Check (e.g. for cloud orchestrators / load balancers)
  app.use('/health', healthRoutes);

  // 6. API Version 1 Routes
  app.use(env.API_PREFIX, apiRoutes);

  // 7. 404 Handler
  app.use((req, _res, next) => {
    next(new NotFoundError(`Route ${req.method} ${req.originalUrl} not found`));
  });

  // 8. Centralized Error Handler (must be last)
  app.use(errorHandler);

  return app;
}
