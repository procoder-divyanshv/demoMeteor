import { HazardZone, AlertSystem, CommunicationSystem, SpaceAsset, GroundStation, EmergencyService, BroadcastChannel } from '@/types/meteor-madness';

// Mock Hazard Zones
export const mockHazardZones: HazardZone[] = [
  {
    id: 'hz-001',
    coordinates: { lat: 40.7128, lng: -74.0060 }, // New York
    riskLevel: 'medium',
    radius: 100,
    estimatedImpactTime: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
    impactProbability: 0.15,
    asteroidData: {
      name: '2023 DW',
      diameter: 50,
      velocity: 18.5,
      composition: 'Stony (S-type)',
    },
  },
  {
    id: 'hz-002',
    coordinates: { lat: 35.6762, lng: 139.6503 }, // Tokyo
    riskLevel: 'low',
    radius: 75,
    estimatedImpactTime: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000),
    impactProbability: 0.05,
    asteroidData: {
      name: '2024 BX',
      diameter: 35,
      velocity: 15.2,
      composition: 'Carbonaceous (C-type)',
    },
  },
  {
    id: 'hz-003',
    coordinates: { lat: 51.5074, lng: -0.1278 }, // London
    riskLevel: 'high',
    radius: 150,
    estimatedImpactTime: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
    impactProbability: 0.35,
    asteroidData: {
      name: '2024 KT1',
      diameter: 120,
      velocity: 22.8,
      composition: 'Metallic (M-type)',
    },
  },
  {
    id: 'hz-004',
    coordinates: { lat: -33.8688, lng: 151.2093 }, // Sydney
    riskLevel: 'medium',
    radius: 90,
    estimatedImpactTime: new Date(Date.now() + 120 * 24 * 60 * 60 * 1000),
    impactProbability: 0.18,
    asteroidData: {
      name: 'Apophis-like',
      diameter: 65,
      velocity: 19.3,
      composition: 'Stony (S-type)',
    },
  },
];

// Mock Alerts
export const mockAlerts: AlertSystem[] = [
  {
    id: 'alert-001',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    priority: 'critical',
    recipients: ['+1-555-0100', '+1-555-0101', '+1-555-0102'],
    message: 'HIGH RISK: Asteroid 2024 KT1 shows 35% impact probability. Immediate assessment required.',
    alertType: 'impact',
    affectedZones: [mockHazardZones[2]],
    actionRequired: true,
    smsAlert: {
      sent: true,
      deliveryStatus: 'delivered',
    },
  },
  {
    id: 'alert-002',
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
    priority: 'warning',
    recipients: ['+1-555-0200', '+1-555-0201'],
    message: 'New Near-Earth Object detected: 2024 BX. Currently classified as low-risk but requires monitoring.',
    alertType: 'detection',
    affectedZones: [mockHazardZones[1]],
    actionRequired: false,
    smsAlert: {
      sent: true,
      deliveryStatus: 'delivered',
    },
  },
  {
    id: 'alert-003',
    timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000),
    priority: 'info',
    recipients: ['+1-555-0300'],
    message: 'Asteroid 2023 DW trajectory updated. Impact probability remains stable at 15%.',
    alertType: 'detection',
    affectedZones: [mockHazardZones[0]],
    actionRequired: false,
  },
];

// Mock Space Assets
const mockSpaceAssets: SpaceAsset[] = [
  {
    id: 'sat-001',
    name: 'Sentinel-1 Observatory',
    orbit: 'LEO',
    altitude: 600,
    status: 'active',
    capabilities: ['Optical Tracking', 'Infrared Detection', 'Radar Imaging'],
    coverage: {
      lat: [-60, 60],
      lng: [-180, 180],
    },
    lastContact: new Date(Date.now() - 15 * 60 * 1000),
    dataRate: 150,
  },
  {
    id: 'sat-002',
    name: 'NEO-WATCH Alpha',
    orbit: 'GEO',
    altitude: 35786,
    status: 'active',
    capabilities: ['Wide-Field Survey', 'Spectroscopy', 'Photometry'],
    coverage: {
      lat: [-75, 75],
      lng: [-60, 60],
    },
    lastContact: new Date(Date.now() - 30 * 60 * 1000),
    dataRate: 200,
  },
  {
    id: 'sat-003',
    name: 'Deep Space Sentinel',
    orbit: 'HEO',
    altitude: 120000,
    status: 'active',
    capabilities: ['Deep Space Monitoring', 'Long-range Detection', 'Trajectory Analysis'],
    coverage: {
      lat: [-90, 90],
      lng: [-180, 180],
    },
    lastContact: new Date(Date.now() - 1 * 60 * 60 * 1000),
    dataRate: 50,
  },
  {
    id: 'sat-004',
    name: 'ATLAS Network Relay',
    orbit: 'MEO',
    altitude: 20000,
    status: 'active',
    capabilities: ['Communication Relay', 'Data Processing', 'Alert Distribution'],
    coverage: {
      lat: [-50, 50],
      lng: [-120, 120],
    },
    lastContact: new Date(Date.now() - 5 * 60 * 1000),
    dataRate: 300,
  },
];

