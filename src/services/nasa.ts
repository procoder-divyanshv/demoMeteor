import type { HazardFeed, HazardZone } from '@/domain/globeEnhancements';

export type NeoItem = {
  id: string;
  name: string;
  is_potentially_hazardous_asteroid?: boolean;
  close_approach_data?: Array<{
    close_approach_date_full?: string;
    miss_distance?: { kilometers?: string };
    orbiting_body?: string;
    relative_velocity?: { kilometers_per_second?: string };
  }>;
};

export type FireballItem = {
  energy?: string;
  impact_e?: string;
  latitude?: string;
  longitude?: string;
  alt?: string;
  date?: string;
};

export async function fetchNeoHazards(apiBase = ''): Promise<HazardFeed> {
  try {
    const res = await fetch(`${apiBase}/api/nasa/neo`);
    if (!res.ok) throw new Error('Failed to fetch NEO data');
    const data: { items: NeoItem[] } = await res.json();

    const zones: HazardZone[] = [];

    for (const item of data.items) {
      const approach = item.close_approach_data?.[0];
      if (!approach) continue;
      // We don't have lat/lng from NEO; approximate with synthetic mapping for demo
      const risk: HazardZone['riskLevel'] = item.is_potentially_hazardous_asteroid
        ? 'high'
        : 'low';
      const severity = item.is_potentially_hazardous_asteroid ? 0.8 : 0.2;
      const seed = (parseInt(item.id.replace(/\D/g, ''), 10) || 1) % 360;
      const lat = ((seed * 17) % 180) - 90;
      const lng = (seed * 29) % 360 - 180;
      zones.push({
        id: item.id,
        name: item.name,
        coordinates: { lat, lng },
        riskLevel: risk,
        severityScore: severity,
        updatedAt: approach.close_approach_date_full ?? new Date().toISOString(),
        source: 'NEO',
      });
    }

    return { zones, generatedAt: new Date().toISOString() };
  } catch (e) {
    return { zones: [], generatedAt: new Date().toISOString() };
  }
}

export async function fetchFireballHazards(apiBase = ''): Promise<HazardFeed> {
  try {
    const res = await fetch(`${apiBase}/api/nasa/fireball`);
    if (!res.ok) throw new Error('Failed to fetch Fireball data');
    const data: { items: FireballItem[] } = await res.json();

    const zones: HazardZone[] = (data.items || [])
      .filter((f) => f.latitude && f.longitude)
      .map((f, idx) => {
        const lat = Number(f.latitude);
        const lng = Number(f.longitude);
        const energyKt = Number(f.energy || '0');
        const risk: HazardZone['riskLevel'] = energyKt > 1 ? 'medium' : 'low';
        const severity = Math.min(1, Math.max(0.1, energyKt / 10));
        return {
          id: `fireball-${idx}`,
          name: 'Fireball',
          coordinates: { lat, lng },
          riskLevel: risk,
          severityScore: severity,
          updatedAt: f.date || new Date().toISOString(),
          source: 'Fireball',
        };
      });

    return { zones, generatedAt: new Date().toISOString() };
  } catch (e) {
    return { zones: [], generatedAt: new Date().toISOString() };
  }
}
