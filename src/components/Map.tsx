import { useState } from 'react';
import { MapPin, Search, Trees } from 'lucide-react';
import { Region } from '../types';
import { mockRegions } from '../data/mockData';

interface MapProps {
  onRegionSelect: (region: Region) => void;
  selectedRegion: Region | null;
}

export default function Map({ onRegionSelect, selectedRegion }: MapProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);

  const filteredRegions = mockRegions.filter(region =>
    region.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    region.country.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getSeverityColor = (severity: number) => {
    if (severity >= 9) return 'bg-red-500';
    if (severity >= 7) return 'bg-orange-500';
    if (severity >= 5) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getSeverityText = (severity: number) => {
    if (severity >= 9) return 'Critical';
    if (severity >= 7) return 'High';
    if (severity >= 5) return 'Moderate';
    return 'Low';
  };

  return (
    <div className="h-full flex flex-col bg-slate-50">
      <div className="p-6 bg-white border-b border-slate-200">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search regions by name or country..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
          />
        </div>
      </div>

      <div className="flex-1 overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100 via-green-50 to-emerald-100">
          <div className="absolute inset-0 opacity-30">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(16, 185, 129, 0.1)" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>

          <div className="absolute inset-0 overflow-auto p-6">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredRegions.map((region) => (
                  <div
                    key={region.id}
                    onClick={() => onRegionSelect(region)}
                    onMouseEnter={() => setHoveredRegion(region.id)}
                    onMouseLeave={() => setHoveredRegion(null)}
                    className={`bg-white rounded-2xl shadow-lg cursor-pointer transition-all duration-300 hover:shadow-2xl hover:scale-105 overflow-hidden ${
                      selectedRegion?.id === region.id ? 'ring-4 ring-green-500' : ''
                    }`}
                  >
                    <div className="relative h-48 bg-gradient-to-br from-emerald-400 to-green-600">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Trees className="w-20 h-20 text-white opacity-20" />
                      </div>
                      <div className="absolute top-4 right-4">
                        <div className={`${getSeverityColor(region.deforestationSeverity)} text-white px-3 py-1 rounded-full text-sm font-medium shadow-lg`}>
                          {getSeverityText(region.deforestationSeverity)}
                        </div>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-white text-xl font-bold mb-1 drop-shadow-lg">{region.name}</h3>
                        <div className="flex items-center text-white/90 text-sm">
                          <MapPin className="w-4 h-4 mr-1" />
                          {region.country}
                        </div>
                      </div>
                    </div>

                    <div className="p-5">
                      <p className="text-slate-600 text-sm mb-4 line-clamp-2">{region.description}</p>

                      <div className="grid grid-cols-2 gap-3 mb-4">
                        <div className="bg-slate-50 rounded-lg p-3">
                          <div className="text-slate-500 text-xs font-medium mb-1">Climate</div>
                          <div className="text-slate-900 font-semibold text-sm">{region.climateType}</div>
                        </div>
                        <div className="bg-slate-50 rounded-lg p-3">
                          <div className="text-slate-500 text-xs font-medium mb-1">Soil Type</div>
                          <div className="text-slate-900 font-semibold text-sm truncate">{region.soilType}</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                        <div className="flex items-center text-green-600">
                          <Trees className="w-4 h-4 mr-1.5" />
                          <span className="font-bold text-lg">{region.totalTreesPlanted.toLocaleString()}</span>
                        </div>
                        <span className="text-slate-500 text-xs">trees planted</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {filteredRegions.length === 0 && (
                <div className="text-center py-20">
                  <Trees className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-500 text-lg">No regions found matching your search.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
