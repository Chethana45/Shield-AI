export interface SafeFetchResult {
  finalUrl: string;
  statusCode: number;
  htmlContent: string;
  headers: Record<string, string>;
  ipAddress: string;
  redirectCount: number;
  responseTimeMs: number;
  tlsInfo?: {
    valid: boolean;
    issuer?: string;
    validTo?: string;
  };
}

export interface SafeFetchOptions {
  maxRedirects?: number;
  timeoutMs?: number;
  maxSizeBytes?: number;
  userAgent?: string;
}

export interface SafeURLFetcher {
  name: string;
  validateUrl(rawUrl: string): Promise<{ valid: boolean; reason?: string }>;
  fetchSafely(rawUrl: string, options?: SafeFetchOptions): Promise<SafeFetchResult>;
}
