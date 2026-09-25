import { DetectiveRank } from '@shieldai/types';

export interface RankDefinition {
  rank: DetectiveRank;
  minPoints: number;
  badge: string;
  description: string;
}

export const DETECTIVE_RANKS: RankDefinition[] = [
  {
    rank: 'Rookie Detective',
    minPoints: 0,
    badge: '🛡️',
    description: 'Starting your journey in threat analysis and digital protection.',
  },
  {
    rank: 'Investigator',
    minPoints: 100,
    badge: '🔍',
    description: 'Demonstrated proficiency in spotting digital manipulation and deceptive links.',
  },
  {
    rank: 'Cyber Agent',
    minPoints: 300,
    badge: '⚡',
    description: 'Skilled evaluator of complex contracts, recruitment frauds, and social engineering.',
  },
  {
    rank: 'Elite Guardian',
    minPoints: 750,
    badge: '🌟',
    description: 'Master investigator identifying stealth deceptive practices and hidden subscription traps.',
  },
  {
    rank: 'Legendary Protector',
    minPoints: 1500,
    badge: '👑',
    description: 'Top-tier digital investigator protecting communities and systems with vigilant precision.',
  },
];

export function getRankFromPoints(points: number): RankDefinition {
  for (let i = DETECTIVE_RANKS.length - 1; i >= 0; i--) {
    const rankDef = DETECTIVE_RANKS[i];
    if (rankDef && points >= rankDef.minPoints) {
      return rankDef;
    }
  }
  return DETECTIVE_RANKS[0]!;
}
