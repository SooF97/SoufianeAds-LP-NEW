
export type BusinessModel = 'service' | 'product';

export interface QualificationData {
  name: string;
  businessName: string;
  email: string;
  phone: string;
  country: string;
  city: string;
  monthlyBudget: string;
  isDecisionMaker: boolean;
  desiredOutcome: string;
  adChallenges: string;
}

export interface ResultCard {
  title: string;
  metric: string;
  value: string;
  description: string;
}
