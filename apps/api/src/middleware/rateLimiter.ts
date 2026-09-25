import rateLimit from 'express-rate-limit';
import { env } from '../config/env';
import { sendError } from '../utils/response';
import { ERROR_CODES } from '@shieldai/shared';

export const standardRateLimiter = rateLimit({
  windowMs: env.RATE_LIMIT_WINDOW_MS,
  max: env.RATE_LIMIT_MAX_REQUESTS,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_req, res) => {
    sendError(
      res,
      ERROR_CODES.RATE_LIMITED,
      'Too many requests from this IP, please try again later.',
      429,
    );
  },
});

export const strictRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20, // 20 requests per 15 min for sensitive endpoints
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_req, res) => {
    sendError(
      res,
      ERROR_CODES.RATE_LIMITED,
      'Too many sensitive requests from this IP, please try again later.',
      429,
    );
  },
});
