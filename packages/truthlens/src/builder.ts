import { Investigation, InvestigationInput, InvestigationType } from '@shieldai/types';

export interface BuildInvestigationParams {
  caseNumber: string;
  userId: string;
  type: InvestigationType;
  title: string;
  input: InvestigationInput;
}

export interface InvestigationBuilder {
  createPendingInvestigation(params: BuildInvestigationParams): Investigation;
}
