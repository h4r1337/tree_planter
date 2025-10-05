import { useState } from 'react';
import Header from './components/Header';
import Map from './components/Map';
import SatelliteMap from './components/SatelliteMap';
import Leaderboard from './components/Leaderboard';
import Profile from './components/Profile';
import PlantingInterface from './components/PlantingInterface';
import PlantingSuccess from './components/PlantingSuccess';
import { Region, TreeSpecies } from './types';
import { mockCurrentUser, getRecommendedSpecies, calculatePoints } from './data/mockData';

type TabType = 'map' | 'satellite' | 'leaderboard' | 'profile';

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('map');
  const [selectedRegion, setSelectedRegion] = useState<Region | null>(null);
  const [showPlantingInterface, setShowPlantingInterface] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [lastPlantedSpecies, setLastPlantedSpecies] = useState<TreeSpecies | null>(null);
  const [lastPointsEarned, setLastPointsEarned] = useState(0);
  const [totalPoints, setTotalPoints] = useState(mockCurrentUser.totalPoints);
  const [treesPlanted, setTreesPlanted] = useState(mockCurrentUser.treesPlanted);

  const handleRegionSelect = (region: Region) => {
    setSelectedRegion(region);
    setShowPlantingInterface(true);
  };

  const handleClosePlanting = () => {
    setShowPlantingInterface(false);
    setSelectedRegion(null);
  };

  const handlePlantTree = (species: TreeSpecies, points: number) => {
    setLastPlantedSpecies(species);
    setLastPointsEarned(points);
    setTotalPoints(prev => prev + points);
    setTreesPlanted(prev => prev + 1);
    setShowPlantingInterface(false);
    setShowSuccess(true);
  };

  const handleCloseSuccess = () => {
    setShowSuccess(false);
    setLastPlantedSpecies(null);
    setSelectedRegion(null);
  };

  const handleSatellitePlant = (region: Region, latitude: number, longitude: number) => {
    const recommendedSpecies = getRecommendedSpecies(region);
    if (recommendedSpecies.length > 0) {
      const species = recommendedSpecies[0];
      const points = calculatePoints(species, region);

      setLastPlantedSpecies(species);
      setLastPointsEarned(points);
      setTotalPoints(prev => prev + points);
      setTreesPlanted(prev => prev + 1);
      setShowSuccess(true);
    }
  };

  return (
    <div className="h-screen flex flex-col bg-slate-50">
      <Header
        activeTab={activeTab}
        onTabChange={setActiveTab}
        totalPoints={totalPoints}
        treesPlanted={treesPlanted}
      />

      <main className="flex-1 overflow-hidden">
        {activeTab === 'map' && (
          <Map
            onRegionSelect={handleRegionSelect}
            selectedRegion={selectedRegion}
          />
        )}
        {activeTab === 'satellite' && (
          <SatelliteMap onPlantTree={handleSatellitePlant} />
        )}
        {activeTab === 'leaderboard' && <Leaderboard />}
        {activeTab === 'profile' && (
          <Profile
            treesPlanted={treesPlanted}
            totalPoints={totalPoints}
          />
        )}
      </main>

      {showPlantingInterface && selectedRegion && (
        <PlantingInterface
          region={selectedRegion}
          onClose={handleClosePlanting}
          onPlantTree={handlePlantTree}
        />
      )}

      {showSuccess && lastPlantedSpecies && (
        <PlantingSuccess
          species={lastPlantedSpecies}
          pointsEarned={lastPointsEarned}
          onClose={handleCloseSuccess}
        />
      )}
    </div>
  );
}

export default App;
