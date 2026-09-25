import { ApiErrorResponse, ApiSuccessResponse } from '@shieldai/types';

export function createSuccessResponse<T>(
  data: T,
  meta?: { page?: number; limit?: number; total?: number; requestId?: string },
): ApiSuccessResponse<T> {
  return {
    success: true,
    data,
    ...(meta ? { meta } : {}),
  };
}

export function createErrorResponse(
  code: string,
  message: string,
  details?: unknown,
  requestId?: string,
): ApiErrorResponse {
  return {
    success: false,
    error: {
      code,
      message,
      ...(details !== undefined ? { details } : {}),
      ...(requestId ? { requestId } : {}),
    },
  };
}
