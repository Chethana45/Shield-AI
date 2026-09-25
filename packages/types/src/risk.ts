export type RiskLevel = 'LOW_RISK' | 'CAUTION' | 'SUSPICIOUS' | 'HIGH_RISK';

export interface RiskSignal {
  id: string;
  name: string;
  weight: number;
  evidenceId: string;
  category: 'technical' | 'content' | 'behavioral' | 'pattern';
  description: string;
}

export interface RiskScore {
  score: number; // 0 to 100
  level: RiskLevel;
  confidence: number; // 0 to 1
  signals: RiskSignal[];
  calculatedAt: string;
  calculationBreakdown: {
    rawSignalTotal: number;
    normalizedScore: number;
    thresholdApplied: {
      level: RiskLevel;
      min: number;
      max: number;
    };
  };
}

export interface RiskThresholdConfig {
  lowRiskMax: number;     // e.g. 30
  cautionMax: number;     // e.g. 60
  suspiciousMax: number;  // e.g. 80
  highRiskMax: number;    // e.g. 100
}
