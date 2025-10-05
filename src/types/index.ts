export interface User {
  id: string;
  username: string;
  avatarUrl: string;
  totalPoints: number;
  level: number;
  treesPlanted: number;
  favoriteSpecies: string;
}

export interface Region {
  id: string;
  name: string;
  country: string;
  latitude: number;
  longitude: number;
  deforestationSeverity: number;
  climateType: string;
  soilType: string;
  totalTreesPlanted: number;
  description: string;
}

export interface TreeSpecies {
  id: string;
  commonName: string;
  scientificName: string;
  description: string;
  climateCompatibility: string[];
  growthRate: string;
  co2AbsorptionYearly: number;
  maxHeightMeters: number;
  isNative: boolean;
  bonusPoints: number;
  imageUrl: string;
}

export interface PlantedTree {
  id: string;
  userId: string;
  regionId: string;
  speciesId: string;
  latitude: number;
  longitude: number;
  pointsEarned: number;
  plantedAt: Date;
}

export interface LeaderboardEntry {
  id: string;
  userId: string;
  username: string;
  avatarUrl: string;
  rank: number;
  points: number;
  treesCount: number;
  timeframe: 'daily' | 'weekly' | 'monthly' | 'all_time';
}
