import { HistoricalEvent } from '@/types/meteor-madness';

export const historicalEventsData: HistoricalEvent[] = [
  {
    id: 'tunguska-1908',
    event: 'Tunguska Event',
    date: new Date('1908-06-30'),
    location: {
      name: 'Tunguska, Siberia, Russia',
      coordinates: { lat: 60.886, lng: 101.894 },
    },
    impactEnergy: 15, // megatons TNT
    diameter: 60, // estimated
    casualties: 0,
    damage: '2,000 km² of forest flattened, 80 million trees destroyed',
    description: 'The Tunguska event was a massive explosion that occurred near the Podkamennaya Tunguska River in Yeniseysk Governorate (now Krasnoyarsk Krai), Russia. The explosion is generally attributed to the air burst of a stony meteoroid about 50–60 metres (160–200 feet) in size. The explosion over the sparsely populated Eastern Siberian Taiga flattened an estimated 80 million trees over an area of 2,150 km² (830 sq mi).',
    images: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Tunguska_event_fallen_trees.jpg/800px-Tunguska_event_fallen_trees.jpg',
    ],
    scientificImportance: 'Largest impact event in recorded history; demonstrated the potential devastation from relatively small asteroids.',
  },
  {
    id: 'chelyabinsk-2013',
    event: 'Chelyabinsk Meteor',
    date: new Date('2013-02-15'),
    location: {
      name: 'Chelyabinsk Oblast, Russia',
      coordinates: { lat: 55.15, lng: 61.41 },
    },
    impactEnergy: 0.5, // megatons TNT
    diameter: 20,
    casualties: 1500, // injured
    damage: 'Over 7,200 buildings damaged, $33 million in damages',
    description: 'The Chelyabinsk meteor was a superbolide caused by a near-Earth asteroid that entered Earth\'s atmosphere over Russia on 15 February 2013 at about 09:20 YEKT (03:20 UTC). The meteor created a bright flash and exploded in an air burst over Chelyabinsk Oblast. The explosion generated a powerful shock wave that damaged buildings and injured about 1,500 people.',
    images: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Chelyabinsk_meteor_trace_15-02-2013.jpg/800px-Chelyabinsk_meteor_trace_15-02-2013.jpg',
    ],
    scientificImportance: 'Largest object to enter Earth\'s atmosphere since Tunguska; first major meteor event captured extensively on video.',
  },
  {
    id: 'chicxulub-66mya',
    event: 'Chicxulub Impact (K-Pg Extinction)',
    date: new Date('66000000-01-01'), // 66 million years ago
    location: {
      name: 'Yucatán Peninsula, Mexico',
      coordinates: { lat: 21.3, lng: -89.5 },
    },
    impactEnergy: 100000000, // 100 million megatons TNT
    diameter: 10000, // 10 km
    casualties: 0, // dinosaurs...
    damage: 'Global mass extinction event, 75% of all species went extinct',
    description: 'The Chicxulub crater is an impact crater buried underneath the Yucatán Peninsula in Mexico. The collision released an estimated 100 million megatons of TNT, more than a billion times the energy of the atomic bombs dropped on Hiroshima and Nagasaki. The impact triggered the Cretaceous–Paleogene extinction event, which wiped out the non-avian dinosaurs.',
    images: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Chicxulub_impact_-_artist_impression.jpg/800px-Chicxulub_impact_-_artist_impression.jpg',
    ],
    scientificImportance: 'Most significant impact event in Earth\'s recent history; caused the extinction of the dinosaurs and fundamentally reshaped life on Earth.',
  },
  {
    id: 'meteor-crater-50000ya',
    event: 'Barringer Meteor Crater',
    date: new Date('50000-01-01'), // ~50,000 years ago
    location: {
      name: 'Arizona, USA',
      coordinates: { lat: 35.027, lng: -111.022 },
    },
    impactEnergy: 10, // megatons TNT
    diameter: 50,
    casualties: 0,
    damage: 'Created a 1.2 km diameter crater',
    description: 'Meteor Crater, also known as Barringer Crater, is a meteorite impact crater about 37 miles (60 km) east of Flagstaff and 18 miles (29 km) west of Winslow in the desert of northern Arizona, United States. The crater is about 1 mile (1.6 km) in diameter, 560 feet (170 m) deep, and is surrounded by a rim that rises 148 feet (45 m) above the surrounding plains.',
    images: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Meteorcrater.jpg/800px-Meteorcrater.jpg',
    ],
    scientificImportance: 'Best-preserved impact crater on Earth; first proven impact crater; used for astronaut training.',
  },
  {
    id: 'hoba-meteorite',
    event: 'Hoba Meteorite',
    date: new Date('80000-01-01'), // ~80,000 years ago
    location: {
      name: 'Grootfontein, Namibia',
      coordinates: { lat: -19.583, lng: 17.917 },
    },
    impactEnergy: 0.001,
    diameter: 2.7, // largest known intact meteorite
    casualties: 0,
    damage: 'None - meteorite remained intact on surface',
    description: 'The Hoba meteorite is the largest known intact meteorite (as a single piece) ever found on Earth. It is estimated to have fallen to Earth about 80,000 years ago. The meteorite is unusual in that it is flat on both major surfaces, probably due to its atmospheric passage before impact. It weighs about 60 tons.',
    images: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Hoba_Meteorite.jpg/800px-Hoba_Meteorite.jpg',
    ],
    scientificImportance: 'Largest known intact meteorite; provides insights into iron meteorite composition.',
  },
  {
    id: 'sikhote-alin-1947',
    event: 'Sikhote-Alin Meteorite',
    date: new Date('1947-02-12'),
    location: {
      name: 'Sikhote-Alin Mountains, Russia',
      coordinates: { lat: 46.1, lng: 134.65 },
    },
    impactEnergy: 0.02,
    diameter: 9,
    casualties: 0,
    damage: 'Multiple craters up to 26m wide, forest damage',
    description: 'The Sikhote-Alin meteorite is a massive iron meteorite that fell on the Sikhote-Alin Mountains in southeastern Russia in 1947. Witnesses reported seeing a fireball brighter than the Sun. The meteorite broke up in the atmosphere, showering the area with fragments. It was one of the largest witnessed meteorite falls in recorded history.',
    images: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Sikhote-Alin_commemorative_stamp_1957.jpg/400px-Sikhote-Alin_commemorative_stamp_1957.jpg',
    ],
    scientificImportance: 'Largest observed meteorite fall; well-documented eyewitness accounts and photographs.',
  },
  {
    id: 'peekskill-1992',
    event: 'Peekskill Meteorite',
    date: new Date('1992-10-09'),
    location: {
      name: 'Peekskill, New York, USA',
      coordinates: { lat: 41.29, lng: -73.92 },
    },
    impactEnergy: 0.000001,
    diameter: 0.13, // 13 cm
    casualties: 0,
    damage: 'Destroyed a Chevrolet Malibu car',
    description: 'The Peekskill meteorite is an H6 meson-siderite meteorite that struck a Chevrolet Malibu automobile in Peekskill, New York on October 9, 1992. The meteorite was filmed by at least 16 independent videographers as it entered the atmosphere. The car owner, Michelle Knapp, was inside her home when she heard a loud crash.',
    images: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Peekskill_meteorite_car.jpg/800px-Peekskill_meteorite_car.jpg',
    ],
    scientificImportance: 'One of the best-documented meteorite falls; trajectory extensively recorded on video.',
  },
  {
    id: 'carancas-2007',
    event: 'Carancas Impact',
    date: new Date('2007-09-15'),
    location: {
      name: 'Carancas, Peru',
      coordinates: { lat: -16.664, lng: -69.043 },
    },
    impactEnergy: 0.0001,
    diameter: 3,
    casualties: 0,
    damage: '13.5m crater, local livestock killed',
    description: 'The Carancas impact event occurred near the village of Carancas in Peru when a chondritic meteorite crashed near the village, leaving a crater. The impact created a crater about 13.5 meters (44 feet) wide and 4.5 meters (15 feet) deep. Local residents reported feeling a tremor and hearing a loud explosion. Several people became ill from a strange gas that emanated from the crater.',
    images: [],
    scientificImportance: 'Rare example of a stony meteorite creating a visible crater; unusual health effects investigated.',
  },
];

export const impactStatistics = {
  totalRecordedEvents: 1000,
  potentiallyHazardousAsteroids: 2300,
  knownNearEarthAsteroids: 32000,
  averageImpactsPerYear: {
    small: 1000,
    medium: 10,
    large: 0.01,
  },
  largestCraters: [
    { name: 'Vredefort', location: 'South Africa', diameter: 300, age: 2023 },
    { name: 'Sudbury', location: 'Canada', diameter: 260, age: 1850 },
    { name: 'Chicxulub', location: 'Mexico', diameter: 180, age: 66 },
    { name: 'Popigai', location: 'Russia', diameter: 100, age: 35.7 },
    { name: 'Manicouagan', location: 'Canada', diameter: 100, age: 214 },
  ],
};
