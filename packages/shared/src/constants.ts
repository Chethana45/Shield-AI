export const APP_NAME = 'ShieldAI';
export const CORE_ENGINE_NAME = 'TruthLens';
export const API_VERSION = 'v1';

export const TRUTHLENS_LEGAL_DISCLAIMER =
  'ShieldAI TruthLens provides automated signal analysis and risk indicators for informational purposes. Findings do not constitute legal advice, financial advice, or an infallible declaration of safety or fraud. Always verify findings independently through trusted channels.';

export const ERROR_CODES = {
  BAD_REQUEST: 'BAD_REQUEST',
  UNAUTHORIZED: 'UNAUTHORIZED',
  FORBIDDEN: 'FORBIDDEN',
  NOT_FOUND: 'NOT_FOUND',
  RATE_LIMITED: 'RATE_LIMITED',
  PAYLOAD_TOO_LARGE: 'PAYLOAD_TOO_LARGE',
  UNSUPPORTED_MEDIA_TYPE: 'UNSUPPORTED_MEDIA_TYPE',
  INTERNAL_SERVER_ERROR: 'INTERNAL_SERVER_ERROR',
  SSRF_BLOCKED: 'SSRF_BLOCKED',
  AI_SERVICE_UNAVAILABLE: 'AI_SERVICE_UNAVAILABLE',
} as const;
