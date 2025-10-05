import { Trees, TrendingUp, User, Satellite } from 'lucide-react';

interface HeaderProps {
  activeTab: 'map' | 'satellite' | 'leaderboard' | 'profile';
  onTabChange: (tab: 'map' | 'satellite' | 'leaderboard' | 'profile') => void;
  totalPoints: number;
  treesPlanted: number;
}

export default function Header({ activeTab, onTabChange, totalPoints, treesPlanted }: HeaderProps) {
  const tabs = [
    { id: 'map' as const, label: 'Explore Map', icon: Trees },
    { id: 'satellite' as const, label: 'Satellite View', icon: Satellite },
    { id: 'leaderboard' as const, label: 'Leaderboard', icon: TrendingUp },
    { id: 'profile' as const, label: 'Profile', icon: User }
  ];

  return (
    <header className="bg-white border-b border-slate-200 shadow-sm">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
              <Trees className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                TreePlanter
              </h1>
              <p className="text-slate-500 text-sm">Reforest the Planet</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="bg-green-50 rounded-xl px-5 py-2.5 border border-green-200">
              <div className="flex items-center gap-2">
                <Trees className="w-5 h-5 text-green-600" />
                <span className="font-bold text-green-900">{treesPlanted}</span>
                <span className="text-green-600 text-sm">trees</span>
              </div>
            </div>

            <div className="bg-blue-50 rounded-xl px-5 py-2.5 border border-blue-200">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                <span className="font-bold text-blue-900">{totalPoints.toLocaleString()}</span>
                <span className="text-blue-600 text-sm">points</span>
              </div>
            </div>
          </div>
        </div>

        <nav className="flex gap-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-green-600 text-white shadow-lg shadow-green-200'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-5 h-5" />
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
