export type EvidenceSeverity = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export type EvidenceType =
  | 'upfront_payment'
  | 'urgency'
  | 'suspicious_url'
  | 'credential_request'
  | 'impersonation'
  | 'domain_anomaly'
  | 'identity_mismatch'
  | 'known_pattern'
  | 'missing_company_information'
  | 'auto_renewal'
  | 'cancellation_penalty'
  | 'hidden_fee'
  | 'unrealistic_compensation'
  | 'ssl_tls_issue'
  | 'dns_anomaly'
  | 'general_suspicion';

export type EvidenceCategory = 'TECHNICAL' | 'CONTENT' | 'BEHAVIORAL' | 'LEGAL';

export interface Evidence {
  id: string;
  type: EvidenceType;
  category: EvidenceCategory;
  severity: EvidenceSeverity;
  title: string;
  description: string;
  source: 'OCR' | 'TEXT_PARSER' | 'DNS_LOOKUP' | 'TLS_CHECK' | 'CONTENT_ANALYSIS' | 'USER_SUBMISSION';
  confidence: number; // 0 to 1
  supportingText?: string;
  supportingReference?: string;
  detectedAt: string;
}
