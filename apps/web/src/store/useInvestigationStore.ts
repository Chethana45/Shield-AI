import { create } from 'zustand';
import { Investigation } from '@shieldai/types';

interface InvestigationState {
  currentInvestigation: Investigation | null;
  recentInvestigations: Investigation[];
  setCurrentInvestigation: (investigation: Investigation | null) => void;
  setRecentInvestigations: (list: Investigation[]) => void;
  addInvestigation: (investigation: Investigation) => void;
}

export const useInvestigationStore = create<InvestigationState>(set => ({
  currentInvestigation: null,
  recentInvestigations: [],
  setCurrentInvestigation: investigation => set({ currentInvestigation: investigation }),
  setRecentInvestigations: list => set({ recentInvestigations: list }),
  addInvestigation: investigation =>
    set(state => ({
      recentInvestigations: [investigation, ...state.recentInvestigations],
      currentInvestigation: investigation,
    })),
}));
