import { EvidenceType, RiskLevel, RiskThresholdConfig } from '@shieldai/types';

export const DEFAULT_RISK_THRESHOLDS: RiskThresholdConfig = {
  lowRiskMax: 30,
  cautionMax: 60,
  suspiciousMax: 80,
  highRiskMax: 100,
};

export const DEFAULT_SIGNAL_WEIGHTS: Record<EvidenceType, number> = {
  upfront_payment: 25,
  credential_request: 25,
  suspicious_url: 25,
  identity_mismatch: 20,
  impersonation: 20,
  known_pattern: 15,
  urgency: 15,
  missing_company_information: 15,
  unrealistic_compensation: 20,
  ssl_tls_issue: 20,
  dns_anomaly: 15,
  domain_anomaly: 15,
  auto_renewal: 10,
  cancellation_penalty: 15,
  hidden_fee: 20,
  general_suspicion: 10,
};

export function getRiskLevelFromScore(
  score: number,
  config: RiskThresholdConfig = DEFAULT_RISK_THRESHOLDS,
): RiskLevel {
  const normalized = Math.max(0, Math.min(100, Math.round(score)));
  if (normalized <= config.lowRiskMax) {
    return 'LOW_RISK';
  }
  if (normalized <= config.cautionMax) {
    return 'CAUTION';
  }
  if (normalized <= config.suspiciousMax) {
    return 'SUSPICIOUS';
  }
  return 'HIGH_RISK';
}
