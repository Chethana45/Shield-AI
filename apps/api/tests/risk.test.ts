import { describe, it, expect } from 'vitest';
import { DeterministicRiskEngine } from '@shieldai/truthlens';
import { Evidence } from '@shieldai/types';

function makeEvidence(
  id: string,
  type: Evidence['type'],
  category: Evidence['category'],
  severity: Evidence['severity'],
  title: string,
  description: string,
  source: Evidence['source'] = 'TEXT_PARSER',
): Evidence {
  return {
    id,
    type,
    category,
    severity,
    title,
    description,
    source,
    confidence: 1.0,
    detectedAt: new Date().toISOString(),
  };
}

describe('TruthLens Deterministic Risk Engine', () => {
  const engine = new DeterministicRiskEngine();

  it('calculates 0 score and LOW_RISK for empty evidence list', () => {
    const result = engine.calculateRisk([]);
    expect(result.score).toBe(0);
    expect(result.level).toBe('LOW_RISK');
    expect(result.signals).toHaveLength(0);
  });

  it('accumulates signal weights and assigns correct risk levels', () => {
    const sampleEvidence: Evidence[] = [
      makeEvidence('ev_1', 'upfront_payment', 'CONTENT', 'HIGH', 'Upfront Payment Request', 'Demanded ₹2999 fee before registration'),
      makeEvidence('ev_2', 'urgency', 'BEHAVIORAL', 'MEDIUM', 'Artificial Urgency', 'Demanded payment within 15 minutes'),
      makeEvidence('ev_3', 'suspicious_url', 'TECHNICAL', 'HIGH', 'Suspicious Domain Link', 'Unverified shortlink'),
      makeEvidence('ev_4', 'missing_company_information', 'CONTENT', 'MEDIUM', 'Missing Company Information', 'No registered office or corporate email', 'CONTENT_ANALYSIS'),
    ];

    const result = engine.calculateRisk(sampleEvidence);

    // upfront_payment (25) + urgency (15) + suspicious_url (25) + missing_company_info (15) = 80
    expect(result.score).toBe(80);
    expect(result.level).toBe('SUSPICIOUS');
    expect(result.signals).toHaveLength(4);
    expect(result.calculationBreakdown.rawSignalTotal).toBe(80);
  });

  it('caps risk score at 100 max and marks as HIGH_RISK', () => {
    const heavyEvidence: Evidence[] = [
      makeEvidence('ev_1', 'upfront_payment', 'CONTENT', 'HIGH', 'Upfront payment', 'test'),
      makeEvidence('ev_2', 'credential_request', 'CONTENT', 'CRITICAL', 'Password request', 'test'),
      makeEvidence('ev_3', 'suspicious_url', 'TECHNICAL', 'HIGH', 'Phishing domain', 'test'),
      makeEvidence('ev_4', 'identity_mismatch', 'CONTENT', 'HIGH', 'Impersonation mismatch', 'test'),
      makeEvidence('ev_5', 'known_pattern', 'BEHAVIORAL', 'HIGH', 'Known fraud syndicate pattern', 'test'),
    ];

    // 25 + 25 + 25 + 20 + 15 = 110 -> capped to 100
    const result = engine.calculateRisk(heavyEvidence);
    expect(result.score).toBe(100);
    expect(result.level).toBe('HIGH_RISK');
  });
});
