import { InputProcessor } from './processor';
import { EvidenceEngine } from './evidence';
import { RiskEngine, DeterministicRiskEngine } from './risk';
import { AIReasoningEngine } from './reasoning';

export interface TruthLensDependencies {
  processor: InputProcessor;
  evidenceEngine: EvidenceEngine;
  riskEngine?: RiskEngine;
  reasoningEngine?: AIReasoningEngine;
}

export class TruthLensCoordinator {
  public readonly processor: InputProcessor;
  public readonly evidenceEngine: EvidenceEngine;
  public readonly riskEngine: RiskEngine;
  public readonly reasoningEngine?: AIReasoningEngine;

  constructor(deps: TruthLensDependencies) {
    this.processor = deps.processor;
    this.evidenceEngine = deps.evidenceEngine;
    this.riskEngine = deps.riskEngine ?? new DeterministicRiskEngine();
    this.reasoningEngine = deps.reasoningEngine;
  }

  public getRiskEngine(): RiskEngine {
    return this.riskEngine;
  }
}
