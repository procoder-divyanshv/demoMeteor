import { MitigationStrategy } from '@/types/meteor-madness';

export const mitigationStrategies: MitigationStrategy[] = [
  {
    id: 'kinetic-impactor',
    name: 'Kinetic Impactor',
    preventionMethods: {
      type: 'kinetic',
      successProbability: 0.85,
      deploymentTime: 8760, // ~1 year in hours
      costEstimate: 330, // millions USD
      technicalReadiness: 8, // DART mission proven
      description: 'A kinetic impactor uses a spacecraft to collide with the asteroid at high velocity, changing its momentum and deflecting its trajectory. NASA\'s DART mission successfully demonstrated this technique in 2022 by impacting the asteroid Dimorphos.'
    },
    targetAsteroid: {
      name: 'Example NEO-1',
      diameter: 140, // meters
      mass: 3.5e9, // kg
      velocity: 20, // km/s
      timeToImpact: 3650, // ~10 years
    },
    evacuationPlan: {
      affectedPopulation: 0,
      evacuationZones: [],
      estimatedTimeNeeded: 0,
      safeZones: [],
      transportationPlan: [],
    },
    resourceAllocation: {
      personnel: 500,
      equipment: ['Launch Vehicle', 'Impactor Spacecraft', 'Tracking Systems'],
      funding: 330,
      timeline: [
        {
          phase: 'Design & Development',
          duration: 365,
          milestones: ['Spacecraft Design', 'Mission Planning', 'Component Testing'],
        },
        {
          phase: 'Construction',
          duration: 365,
          milestones: ['Spacecraft Assembly', 'System Integration', 'Pre-launch Testing'],
        },
        {
          phase: 'Launch & Transit',
          duration: 180,
          milestones: ['Launch', 'Course Corrections', 'Approach Navigation'],
        },
        {
          phase: 'Impact',
          duration: 1,
          milestones: ['Final Approach', 'Impact', 'Result Assessment'],
        },
      ],
    },
  },
  {
    id: 'nuclear-deflection',
    name: 'Nuclear Deflection',
    preventionMethods: {
      type: 'nuclear',
      successProbability: 0.90,
      deploymentTime: 4380, // ~6 months
      costEstimate: 1000,
      technicalReadiness: 6,
      description: 'A nuclear device detonated near or on the asteroid surface can vaporize material and create thrust to change the asteroid\'s trajectory. This method is considered for large asteroids or when time is limited. The explosion would need to be precisely timed and positioned.'
    },
    targetAsteroid: {
      name: 'Large Threat Asteroid',
      diameter: 500,
      mass: 1.5e11, // kg
      velocity: 25,
      timeToImpact: 365, // 1 year
    },
    evacuationPlan: {
      affectedPopulation: 10000000,
      evacuationZones: [],
      estimatedTimeNeeded: 720,
      safeZones: [
        {
          name: 'Safe Zone Alpha',
          capacity: 5000000,
          coordinates: { lat: 45.0, lng: -93.0 },
        },
      ],
      transportationPlan: [
        { method: 'Buses', capacity: 50000, estimatedTime: 48 },
        { method: 'Trains', capacity: 100000, estimatedTime: 24 },
      ],
    },
    resourceAllocation: {
      personnel: 1000,
      equipment: ['Nuclear Device', 'Launch Vehicle', 'Delivery System', 'Monitoring Satellites'],
      funding: 1000,
      timeline: [
        {
          phase: 'Emergency Planning',
          duration: 30,
          milestones: ['Threat Assessment', 'Mission Design', 'International Coordination'],
        },
        {
          phase: 'Deployment',
          duration: 60,
          milestones: ['Device Preparation', 'Launch', 'Transit'],
        },
        {
          phase: 'Execution',
          duration: 1,
          milestones: ['Final Positioning', 'Detonation', 'Trajectory Monitoring'],
        },
      ],
    },
  },
  {
    id: 'gravity-tractor',
    name: 'Gravity Tractor',
    preventionMethods: {
      type: 'gravity-tractor',
      successProbability: 0.75,
      deploymentTime: 17520, // ~2 years
      costEstimate: 500,
      technicalReadiness: 5,
      description: 'A gravity tractor uses the gravitational attraction between a spacecraft and an asteroid to slowly alter the asteroid\'s trajectory over time. The spacecraft flies alongside the asteroid for an extended period, using its mass to pull the asteroid off course.'
    },
    targetAsteroid: {
      name: 'Medium NEO',
      diameter: 200,
      mass: 8e9,
      velocity: 18,
      timeToImpact: 7300, // ~20 years
    },
    evacuationPlan: {
      affectedPopulation: 0,
      evacuationZones: [],
      estimatedTimeNeeded: 0,
      safeZones: [],
      transportationPlan: [],
    },
    resourceAllocation: {
      personnel: 300,
      equipment: ['Tractor Spacecraft', 'Ion Propulsion System', 'Power Source', 'Tracking Systems'],
      funding: 500,
      timeline: [
        {
          phase: 'Development',
          duration: 365,
          milestones: ['Spacecraft Design', 'Propulsion Testing', 'Mission Planning'],
        },
        {
          phase: 'Deployment',
          duration: 180,
          milestones: ['Launch', 'Rendezvous', 'Position Establishment'],
        },
        {
          phase: 'Towing Operation',
          duration: 730,
          milestones: ['Continuous Thrust', 'Trajectory Monitoring', 'Course Adjustments'],
        },
      ],
    },
  },
  {
    id: 'solar-sail',
    name: 'Solar Sail Deflection',
    preventionMethods: {
      type: 'solar-sail',
      successProbability: 0.60,
      deploymentTime: 26280, // ~3 years
      costEstimate: 400,
      technicalReadiness: 4,
      description: 'A large solar sail attached to the asteroid uses solar radiation pressure to gradually change the asteroid\'s orbit over time. This method requires years of advance warning but is non-invasive and doesn\'t require nuclear materials.'
    },
    targetAsteroid: {
      name: 'Small NEO',
      diameter: 100,
      mass: 1.3e9,
      velocity: 15,
      timeToImpact: 10950, // ~30 years
    },
    evacuationPlan: {
      affectedPopulation: 0,
      evacuationZones: [],
      estimatedTimeNeeded: 0,
      safeZones: [],
      transportationPlan: [],
    },
    resourceAllocation: {
      personnel: 250,
      equipment: ['Deployment Spacecraft', 'Solar Sail', 'Attachment System', 'Monitoring Instruments'],
      funding: 400,
      timeline: [
        {
          phase: 'Design & Testing',
          duration: 545,
          milestones: ['Sail Design', 'Material Testing', 'Deployment Mechanism'],
        },
        {
          phase: 'Deployment',
          duration: 365,
          milestones: ['Launch', 'Asteroid Landing', 'Sail Unfurling'],
        },
        {
          phase: 'Active Deflection',
          duration: 1095,
          milestones: ['Solar Pressure Accumulation', 'Trajectory Adjustments', 'Final Verification'],
        },
      ],
    },
  },
  {
    id: 'ion-beam',
    name: 'Ion Beam Shepherd',
    preventionMethods: {
      type: 'ion-beam',
      successProbability: 0.70,
      deploymentTime: 13140, // ~1.5 years
      costEstimate: 600,
      technicalReadiness: 5,
      description: 'An ion beam shepherd spacecraft uses a focused beam of ions to ablate material from the asteroid\'s surface, creating thrust that gradually changes its trajectory. This method provides more control than a gravity tractor and doesn\'t require physical contact.'
    },
    targetAsteroid: {
      name: 'Fast Rotator NEO',
      diameter: 150,
      mass: 4.5e9,
      velocity: 22,
      timeToImpact: 5475, // ~15 years
    },
    evacuationPlan: {
      affectedPopulation: 0,
      evacuationZones: [],
      estimatedTimeNeeded: 0,
      safeZones: [],
      transportationPlan: [],
    },
    resourceAllocation: {
      personnel: 400,
      equipment: ['Ion Beam Spacecraft', 'High-Power Ion Thruster', 'Targeting System', 'Power Generation'],
      funding: 600,
      timeline: [
        {
          phase: 'Development',
          duration: 455,
          milestones: ['Ion Beam System Design', 'Power System Integration', 'Targeting Algorithm'],
        },
        {
          phase: 'Launch & Transit',
          duration: 180,
          milestones: ['Launch', 'Cruise Phase', 'Asteroid Approach'],
        },
        {
          phase: 'Active Deflection',
          duration: 545,
          milestones: ['Position Establishment', 'Beam Operation', 'Trajectory Verification'],
        },
      ],
    },
  },
];

export const mitigationGuidelines = {
  leadTimeRequired: {
    kinetic: { min: 5, optimal: 10, unit: 'years' },
    nuclear: { min: 0.5, optimal: 2, unit: 'years' },
    'gravity-tractor': { min: 15, optimal: 25, unit: 'years' },
    'solar-sail': { min: 20, optimal: 40, unit: 'years' },
    'ion-beam': { min: 10, optimal: 20, unit: 'years' },
  },
  asteroidSizeRecommendations: {
    small: { maxDiameter: 100, recommendedMethods: ['kinetic', 'solar-sail'] },
    medium: { maxDiameter: 300, recommendedMethods: ['kinetic', 'gravity-tractor', 'ion-beam'] },
    large: { maxDiameter: 1000, recommendedMethods: ['nuclear', 'ion-beam'] },
    veryLarge: { maxDiameter: Infinity, recommendedMethods: ['nuclear'] },
  },
};
