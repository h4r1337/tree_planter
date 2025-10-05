import { BarChart3, Trees, TrendingUp, Award, Leaf, Target } from 'lucide-react';
import { mockCurrentUser } from '../data/mockData';

interface ProfileProps {
  treesPlanted: number;
  totalPoints: number;
}

export default function Profile({ treesPlanted, totalPoints }: ProfileProps) {
  const user = {
    ...mockCurrentUser,
    treesPlanted,
    totalPoints
  };

  const pointsToNextLevel = (user.level + 1) * 500;
  const progressToNextLevel = (user.totalPoints % 500) / 500 * 100;
  const co2Offset = treesPlanted * 180;
  const landRestored = treesPlanted * 0.01;

  const achievements = [
    {
      id: 1,
      name: 'First Tree',
      description: 'Plant your first tree',
      icon: Trees,
      unlocked: treesPlanted >= 1,
      color: 'green'
    },
    {
      id: 2,
      name: 'Seedling',
      description: 'Plant 10 trees',
      icon: Leaf,
      unlocked: treesPlanted >= 10,
      color: 'emerald'
    },
    {
      id: 3,
      name: 'Forest Builder',
      description: 'Plant 50 trees',
      icon: Trees,
      unlocked: treesPlanted >= 50,
      color: 'teal'
    },
    {
      id: 4,
      name: 'Earth Champion',
      description: 'Reach level 10',
      icon: Award,
      unlocked: user.level >= 10,
      color: 'yellow'
    },
    {
      id: 5,
      name: 'Point Master',
      description: 'Earn 5,000 points',
      icon: TrendingUp,
      unlocked: totalPoints >= 5000,
      color: 'orange'
    },
    {
      id: 6,
      name: 'Century Club',
      description: 'Plant 100 trees',
      icon: Target,
      unlocked: treesPlanted >= 100,
      color: 'blue'
    }
  ];

  const getColorClasses = (color: string, unlocked: boolean) => {
    if (!unlocked) return 'bg-slate-100 text-slate-400';

    const colors: Record<string, string> = {
      green: 'bg-green-100 text-green-600',
      emerald: 'bg-emerald-100 text-emerald-600',
      teal: 'bg-teal-100 text-teal-600',
      yellow: 'bg-yellow-100 text-yellow-600',
      orange: 'bg-orange-100 text-orange-600',
      blue: 'bg-blue-100 text-blue-600'
    };
    return colors[color] || 'bg-slate-100 text-slate-600';
  };

  return (
    <div className="h-full overflow-y-auto bg-slate-50">
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-8 pb-24">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-start gap-6">
            <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-white shadow-xl flex-shrink-0">
              <img
                src={user.avatarUrl}
                alt={user.username}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-white mb-2">{user.username}</h1>
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-1.5">
                  <span className="text-white font-bold">Level {user.level}</span>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-1.5">
                  <span className="text-white">🌳 {user.favoriteSpecies}</span>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-green-50 text-sm">Progress to Level {user.level + 1}</span>
                  <span className="text-white font-bold">{Math.round(progressToNextLevel)}%</span>
                </div>
                <div className="bg-white/20 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-white h-full rounded-full transition-all duration-500"
                    style={{ width: `${progressToNextLevel}%` }}
                  />
                </div>
                <div className="text-green-50 text-xs mt-2">
                  {pointsToNextLevel - (user.totalPoints % 500)} points to next level
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-8 -mt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-green-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <Trees className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <div className="text-slate-500 text-sm">Trees Planted</div>
                <div className="text-3xl font-bold text-slate-900">{treesPlanted}</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-blue-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <div className="text-slate-500 text-sm">Total Points</div>
                <div className="text-3xl font-bold text-slate-900">{totalPoints.toLocaleString()}</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-orange-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                <Leaf className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <div className="text-slate-500 text-sm">CO₂ Offset</div>
                <div className="text-3xl font-bold text-slate-900">{co2Offset.toFixed(0)}<span className="text-xl">kg</span></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Environmental Impact</h2>
          <p className="text-slate-600 mb-6">Your contribution to restoring our planet</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6">
              <div className="text-green-600 font-bold text-sm mb-2">CARBON SEQUESTRATION</div>
              <div className="text-4xl font-bold text-slate-900 mb-2">{co2Offset.toFixed(0)} kg</div>
              <div className="text-slate-600 text-sm">
                Equivalent to driving {Math.round(co2Offset / 0.2)} km less by car
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6">
              <div className="text-blue-600 font-bold text-sm mb-2">LAND RESTORED</div>
              <div className="text-4xl font-bold text-slate-900 mb-2">{landRestored.toFixed(2)} ha</div>
              <div className="text-slate-600 text-sm">
                About {Math.round(landRestored * 2.47)} football fields of forest
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Achievements</h2>
          <p className="text-slate-600 mb-6">Unlock badges as you make an impact</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {achievements.map((achievement) => {
              const Icon = achievement.icon;
              return (
                <div
                  key={achievement.id}
                  className={`rounded-xl p-5 border-2 transition-all duration-300 ${
                    achievement.unlocked
                      ? 'border-green-200 shadow-md hover:shadow-lg'
                      : 'border-slate-200 opacity-60'
                  }`}
                >
                  <div
                    className={`w-16 h-16 rounded-xl flex items-center justify-center mb-4 ${getColorClasses(
                      achievement.color,
                      achievement.unlocked
                    )}`}
                  >
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3
                    className={`font-bold text-lg mb-1 ${
                      achievement.unlocked ? 'text-slate-900' : 'text-slate-400'
                    }`}
                  >
                    {achievement.name}
                  </h3>
                  <p
                    className={`text-sm ${
                      achievement.unlocked ? 'text-slate-600' : 'text-slate-400'
                    }`}
                  >
                    {achievement.description}
                  </p>
                  {achievement.unlocked && (
                    <div className="mt-3 flex items-center gap-1.5 text-green-600 text-sm font-bold">
                      <Award className="w-4 h-4" />
                      Unlocked
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
