import { NEOData, FireballData, SystemIntegration } from '@/types/meteor-madness';

const NASA_API_KEY = process.env.NEXT_PUBLIC_NASA_API_KEY || 'DEMO_KEY';

export const apiConfig: SystemIntegration = {
  endpoints: {
    nasa: {
      neoWs: 'https://api.nasa.gov/neo/rest/v1',
      fireball: 'https://ssd-api.jpl.nasa.gov/fireball.api',
      cneos: 'https://ssd-api.jpl.nasa.gov/cad.api',
      sbdb: 'https://ssd-api.jpl.nasa.gov/sbdb.api',
    },
    esa: {
      neocc: 'https://neo.ssa.esa.int/PSDB-portlet/download',
    },
    custom: {
      alerts: '/api/alerts',
      predictions: '/api/predictions',
      mitigation: '/api/mitigation',
    },
  },
  apiKeys: {
    nasa: NASA_API_KEY,
  },
  rateLimits: [
    { endpoint: 'nasa', requestsPerHour: 1000 },
    { endpoint: 'esa', requestsPerHour: 100 },
  ],
};

/**
 * Fetch Near-Earth Objects (NEOs) from NASA NeoWs API
 */
export async function fetchNEOs(startDate?: string, endDate?: string): Promise<NEOData[]> {
  try {
    const start = startDate || new Date().toISOString().split('T')[0];
    const end = endDate || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    
    const url = `${apiConfig.endpoints.nasa.neoWs}/feed?start_date=${start}&end_date=${end}&api_key=${NASA_API_KEY}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`NASA API error: ${response.statusText}`);
    }
    
    const data = await response.json();
    const neos: NEOData[] = [];
    
    // Parse the nested date structure
    Object.values(data.near_earth_objects).forEach((dateNeos: any) => {
      neos.push(...dateNeos);
    });
    
    return neos;
  } catch (error) {
    console.error('Error fetching NEOs:', error);
    return [];
  }
}

/**
 * Fetch specific NEO details by ID
 */
export async function fetchNEODetails(asteroidId: string): Promise<NEOData | null> {
  try {
    const url = `${apiConfig.endpoints.nasa.neoWs}/neo/${asteroidId}?api_key=${NASA_API_KEY}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`NASA API error: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error fetching NEO details:', error);
    return null;
  }
}

/**
 * Fetch fireball data from NASA
 */
export async function fetchFireballs(): Promise<FireballData[]> {
  try {
    const url = `${apiConfig.endpoints.nasa.fireball}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`NASA Fireball API error: ${response.statusText}`);
    }
    
    const data = await response.json();
    
    // Parse the data array format from NASA
    if (!data.data) return [];
    
    return data.data.map((item: any[]) => ({
      date: item[0],
      energy: parseFloat(item[1]) || 0,
      impact_e: parseFloat(item[2]) || 0,
      lat: parseFloat(item[3]) || 0,
      lon: parseFloat(item[4]) || 0,
      alt: parseFloat(item[5]) || 0,
      vel: parseFloat(item[6]) || 0,
    }));
  } catch (error) {
    console.error('Error fetching fireballs:', error);
    return [];
  }
}

/**
 * Fetch close approach data
 */
export async function fetchCloseApproachData(dateMin?: string, dateMax?: string, distMax?: string) {
  try {
    const params = new URLSearchParams({
      ...(dateMin && { 'date-min': dateMin }),
      ...(dateMax && { 'date-max': dateMax }),
      ...(distMax && { 'dist-max': distMax }),
    });
    
    const url = `${apiConfig.endpoints.nasa.cneos}?${params.toString()}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`NASA CNEOS API error: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error fetching close approach data:', error);
    return null;
  }
}

/**
 * Search Small-Body Database
 */
export async function searchSmallBodyDB(query: string) {
  try {
    const url = `${apiConfig.endpoints.nasa.sbdb}?sstr=${encodeURIComponent(query)}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`NASA SBDB API error: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error searching small body database:', error);
    return null;
  }
}

/**
 * Calculate impact risk score based on NEO data
 */
export function calculateRiskScore(neo: NEOData): number {
  const hazardMultiplier = neo.is_potentially_hazardous_asteroid ? 2 : 1;
  const diameter = neo.estimated_diameter.kilometers.estimated_diameter_max;
  const approaches = neo.close_approach_data || [];
  
  if (approaches.length === 0) return 0;
  
  const closestApproach = approaches[0];
  const missDistance = parseFloat(closestApproach.miss_distance.kilometers);
  const velocity = parseFloat(closestApproach.relative_velocity.kilometers_per_second);
  
  // Risk score formula (0-100)
  const distanceScore = Math.max(0, 100 - (missDistance / 1000000) * 10);
  const sizeScore = Math.min(100, diameter * 100);
  const velocityScore = Math.min(100, velocity * 5);
  
  return Math.min(100, (distanceScore * 0.4 + sizeScore * 0.3 + velocityScore * 0.3) * hazardMultiplier);
}

/**
 * Determine risk level from score
 */
export function getRiskLevel(score: number): 'high' | 'medium' | 'low' {
  if (score >= 70) return 'high';
  if (score >= 40) return 'medium';
  return 'low';
}
