import { describe, it, expect } from 'vitest';
import { DeterministicRiskEngine } from '@shieldai/truthlens';
import { Evidence } from '@shieldai/types';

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
      {
        id: 'ev_1',
        type: 'upfront_payment',
        category: 'CONTENT',
        severity: 'HIGH',
        title: 'Upfront Payment Request',
        description: 'Demanded ₹2999 fee before registration',
        source: 'TEXT_PARSER',
        confidence: 1.0,
        detectedAt: new Date().toISOString(),
      },
      {
        id: 'ev_2',
        type: 'urgency',
        category: 'BEHAVIORAL',
        severity: 'MEDIUM',
        title: 'Artificial Urgency',
        description: 'Demanded payment within 15 minutes',
        source: 'TEXT_PARSER',
        confidence: 1.0,
        detectedAt: new Date().toISOString(),
      },
      {
        id: 'ev_3',
        type: 'suspicious_url',
        category: 'TECHNICAL',
        severity: 'HIGH',
        title: 'Suspicious Domain Link',
        description: 'Unverified shortlink',
        source: 'TEXT_PARSER',
        confidence: 1.0,
        detectedAt: new Date().toISOString(),
      },
      {
        id: 'ev_4',
        type: 'missing_company_information',
        category: 'CONTENT',
        severity: 'MEDIUM',
        title: 'Missing Company Information',
        description: 'No registered office or corporate email',
        source: 'CONTENT_ANALYSIS',
        confidence: 1.0,
        detectedAt: new Date().toISOString(),
      },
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
      {
        id: 'ev_1',
        type: 'upfront_payment',
        category: 'CONTENT',
        severity: 'HIGH',
        title: 'Upfront payment',
        description: 'test',
        source: 'TEXT_PARSER',
        confidence: 1.0,
        detectedAt: new Date().toISOString(),
      },
      {
        id: 'ev_2',
        type: 'credential_request',
        category: 'CONTENT',
        severity: 'CRITICAL',
        title: 'Password request',
        description: 'test',
        source: 'TEXT_PARSER',
        confidence: 1.0,
        detectedAt: new Date().toISOString(),
      },
      {
        id: 'ev_3',
        type: 'suspicious_url',
        category: 'TECHNICAL',
        severity: 'HIGH',
        title: 'Phishing domain',
        description: 'test',
        source: 'TEXT_PARSER',
        confidence: 1.0,
        detectedAt: new Date().toISOString(),
      },
      {
        id: 'ev_4',
        type: 'identity_mismatch',
        category: 'CONTENT',
        severity: 'HIGH',
        title: 'Impersonation mismatch',
        description: 'test',
        source: 'TEXT_PARSER',
        confidence: 1.0,
        detectedAt: new Date().toISOString(),
      },
      {
        id: 'ev_5',
        type: 'known_pattern',
        category: 'BEHAVIORAL',
        severity: 'HIGH',
        title: 'Known fraud syndicate pattern',
        description: 'test',
        source: 'TEXT_PARSER',
        confidence: 1.0,
        detectedAt: new Date().toISOString(),
      },
    ];

    // 25 + 25 + 25 + 20 + 15 = 110 -> capped to 100
    const result = engine.calculateRisk(heavyEvidence);
    expect(result.score).toBe(100);
    expect(result.level).toBe('HIGH_RISK');
  });
});
