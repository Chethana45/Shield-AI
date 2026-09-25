import { ERROR_CODES } from '@shieldai/shared';

export class AppError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly details?: unknown;
  public readonly isOperational: boolean;

  constructor(
    message: string,
    statusCode = 500,
    code: string = ERROR_CODES.INTERNAL_SERVER_ERROR,
    details?: unknown,
  ) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}

export class BadRequestError extends AppError {
  constructor(message = 'Invalid request payload', details?: unknown) {
    super(message, 400, ERROR_CODES.BAD_REQUEST, details);
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = 'Authentication required') {
    super(message, 401, ERROR_CODES.UNAUTHORIZED);
  }
}

export class ForbiddenError extends AppError {
  constructor(message = 'You do not have permission to access this resource') {
    super(message, 403, ERROR_CODES.FORBIDDEN);
  }
}

export class NotFoundError extends AppError {
  constructor(message = 'Requested resource not found') {
    super(message, 404, ERROR_CODES.NOT_FOUND);
  }
}

export class RateLimitExceededError extends AppError {
  constructor(message = 'Rate limit exceeded. Please try again later.') {
    super(message, 429, ERROR_CODES.RATE_LIMITED);
  }
}

export class SsrfBlockedError extends AppError {
  constructor(message = 'Target URL cannot be accessed due to security policy') {
    super(message, 400, ERROR_CODES.SSRF_BLOCKED);
  }
}
