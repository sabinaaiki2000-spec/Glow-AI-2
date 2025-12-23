
export enum UserTier {
  FREE = 'FREE',
  PREMIUM = 'PREMIUM'
}

export interface AnalysisOpportunity {
  category: string;
  suggestion: string;
  benefit: string;
}

export interface GlowUpAnalysis {
  facialFeatures: string;
  skinCondition: string;
  hairAnalysis: string;
  bodyPosture: string;
  opportunities: AnalysisOpportunity[];
  enhancementPrompt: string;
}

export interface TransformationPlan {
  durationDays: number;
  routines: {
    skin: string[];
    hair: string[];
    facial: string[];
    lifestyle: string[];
  };
  checklists: string[];
  milestones: string[];
}

export interface FullGlowUpReport {
  analysis: GlowUpAnalysis;
  plan: TransformationPlan;
  glowUpImageUrl?: string;
}
