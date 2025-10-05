import { CheckCircle, Sparkles, TrendingUp, X } from 'lucide-react';
import { TreeSpecies } from '../types';

interface PlantingSuccessProps {
  species: TreeSpecies;
  pointsEarned: number;
  onClose: () => void;
}

export default function PlantingSuccess({ species, pointsEarned, onClose }: PlantingSuccessProps) {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden animate-scaleIn">
        <div className="relative bg-gradient-to-br from-green-500 to-emerald-600 p-8 text-center">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>

          <div className="mb-6 animate-bounce">
            <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full mx-auto flex items-center justify-center">
              <CheckCircle className="w-16 h-16 text-white" />
            </div>
          </div>

          <h2 className="text-3xl font-bold text-white mb-2">Tree Planted!</h2>
          <p className="text-green-50 text-lg">You're making a difference</p>
        </div>

        <div className="p-8">
          <div className="bg-slate-50 rounded-2xl p-6 mb-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                <img
                  src={species.imageUrl}
                  alt={species.commonName}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-slate-900 text-xl">{species.commonName}</h3>
                <p className="text-slate-500 italic text-sm">{species.scientificName}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white rounded-lg p-3">
                <div className="text-slate-500 text-xs mb-1">Growth Rate</div>
                <div className="text-slate-900 font-semibold">{species.growthRate}</div>
              </div>
              <div className="bg-white rounded-lg p-3">
                <div className="text-slate-500 text-xs mb-1">CO₂/Year</div>
                <div className="text-slate-900 font-semibold">{species.co2AbsorptionYearly}kg</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-6 mb-6 border-2 border-green-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-green-700">
                <Sparkles className="w-5 h-5" />
                <span className="font-bold">Points Earned</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-green-600" />
                <span className="text-4xl font-bold text-green-600">+{pointsEarned}</span>
              </div>
            </div>
            {species.bonusPoints > 0 && (
              <div className="text-green-600 text-sm">
                Including +{species.bonusPoints} bonus for {species.isNative ? 'native species' : 'rare species'}
              </div>
            )}
          </div>

          <button
            onClick={onClose}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Continue Planting
          </button>
        </div>
      </div>
    </div>
  );
}
