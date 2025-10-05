import { useState } from 'react';
import { X, Sparkles, TrendingUp, Leaf, Award } from 'lucide-react';
import { Region, TreeSpecies } from '../types';
import { getRecommendedSpecies, calculatePoints, mockCurrentUser } from '../data/mockData';

interface PlantingInterfaceProps {
  region: Region;
  onClose: () => void;
  onPlantTree: (species: TreeSpecies, points: number) => void;
}

export default function PlantingInterface({ region, onClose, onPlantTree }: PlantingInterfaceProps) {
  const [selectedSpecies, setSelectedSpecies] = useState<TreeSpecies | null>(null);
  const [isPlanting, setIsPlanting] = useState(false);
  const recommendedSpecies = getRecommendedSpecies(region);

  const handlePlant = () => {
    if (!selectedSpecies) return;

    setIsPlanting(true);
    const points = calculatePoints(selectedSpecies, region);

    setTimeout(() => {
      onPlantTree(selectedSpecies, points);
      setIsPlanting(false);
      setSelectedSpecies(null);
    }, 1500);
  };

  const getGrowthIcon = (rate: string) => {
    if (rate === 'Fast') return '🚀';
    if (rate === 'Medium') return '📈';
    return '🐌';
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden">
        <div className="relative bg-gradient-to-r from-green-600 to-emerald-600 p-6">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-white" />
          </button>

          <div className="flex items-start gap-4">
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-white mb-2">Plant a Tree in {region.name}</h2>
              <p className="text-green-50 text-lg">{region.country}</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl px-6 py-4">
              <div className="text-green-50 text-sm font-medium mb-1">Deforestation Level</div>
              <div className="text-white text-2xl font-bold">{region.deforestationSeverity}/10</div>
            </div>
          </div>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-180px)]">
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-green-600" />
              <h3 className="text-xl font-bold text-slate-900">Recommended Species for This Region</h3>
            </div>
            <p className="text-slate-600">
              Based on {region.climateType} climate and {region.soilType} soil conditions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {recommendedSpecies.map((species) => {
              const points = calculatePoints(species, region);
              const isSelected = selectedSpecies?.id === species.id;

              return (
                <div
                  key={species.id}
                  onClick={() => setSelectedSpecies(species)}
                  className={`relative border-2 rounded-2xl p-5 cursor-pointer transition-all duration-300 hover:shadow-xl ${
                    isSelected
                      ? 'border-green-500 bg-green-50 shadow-lg'
                      : 'border-slate-200 hover:border-green-300'
                  }`}
                >
                  {species.isNative && (
                    <div className="absolute top-3 right-3 bg-yellow-400 text-yellow-900 px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                      <Award className="w-3 h-3" />
                      Native
                    </div>
                  )}

                  <div className="flex gap-4">
                    <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 bg-slate-100">
                      <img
                        src={species.imageUrl}
                        alt={species.commonName}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1">
                      <h4 className="font-bold text-slate-900 text-lg mb-1">{species.commonName}</h4>
                      <p className="text-slate-500 text-sm italic mb-2">{species.scientificName}</p>

                      <div className="flex flex-wrap gap-2 mb-3">
                        <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-lg text-xs font-medium">
                          {getGrowthIcon(species.growthRate)} {species.growthRate} Growth
                        </span>
                        <span className="bg-green-100 text-green-700 px-2 py-1 rounded-lg text-xs font-medium flex items-center gap-1">
                          <Leaf className="w-3 h-3" />
                          {species.co2AbsorptionYearly}kg CO₂/year
                        </span>
                      </div>

                      <p className="text-slate-600 text-sm line-clamp-2">{species.description}</p>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-slate-200 flex items-center justify-between">
                    <div className="text-slate-600 text-sm">You'll earn</div>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-green-600" />
                      <span className="text-2xl font-bold text-green-600">+{points}</span>
                      <span className="text-slate-500">points</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {recommendedSpecies.length === 0 && (
            <div className="text-center py-12 bg-slate-50 rounded-2xl">
              <Leaf className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-500 text-lg">No suitable species available for this region's climate.</p>
            </div>
          )}
        </div>

        <div className="p-6 bg-slate-50 border-t border-slate-200">
          <div className="flex items-center justify-between">
            <div>
              {selectedSpecies && (
                <div className="text-sm text-slate-600">
                  Selected: <span className="font-bold text-slate-900">{selectedSpecies.commonName}</span>
                </div>
              )}
            </div>
            <button
              onClick={handlePlant}
              disabled={!selectedSpecies || isPlanting}
              className={`px-8 py-3 rounded-xl font-bold text-lg transition-all duration-300 ${
                selectedSpecies && !isPlanting
                  ? 'bg-green-600 hover:bg-green-700 text-white shadow-lg hover:shadow-xl transform hover:scale-105'
                  : 'bg-slate-300 text-slate-500 cursor-not-allowed'
              }`}
            >
              {isPlanting ? (
                <span className="flex items-center gap-2">
                  <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin" />
                  Planting...
                </span>
              ) : (
                'Plant This Tree'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
