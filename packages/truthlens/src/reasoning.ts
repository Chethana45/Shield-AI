import { Evidence, InvestigationReport, RiskScore } from '@shieldai/types';
import { ProcessedContent } from './processor';
import { AIProvider } from '@shieldai/services';
import { TRUTHLENS_LEGAL_DISCLAIMER } from '@shieldai/shared';

export interface ReasoningInput {
  content: ProcessedContent;
  evidence: Evidence[];
  riskScore: RiskScore;
  explainMode?: boolean;
}

export interface AIReasoningEngine {
  generateReport(
    input: ReasoningInput,
  ): Promise<Omit<InvestigationReport, 'id' | 'investigationId' | 'generatedAt'>>;
}

export class TruthLensReasoningEngine implements AIReasoningEngine {
  private readonly aiProvider?: AIProvider;

  constructor(aiProvider?: AIProvider) {
    this.aiProvider = aiProvider;
  }

  public async generateReport(
    input: ReasoningInput,
  ): Promise<Omit<InvestigationReport, 'id' | 'investigationId' | 'generatedAt'>> {
    // If AIProvider is provided, invoke it for deep explainable reasoning
    if (this.aiProvider) {
      try {
        const aiOutput = await this.aiProvider.generateInvestigationReasoning({
          rawText: input.content.normalizedText,
          sourceType: input.content.sourceType,
          detectedEvidence: input.evidence,
          calculatedRisk: input.riskScore,
          explainModeRequested: input.explainMode,
        });

        return {
          summary: aiOutput.summary,
          executiveBrief: aiOutput.executiveBrief,
          facts: aiOutput.facts,
          inferences: aiOutput.inferences,
          uncertainties: aiOutput.uncertainties,
          recommendedActions: aiOutput.recommendedActions,
          explainModeText: aiOutput.simplifiedExplanation,
          disclaimer: TRUTHLENS_LEGAL_DISCLAIMER,
        };
      } catch (err: unknown) {
        // Safe degraded fallback if AI provider has a temporary failure/limit
        return this.generateFallbackReport(input, err instanceof Error ? err.message : undefined);
      }
    }

    return this.generateFallbackReport(input);
  }

  private generateFallbackReport(
    input: ReasoningInput,
    warningNote?: string,
  ): Omit<InvestigationReport, 'id' | 'investigationId' | 'generatedAt'> {
    const { riskScore, evidence } = input;
    const signalNames = evidence.map(e => e.title);

    const summary =
      evidence.length > 0
        ? `Deterministic analysis identified ${evidence.length} risk signals resulting in a ${riskScore.level} rating (${riskScore.score}/100).`
        : `Deterministic analysis flagged no high-risk signals (Score: ${riskScore.score}/100).`;

    const facts = [
      `Input analyzed via ${input.content.sourceType} extractor.`,
      `Extracted character count: ${input.content.characterCount}, word count: ${input.content.wordCount}.`,
      ...evidence.filter(e => e.supportingText).map(e => `Observed text: "${e.supportingText}"`),
    ];

    const inferences = evidence.map(
      e => `Detected pattern '${e.type}' with ${e.severity} severity indicates elevated risk.`,
    );

    const uncertainties = [
      'Authenticity of external parties cannot be confirmed without direct out-of-band verification.',
    ];

    const recommendedActions =
      riskScore.score > 30
        ? [
            'Do not submit payments, credentials, or sensitive documents.',
            'Verify the communication through independently researched official contact channels.',
            'Avoid clicking suspicious links or downloading attached payloads.',
          ]
        : [
            'No immediate high-risk indicators detected.',
            'Continue exercising standard digital safety precautions.',
          ];

    const executiveBrief = `${summary} ${signalNames.length > 0 ? `Key indicators: ${signalNames.join(', ')}.` : ''}${warningNote ? ` Note: ${warningNote}` : ''}`;

    return {
      summary,
      executiveBrief,
      facts,
      inferences,
      uncertainties,
      recommendedActions,
      explainModeText: input.explainMode
        ? `This was checked by our digital safety tools. Risk level: ${riskScore.level.toLowerCase().replace('_', ' ')}. ${riskScore.score > 30 ? 'Be careful and do not send money or personal info.' : 'Looks relatively safe, but always stay alert.'}`
        : undefined,
      disclaimer: TRUTHLENS_LEGAL_DISCLAIMER,
    };
  }
}
