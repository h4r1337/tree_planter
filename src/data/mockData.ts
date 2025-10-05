import { Region, TreeSpecies, LeaderboardEntry, User } from '../types';

export const mockRegions: Region[] = [
  {
    id: '1',
    name: 'Amazon Rainforest',
    country: 'Brazil',
    latitude: -3.4653,
    longitude: -62.2159,
    deforestationSeverity: 9,
    climateType: 'Tropical',
    soilType: 'Clay-rich oxisols',
    totalTreesPlanted: 15420,
    description: 'Critical biodiversity hotspot facing severe deforestation from agriculture and logging.'
  },
  {
    id: '2',
    name: 'Congo Basin',
    country: 'Democratic Republic of Congo',
    latitude: -0.2288,
    longitude: 23.4163,
    deforestationSeverity: 8,
    climateType: 'Tropical',
    soilType: 'Weathered laterite',
    totalTreesPlanted: 12800,
    description: 'Second largest rainforest in the world, vital for carbon sequestration.'
  },
  {
    id: '3',
    name: 'Borneo Forests',
    country: 'Indonesia',
    latitude: 0.9619,
    longitude: 114.5548,
    deforestationSeverity: 10,
    climateType: 'Tropical',
    soilType: 'Peat and alluvial',
    totalTreesPlanted: 8900,
    description: 'Home to endangered orangutans, critically threatened by palm oil plantations.'
  },
  {
    id: '4',
    name: 'Sahel Region',
    country: 'Mali',
    latitude: 14.7167,
    longitude: -4.2833,
    deforestationSeverity: 7,
    climateType: 'Arid',
    soilType: 'Sandy with low nutrients',
    totalTreesPlanted: 20100,
    description: 'Desertification buffer zone requiring drought-resistant species.'
  },
  {
    id: '5',
    name: 'Atlantic Forest',
    country: 'Brazil',
    latitude: -23.5505,
    longitude: -46.6333,
    deforestationSeverity: 6,
    climateType: 'Subtropical',
    soilType: 'Rich volcanic',
    totalTreesPlanted: 18750,
    description: 'Highly diverse ecosystem with over 90% habitat loss.'
  },
  {
    id: '6',
    name: 'Madagascar Rainforests',
    country: 'Madagascar',
    latitude: -18.7669,
    longitude: 46.8691,
    deforestationSeverity: 9,
    climateType: 'Tropical',
    soilType: 'Red laterite',
    totalTreesPlanted: 7200,
    description: 'Unique biodiversity with 90% endemic species under threat.'
  }
];

export const mockTreeSpecies: TreeSpecies[] = [
  {
    id: '1',
    commonName: 'Brazil Nut Tree',
    scientificName: 'Bertholletia excelsa',
    description: 'Iconic Amazon tree producing nutritious nuts, supporting local wildlife and communities.',
    climateCompatibility: ['Tropical'],
    growthRate: 'Slow',
    co2AbsorptionYearly: 250,
    maxHeightMeters: 50,
    isNative: true,
    bonusPoints: 150,
    imageUrl: 'https://images.pexels.com/photos/129494/pexels-photo-129494.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: '2',
    commonName: 'Mahogany',
    scientificName: 'Swietenia macrophylla',
    description: 'Valuable hardwood tree crucial for forest regeneration and carbon storage.',
    climateCompatibility: ['Tropical', 'Subtropical'],
    growthRate: 'Medium',
    co2AbsorptionYearly: 180,
    maxHeightMeters: 45,
    isNative: true,
    bonusPoints: 120,
    imageUrl: 'https://images.pexels.com/photos/1179229/pexels-photo-1179229.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: '3',
    commonName: 'Acacia',
    scientificName: 'Acacia senegal',
    description: 'Drought-resistant tree perfect for combating desertification in the Sahel.',
    climateCompatibility: ['Arid', 'Semi-arid'],
    growthRate: 'Fast',
    co2AbsorptionYearly: 90,
    maxHeightMeters: 15,
    isNative: true,
    bonusPoints: 100,
    imageUrl: 'https://images.pexels.com/photos/1179225/pexels-photo-1179225.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: '4',
    commonName: 'Dipterocarp',
    scientificName: 'Dipterocarpus alatus',
    description: 'Towering rainforest giant native to Borneo, critical for ecosystem restoration.',
    climateCompatibility: ['Tropical'],
    growthRate: 'Medium',
    co2AbsorptionYearly: 220,
    maxHeightMeters: 60,
    isNative: true,
    bonusPoints: 140,
    imageUrl: 'https://images.pexels.com/photos/3555638/pexels-photo-3555638.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: '5',
    commonName: 'Baobab',
    scientificName: 'Adansonia digitata',
    description: 'Iconic African tree storing water and supporting wildlife during dry seasons.',
    climateCompatibility: ['Arid', 'Tropical'],
    growthRate: 'Slow',
    co2AbsorptionYearly: 150,
    maxHeightMeters: 25,
    isNative: true,
    bonusPoints: 130,
    imageUrl: 'https://images.pexels.com/photos/631522/pexels-photo-631522.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: '6',
    commonName: 'Rosewood',
    scientificName: 'Dalbergia nigra',
    description: 'Endangered Atlantic Forest tree with beautiful timber, needs urgent restoration.',
    climateCompatibility: ['Subtropical', 'Tropical'],
    growthRate: 'Slow',
    co2AbsorptionYearly: 160,
    maxHeightMeters: 35,
    isNative: true,
    bonusPoints: 180,
    imageUrl: 'https://images.pexels.com/photos/1679619/pexels-photo-1679619.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: '7',
    commonName: 'Ebony',
    scientificName: 'Diospyros ebenum',
    description: 'Dense hardwood tree endemic to Madagascar, facing extinction in the wild.',
    climateCompatibility: ['Tropical'],
    growthRate: 'Slow',
    co2AbsorptionYearly: 140,
    maxHeightMeters: 30,
    isNative: true,
    bonusPoints: 200,
    imageUrl: 'https://images.pexels.com/photos/1179218/pexels-photo-1179218.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: '8',
    commonName: 'Kapok Tree',
    scientificName: 'Ceiba pentandra',
    description: 'Fast-growing emergent tree providing habitat and fiber across tropical forests.',
    climateCompatibility: ['Tropical'],
    growthRate: 'Fast',
    co2AbsorptionYearly: 200,
    maxHeightMeters: 70,
    isNative: true,
    bonusPoints: 110,
    imageUrl: 'https://images.pexels.com/photos/906055/pexels-photo-906055.jpeg?auto=compress&cs=tinysrgb&w=800'
  }
];

