export type PreventionMethodType =
  | 'nuclear'
  | 'kinetic'
  | 'gravity-tractor'
  | 'solar-sail';

export interface PreventionMethod {
  type: PreventionMethodType;
  successProbability: number; // 0-1
  deploymentTime: number; // in hours
}

export interface MitigationStrategy {
  preventionMethods: PreventionMethod[];
  assumedAsteroidDiameterM?: number;
  timeToImpactHours?: number;
  requiredDeltaV?: number; // m/s
}

export interface MitigationResult {
  overallSuccessProbability: number; // 0-1
  recommendedMethod: PreventionMethodType;
  estimatedLeadTimeHours: number;
  notes?: string;
}
