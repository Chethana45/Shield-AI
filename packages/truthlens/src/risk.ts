import { Evidence, RiskLevel, RiskScore, RiskSignal, RiskThresholdConfig } from '@shieldai/types';
import { DEFAULT_RISK_THRESHOLDS, DEFAULT_SIGNAL_WEIGHTS, getRiskLevelFromScore } from '@shieldai/shared';

export interface RiskEngineOptions {
  thresholds?: RiskThresholdConfig;
  signalWeights?: Partial<typeof DEFAULT_SIGNAL_WEIGHTS>;
}

export interface RiskEngine {
  calculateRisk(evidenceList: Evidence[], options?: RiskEngineOptions): RiskScore;
}

export class DeterministicRiskEngine implements RiskEngine {
  calculateRisk(evidenceList: Evidence[], options?: RiskEngineOptions): RiskScore {
    const thresholds = options?.thresholds ?? DEFAULT_RISK_THRESHOLDS;
    const weights = { ...DEFAULT_SIGNAL_WEIGHTS, ...options?.signalWeights };

    const signals: RiskSignal[] = [];
    let rawTotal = 0;

    for (const evidence of evidenceList) {
      const weight = weights[evidence.type] ?? 10;
      // Adjust weight by confidence (0..1)
      const adjustedWeight = Math.round(weight * Math.max(0.5, evidence.confidence));

      signals.push({
        id: `sig_${evidence.id}`,
        name: evidence.type,
        weight: adjustedWeight,
        evidenceId: evidence.id,
        category: evidence.category === 'TECHNICAL' ? 'technical' : 'content',
        description: evidence.title,
      });

      rawTotal += adjustedWeight;
    }

    // Sigmoid or linear cap normalization: normalized = min(100, rawTotal)
    const normalizedScore = Math.min(100, Math.max(0, rawTotal));
    const level: RiskLevel = getRiskLevelFromScore(normalizedScore, thresholds);

    let thresholdMin = 0;
    let thresholdMax = thresholds.lowRiskMax;
    if (level === 'CAUTION') {
      thresholdMin = thresholds.lowRiskMax + 1;
      thresholdMax = thresholds.cautionMax;
    } else if (level === 'SUSPICIOUS') {
      thresholdMin = thresholds.cautionMax + 1;
      thresholdMax = thresholds.suspiciousMax;
    } else if (level === 'HIGH_RISK') {
      thresholdMin = thresholds.suspiciousMax + 1;
      thresholdMax = thresholds.highRiskMax;
    }

    return {
      score: normalizedScore,
      level,
      confidence: evidenceList.length > 0 ? 0.85 : 0.95,
      signals,
      calculatedAt: new Date().toISOString(),
      calculationBreakdown: {
        rawSignalTotal: rawTotal,
        normalizedScore,
        thresholdApplied: {
          level,
          min: thresholdMin,
          max: thresholdMax,
        },
      },
    };
  }
}
