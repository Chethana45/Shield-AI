import { Evidence, RiskScore } from '@shieldai/types';

export interface StructuredReasoningInput {
  rawText: string;
  sourceType: string;
  detectedEvidence: Evidence[];
  calculatedRisk: RiskScore;
  explainModeRequested?: boolean;
}

export interface StructuredReasoningOutput {
  summary: string;
  executiveBrief: string;
  facts: string[];
  inferences: string[];
  uncertainties: string[];
  recommendedActions: string[];
  simplifiedExplanation?: string;
}

export interface AIProvider {
  name: string;
  generateInvestigationReasoning(
    input: StructuredReasoningInput,
  ): Promise<StructuredReasoningOutput>;
  simplifyContractText(legalText: string): Promise<string>;
}
