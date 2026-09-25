import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { AppError } from '../utils/errors';
import { sendError } from '../utils/response';
import { logger } from '../utils/logger';
import { ERROR_CODES } from '@shieldai/shared';
import { env } from '../config/env';

export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  _next: NextFunction,
): void {
  const requestId = (req.headers['x-request-id'] as string) || 'unknown';

  // 1. Handle Zod Validation Errors
  if (err instanceof ZodError) {
    logger.warn({ requestId, err: err.format() }, 'Input validation failure');
    sendError(
      res,
      ERROR_CODES.BAD_REQUEST,
      'Validation error',
      400,
      err.errors.map(e => ({
        path: e.path.join('.'),
        message: e.message,
      })),
    );
    return;
  }

  // 2. Handle Known Application Errors
  if (err instanceof AppError) {
    logger.warn(
      {
        requestId,
        code: err.code,
        statusCode: err.statusCode,
        message: err.message,
        details: err.details,
      },
      'Application operational error',
    );
    sendError(res, err.code, err.message, err.statusCode, err.details);
    return;
  }

  // 3. Handle Unexpected Server Errors (never leak internal stack to user)
  logger.error(
    {
      requestId,
      errName: err.name,
      errMessage: err.message,
      stack: env.NODE_ENV === 'development' ? err.stack : undefined,
    },
    'Unhandled server error',
  );

  sendError(
    res,
    ERROR_CODES.INTERNAL_SERVER_ERROR,
    'Something went wrong while processing this request.',
    500,
  );
}
