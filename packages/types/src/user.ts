export type UserRole = 'USER' | 'INVESTIGATOR' | 'ADMIN';

export type UserPlan = 'FREE' | 'PRO' | 'FAMILY' | 'BUSINESS';

export type DetectiveRank =
  | 'Rookie Detective'
  | 'Investigator'
  | 'Cyber Agent'
  | 'Elite Guardian'
  | 'Legendary Protector';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  plan: UserPlan;
  detectiveRank: DetectiveRank;
  investigationsCount: number;
  threatsDetectedCount: number;
  reputationPoints: number;
  createdAt: string;
  updatedAt: string;
}

export interface Achievement {
  id: string;
  userId: string;
  name: string;
  description: string;
  badgeIcon: string;
  unlockedAt: string;
}

export interface AuditLog {
  id: string;
  userId?: string;
  action: string;
  resource: string;
  resourceId?: string;
  ipAddress?: string;
  userAgent?: string;
  metadata?: Record<string, unknown>;
  createdAt: string;
}