export const mockLeaderboard: LeaderboardEntry[] = [
  {
    id: '1',
    userId: '1',
    username: 'EcoWarrior',
    avatarUrl: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200',
    rank: 1,
    points: 28400,
    treesCount: 142,
    timeframe: 'all_time'
  },
  {
    id: '2',
    userId: '2',
    username: 'ForestGuardian',
    avatarUrl: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
    rank: 2,
    points: 25800,
    treesCount: 128,
    timeframe: 'all_time'
  },
  {
    id: '3',
    userId: '3',
    username: 'GreenThumb',
    avatarUrl: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=200',
    rank: 3,
    points: 22100,
    treesCount: 115,
    timeframe: 'all_time'
  },
  {
    id: '4',
    userId: '4',
    username: 'TreeHugger2024',
    avatarUrl: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200',
    rank: 4,
    points: 19500,
    treesCount: 98,
    timeframe: 'all_time'
  },
  {
    id: '5',
    userId: '5',
    username: 'NatureLover',
    avatarUrl: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=200',
    rank: 5,
    points: 17200,
    treesCount: 89,
    timeframe: 'all_time'
  },
  {
    id: '6',
    userId: '6',
    username: 'PlantPro',
    avatarUrl: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=200',
    rank: 6,
    points: 15800,
    treesCount: 82,
    timeframe: 'all_time'
  },
  {
    id: '7',
    userId: '7',
    username: 'EarthChampion',
    avatarUrl: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=200',
    rank: 7,
    points: 13400,
    treesCount: 71,
    timeframe: 'all_time'
  },
  {
    id: '8',
    userId: '8',
    username: 'ReforestNow',
    avatarUrl: 'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=200',
    rank: 8,
    points: 11900,
    treesCount: 64,
    timeframe: 'all_time'
  }
];

export const mockCurrentUser: User = {
  id: 'current-user',
  username: 'You',
  avatarUrl: 'https://images.pexels.com/photos/1674752/pexels-photo-1674752.jpeg?auto=compress&cs=tinysrgb&w=200',
  totalPoints: 3450,
  level: 12,
  treesPlanted: 23,
  favoriteSpecies: 'Mahogany'
};

export const getRecommendedSpecies = (region: Region): TreeSpecies[] => {
  return mockTreeSpecies.filter(species =>
    species.climateCompatibility.includes(region.climateType)
  );
};

export const calculatePoints = (species: TreeSpecies, region: Region): number => {
  const basePoints = 100;
  const severityBonus = region.deforestationSeverity * 10;
  const speciesBonus = species.bonusPoints;
  return basePoints + severityBonus + speciesBonus;
};
