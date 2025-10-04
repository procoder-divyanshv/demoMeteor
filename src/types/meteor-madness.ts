// Hazard Zone Types
export interface HazardZone {
  id: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  riskLevel: 'high' | 'medium' | 'low';
  radius: number; // in km
  estimatedImpactTime?: Date;
  impactProbability: number; // 0-1
  asteroidData?: {
    name: string;
    diameter: number; // in meters
    velocity: number; // km/s
    composition: string;
  };
}

// Real-time Alert System
export interface AlertSystem {
  id: string;
  timestamp: Date;
  priority: 'critical' | 'warning' | 'info';
  recipients: string[];
  message: string;
  alertType: 'impact' | 'near-miss' | 'detection' | 'all-clear';
  affectedZones: HazardZone[];
  actionRequired: boolean;
  smsAlert?: {
    sent: boolean;
    deliveryStatus: 'pending' | 'delivered' | 'failed';
  };
}

// Mitigation Strategy Types
export interface MitigationStrategy {
  id: string;
  name: string;
  preventionMethods: {
    type: 'nuclear' | 'kinetic' | 'gravity-tractor' | 'solar-sail' | 'ion-beam';
    successProbability: number; // 0-1
    deploymentTime: number; // in hours
    costEstimate: number; // in millions USD
    technicalReadiness: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9; // TRL scale
    description: string;
  };
  targetAsteroid: {
    name: string;
    diameter: number;
    mass: number; // in kg
    velocity: number; // km/s
    timeToImpact: number; // in days
  };
  evacuationPlan?: EvacuationPlan;
  resourceAllocation: ResourceAllocation;
}

export interface EvacuationPlan {
  affectedPopulation: number;
  evacuationZones: HazardZone[];
  estimatedTimeNeeded: number; // in hours
  safeZones: Array<{
    name: string;
    capacity: number;
    coordinates: { lat: number; lng: number };
  }>;
  transportationPlan: {
    method: string;
    capacity: number;
    estimatedTime: number;
  }[];
}

export interface ResourceAllocation {
  personnel: number;
  equipment: string[];
  funding: number; // in millions USD
  timeline: {
    phase: string;
    duration: number; // in days
    milestones: string[];
  }[];
}

// Communication Hub Types
export interface CommunicationSystem {
  spaceAssets: SpaceAsset[];
  groundStations: GroundStation[];
  emergencyServices: EmergencyService[];
  publicBroadcast: BroadcastChannel[];
}

export interface SpaceAsset {
  id: string;
  name: string;
  orbit: 'LEO' | 'MEO' | 'GEO' | 'HEO';
  altitude: number; // in km
  status: 'active' | 'inactive' | 'maintenance';
  capabilities: string[];
  coverage: {
    lat: [number, number];
    lng: [number, number];
  };
  lastContact: Date;
  dataRate: number; // Mbps
}

export interface GroundStation {
  id: string;
  name: string;
  location: {
    lat: number;
    lng: number;
    elevation: number;
  };
  antennaSize: number; // in meters
  frequency: string[];
  status: 'operational' | 'offline' | 'limited';
}

export interface EmergencyService {
  id: string;
  name: string;
  type: 'police' | 'fire' | 'medical' | 'rescue' | 'military';
  location: { lat: number; lng: number };
  contactInfo: {
    phone: string;
    email: string;
    radio: string;
  };
  responseCapability: string[];
}

export interface BroadcastChannel {
  id: string;
  name: string;
  type: 'tv' | 'radio' | 'internet' | 'satellite';
  coverage: string[];
  status: 'active' | 'standby';
}

// Educational Content Types
export interface EducationalContent {
  historicalEvents: HistoricalEvent[];
  interactiveSimulations: Simulation[];
  learningModules: LearningModule[];
}

export interface HistoricalEvent {
  id: string;
  event: string;
  date: Date;
  location: {
    name: string;
    coordinates: { lat: number; lng: number };
  };
  impactEnergy: number; // in megatons TNT
  diameter: number; // in meters
  casualties?: number;
  damage?: string;
  description: string;
  images: string[];
  scientificImportance: string;
}

export interface Simulation {
  id: string;
  title: string;
  description: string;
  type: 'impact' | 'deflection' | 'detection' | 'evacuation';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  parameters: Record<string, any>;
  duration: number; // in minutes
}

export interface LearningModule {
  id: string;
  title: string;
  category: 'detection' | 'tracking' | 'mitigation' | 'history' | 'science';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: number; // in minutes
  content: {
    sections: Array<{
      title: string;
      content: string;
      media?: {
        type: 'image' | 'video' | 'animation';
        url: string;
      };
    }>;
  };
  quiz?: Quiz;
}

export interface Quiz {
  id: string;
  questions: Array<{
    question: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
  }>;
}

// NASA API Integration Types
export interface SystemIntegration {
  endpoints: {
    nasa: {
      neoWs: string;
      fireball: string;
      cneos: string;
      sbdb: string;
    };
    esa: {
      neocc: string;
    };
    custom: {
      alerts: string;
      predictions: string;
      mitigation: string;
    };
  };
  apiKeys: {
    nasa?: string;
    [key: string]: string | undefined;
  };
  rateLimits: {
    endpoint: string;
    requestsPerHour: number;
  }[];
}

// NEO (Near-Earth Object) Data from NASA API
export interface NEOData {
  id: string;
  name: string;
  nasa_jpl_url: string;
  absolute_magnitude_h: number;
  estimated_diameter: {
    kilometers: {
      estimated_diameter_min: number;
      estimated_diameter_max: number;
    };
  };
  is_potentially_hazardous_asteroid: boolean;
  close_approach_data: Array<{
    close_approach_date: string;
    relative_velocity: {
      kilometers_per_second: string;
    };
    miss_distance: {
      kilometers: string;
      astronomical: string;
    };
    orbiting_body: string;
  }>;
  orbital_data?: {
    orbit_class: {
      orbit_class_type: string;
      orbit_class_description: string;
    };
  };
}

// Fireball Data from NASA API
export interface FireballData {
  date: string;
  energy: number; // in joules
  impact_e: number; // estimated energy in kt
  lat: number;
  lon: number;
  alt: number; // altitude in km
  vel: number; // velocity in km/s
}

// Real-time Tracking Data
export interface TrackingData {
  asteroidId: string;
  timestamp: Date;
  position: {
    x: number;
    y: number;
    z: number;
  };
  velocity: {
    x: number;
    y: number;
    z: number;
  };
  distanceFromEarth: number; // in km
  trajectory: Array<{
    time: Date;
    position: { x: number; y: number; z: number };
  }>;
  predictedImpact?: {
    probability: number;
    date: Date;
    location: { lat: number; lng: number };
    impactEnergy: number;
  };
}