// Mock Ground Stations
const mockGroundStations: GroundStation[] = [
  {
    id: 'gs-001',
    name: 'Goldstone Deep Space Communications Complex',
    location: { lat: 35.4267, lng: -116.89, elevation: 1005 },
    antennaSize: 70,
    frequency: ['S-band', 'X-band', 'Ka-band'],
    status: 'operational',
  },
  {
    id: 'gs-002',
    name: 'Canberra Deep Space Communication Complex',
    location: { lat: -35.4015, lng: 148.9819, elevation: 692 },
    antennaSize: 70,
    frequency: ['S-band', 'X-band', 'Ka-band'],
    status: 'operational',
  },
  {
    id: 'gs-003',
    name: 'Madrid Deep Space Communication Complex',
    location: { lat: 40.4319, lng: -4.2481, elevation: 834 },
    antennaSize: 70,
    frequency: ['S-band', 'X-band', 'Ka-band'],
    status: 'operational',
  },
  {
    id: 'gs-004',
    name: 'Arecibo Observatory (Backup)',
    location: { lat: 18.3464, lng: -66.7528, elevation: 497 },
    antennaSize: 305,
    frequency: ['UHF', 'S-band', 'C-band'],
    status: 'limited',
  },
];

// Mock Emergency Services
const mockEmergencyServices: EmergencyService[] = [
  {
    id: 'es-001',
    name: 'FEMA National Response Coordination Center',
    type: 'rescue',
    location: { lat: 38.8977, lng: -77.0365 },
    contactInfo: {
      phone: '+1-800-621-3362',
      email: 'nrcc@fema.gov',
      radio: '164.175 MHz',
    },
    responseCapability: ['Mass Evacuation', 'Disaster Relief', 'Emergency Shelter'],
  },
  {
    id: 'es-002',
    name: 'NASA Planetary Defense Coordination Office',
    type: 'military',
    location: { lat: 38.5303, lng: -76.3773 },
    contactInfo: {
      phone: '+1-301-286-8955',
      email: 'pdco@nasa.gov',
      radio: '148.265 MHz',
    },
    responseCapability: ['Threat Assessment', 'Mitigation Planning', 'International Coordination'],
  },
  {
    id: 'es-003',
    name: 'International Space Station',
    type: 'rescue',
    location: { lat: 0, lng: 0 },
    contactInfo: {
      phone: 'N/A',
      email: 'iss@nasa.gov',
      radio: '145.800 MHz',
    },
    responseCapability: ['Orbital Observation', 'Emergency Response', 'Scientific Analysis'],
  },
];

// Mock Broadcast Channels
const mockBroadcastChannels: BroadcastChannel[] = [
  {
    id: 'bc-001',
    name: 'Emergency Alert System (EAS)',
    type: 'radio',
    coverage: ['United States', 'Canada'],
    status: 'active',
  },
  {
    id: 'bc-002',
    name: 'Global Alert Network',
    type: 'satellite',
    coverage: ['Global'],
    status: 'active',
  },
  {
    id: 'bc-003',
    name: 'NASA TV',
    type: 'tv',
    coverage: ['Global'],
    status: 'active',
  },
  {
    id: 'bc-004',
    name: 'Planetary Defense Alert Portal',
    type: 'internet',
    coverage: ['Global'],
    status: 'active',
  },
];

// Mock Communication System
export const mockCommunicationSystem: CommunicationSystem = {
  spaceAssets: mockSpaceAssets,
  groundStations: mockGroundStations,
  emergencyServices: mockEmergencyServices,
  publicBroadcast: mockBroadcastChannels,
};
