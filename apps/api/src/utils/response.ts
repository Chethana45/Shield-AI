import { Response } from 'express';
import { createSuccessResponse, createErrorResponse } from '@shieldai/shared';

export function sendSuccess<T>(
  res: Response,
  data: T,
  statusCode = 200,
  meta?: { page?: number; limit?: number; total?: number },
): Response {
  const requestId = res.getHeader('x-request-id') as string | undefined;
  return res.status(statusCode).json(createSuccessResponse(data, { ...meta, requestId }));
}

export function sendError(
  res: Response,
  code: string,
  message: string,
  statusCode = 500,
  details?: unknown,
): Response {
  const requestId = res.getHeader('x-request-id') as string | undefined;
  return res.status(statusCode).json(createErrorResponse(code, message, details, requestId));
}
