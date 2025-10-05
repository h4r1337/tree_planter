import { useState } from 'react';
import { Trophy, Medal, Award, TrendingUp, Trees } from 'lucide-react';
import { LeaderboardEntry } from '../types';
import { mockLeaderboard, mockCurrentUser } from '../data/mockData';

type TimeframeType = 'daily' | 'weekly' | 'monthly' | 'all_time';

export default function Leaderboard() {
  const [timeframe, setTimeframe] = useState<TimeframeType>('all_time');

  const timeframes: { value: TimeframeType; label: string }[] = [
    { value: 'daily', label: 'Today' },
    { value: 'weekly', label: 'This Week' },
    { value: 'monthly', label: 'This Month' },
    { value: 'all_time', label: 'All Time' }
  ];

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="w-6 h-6 text-yellow-500" />;
    if (rank === 2) return <Medal className="w-6 h-6 text-slate-400" />;
    if (rank === 3) return <Award className="w-6 h-6 text-amber-600" />;
    return <span className="text-slate-600 font-bold text-lg">{rank}</span>;
  };

  const getRankBgColor = (rank: number) => {
    if (rank === 1) return 'bg-gradient-to-r from-yellow-50 to-yellow-100 border-yellow-300';
    if (rank === 2) return 'bg-gradient-to-r from-slate-50 to-slate-100 border-slate-300';
    if (rank === 3) return 'bg-gradient-to-r from-amber-50 to-amber-100 border-amber-300';
    return 'bg-white border-slate-200';
  };

  return (
    <div className="h-full flex flex-col bg-slate-50">
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <Trophy className="w-10 h-10 text-yellow-300" />
            <h1 className="text-4xl font-bold text-white">Leaderboard</h1>
          </div>
          <p className="text-green-50 text-lg mb-6">
            Top tree planters making a difference for our planet
          </p>

          <div className="flex flex-wrap gap-2">
            {timeframes.map((tf) => (
              <button
                key={tf.value}
                onClick={() => setTimeframe(tf.value)}
                className={`px-6 py-2.5 rounded-xl font-semibold transition-all duration-300 ${
                  timeframe === tf.value
                    ? 'bg-white text-green-600 shadow-lg'
                    : 'bg-white/20 text-white hover:bg-white/30'
                }`}
              >
                {tf.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 mb-8">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-full overflow-hidden border-4 border-blue-300 flex-shrink-0">
                <img
                  src={mockCurrentUser.avatarUrl}
                  alt={mockCurrentUser.username}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-slate-900 text-xl mb-1">Your Stats</h3>
                <div className="grid grid-cols-3 gap-4 mt-3">
                  <div>
                    <div className="text-slate-500 text-sm mb-1">Level</div>
                    <div className="text-2xl font-bold text-blue-600">{mockCurrentUser.level}</div>
                  </div>
                  <div>
                    <div className="text-slate-500 text-sm mb-1">Trees Planted</div>
                    <div className="text-2xl font-bold text-green-600">{mockCurrentUser.treesPlanted}</div>
                  </div>
                  <div>
                    <div className="text-slate-500 text-sm mb-1">Total Points</div>
                    <div className="text-2xl font-bold text-orange-600">{mockCurrentUser.totalPoints.toLocaleString()}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {mockLeaderboard.map((entry) => (
              <div
                key={entry.id}
                className={`border-2 rounded-2xl p-5 transition-all duration-300 hover:shadow-lg ${getRankBgColor(entry.rank)}`}
              >
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 flex items-center justify-center flex-shrink-0">
                    {getRankIcon(entry.rank)}
                  </div>

                  <div className="w-14 h-14 rounded-full overflow-hidden border-3 border-slate-200 flex-shrink-0">
                    <img
                      src={entry.avatarUrl}
                      alt={entry.username}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-slate-900 text-lg truncate">{entry.username}</h3>
                    <div className="flex items-center gap-2 text-slate-600 text-sm mt-1">
                      <Trees className="w-4 h-4" />
                      <span>{entry.treesCount} trees planted</span>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="flex items-center gap-2 justify-end mb-1">
                      <TrendingUp className="w-5 h-5 text-green-600" />
                      <span className="text-2xl font-bold text-slate-900">
                        {entry.points.toLocaleString()}
                      </span>
                    </div>
                    <div className="text-slate-500 text-sm">points</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <div className="inline-flex items-center gap-2 bg-white rounded-full px-6 py-3 shadow-md">
              <Trophy className="w-5 h-5 text-green-600" />
              <span className="text-slate-600">
                Showing top <span className="font-bold text-slate-900">{mockLeaderboard.length}</span> planters
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
