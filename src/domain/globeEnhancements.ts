export interface HazardZone {
  id: string;
  name?: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  riskLevel: 'high' | 'medium' | 'low';
  severityScore?: number; // 0 - 1 normalized
  updatedAt?: string; // ISO timestamp
  source?: 'NEO' | 'Fireball' | 'Manual';
}

export type HazardFeed = {
  zones: HazardZone[];
  generatedAt: string; // ISO timestamp
};
