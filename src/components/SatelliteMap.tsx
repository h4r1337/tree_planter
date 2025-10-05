import { useState, useRef, useEffect } from 'react';
import { ZoomIn, ZoomOut, Layers, MapPin, Trees, Info, X } from 'lucide-react';
import { Region, TreeSpecies } from '../types';
import { mockRegions, getRecommendedSpecies } from '../data/mockData';

interface SatelliteMapProps {
  onPlantTree: (region: Region, latitude: number, longitude: number) => void;
}

interface PlantedMarker {
  id: string;
  latitude: number;
  longitude: number;
  regionId: string;
}

export default function SatelliteMap({ onPlantTree }: SatelliteMapProps) {
  const [zoomLevel, setZoomLevel] = useState(2);
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [showTreeMarkers, setShowTreeMarkers] = useState(true);
  const [selectedRegion, setSelectedRegion] = useState<Region | null>(null);
  const [clickPosition, setClickPosition] = useState<{ x: number; y: number; lat: number; lng: number } | null>(null);
  const [plantedMarkers, setPlantedMarkers] = useState<PlantedMarker[]>([]);
  const [mapCenter, setMapCenter] = useState({ lat: 0, lng: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const mapRef = useRef<HTMLDivElement>(null);

  const handleZoomIn = () => setZoomLevel(prev => Math.min(prev + 1, 10));
  const handleZoomOut = () => setZoomLevel(prev => Math.max(prev - 1, 1));

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isDragging) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const lat = mapCenter.lat + ((rect.height / 2 - y) / rect.height) * (180 / zoomLevel);
    const lng = mapCenter.lng + ((x - rect.width / 2) / rect.width) * (360 / zoomLevel);

    const region = findRegionForCoordinates(lat, lng);
    if (region) {
      setClickPosition({ x, y, lat, lng });
      setSelectedRegion(region);
    }
  };

  const findRegionForCoordinates = (lat: number, lng: number): Region | null => {
    for (const region of mockRegions) {
      const latDiff = Math.abs(region.latitude - lat);
      const lngDiff = Math.abs(region.longitude - lng);
      if (latDiff < 10 && lngDiff < 10) {
        return region;
      }
    }
    return null;
  };

  const handlePlantHere = () => {
    if (selectedRegion && clickPosition) {
      onPlantTree(selectedRegion, clickPosition.lat, clickPosition.lng);
      setPlantedMarkers(prev => [
        ...prev,
        {
          id: Date.now().toString(),
          latitude: clickPosition.lat,
          longitude: clickPosition.lng,
          regionId: selectedRegion.id
        }
      ]);
      setClickPosition(null);
      setSelectedRegion(null);
    }
  };

  const getRegionScreenPosition = (region: Region) => {
    if (!mapRef.current) return { x: 0, y: 0 };
    const rect = mapRef.current.getBoundingClientRect();

    const x = rect.width / 2 + ((region.longitude - mapCenter.lng) / (360 / zoomLevel)) * rect.width;
    const y = rect.height / 2 - ((region.latitude - mapCenter.lat) / (180 / zoomLevel)) * rect.height;

    return { x, y };
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !mapRef.current) return;

    const rect = mapRef.current.getBoundingClientRect();
    const deltaX = e.clientX - dragStart.x;
    const deltaY = e.clientY - dragStart.y;

    setMapCenter(prev => ({
      lng: prev.lng - (deltaX / rect.width) * (360 / zoomLevel),
      lat: prev.lat + (deltaY / rect.height) * (180 / zoomLevel)
    }));

    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <div className="h-full flex flex-col bg-slate-900 relative">
      <div className="absolute top-6 left-6 z-20 bg-white rounded-2xl shadow-2xl p-4 max-w-sm">
        <div className="flex items-start gap-3 mb-4">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <Info className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 mb-1">Satellite View</h3>
            <p className="text-slate-600 text-sm">
              Click on deforestation hotspots to plant trees. Use controls to navigate.
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={showHeatmap}
              onChange={(e) => setShowHeatmap(e.target.checked)}
              className="w-5 h-5 text-red-600 rounded focus:ring-2 focus:ring-red-500"
            />
            <span className="text-slate-700 font-medium">Show Deforestation Heatmap</span>
          </label>

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={showTreeMarkers}
              onChange={(e) => setShowTreeMarkers(e.target.checked)}
              className="w-5 h-5 text-green-600 rounded focus:ring-2 focus:ring-green-500"
            />
            <span className="text-slate-700 font-medium">Show Planted Trees</span>
          </label>
        </div>
      </div>

      <div className="absolute top-6 right-6 z-20 flex flex-col gap-3">
        <button
          onClick={handleZoomIn}
          className="w-12 h-12 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center hover:bg-slate-50"
        >
          <ZoomIn className="w-6 h-6 text-slate-700" />
        </button>
        <button
          onClick={handleZoomOut}
          className="w-12 h-12 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center hover:bg-slate-50"
        >
          <ZoomOut className="w-6 h-6 text-slate-700" />
        </button>
        <div className="w-12 h-12 bg-white rounded-xl shadow-lg flex items-center justify-center">
          <Layers className="w-6 h-6 text-slate-700" />
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 bg-white rounded-full px-6 py-3 shadow-lg">
        <div className="flex items-center gap-2">
          <span className="text-slate-600 font-medium">Zoom:</span>
          <span className="text-slate-900 font-bold">{zoomLevel}x</span>
        </div>
      </div>

      <div
        ref={mapRef}
        className="flex-1 relative overflow-hidden cursor-move"
        onClick={handleMapClick}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              transform: `scale(${zoomLevel * 0.3})`
            }}
          />

          <svg className="absolute inset-0 w-full h-full">
            <defs>
              <radialGradient id="heatmapGradient" cx="50%" cy="50%">
                <stop offset="0%" stopColor="rgba(239, 68, 68, 0.8)" />
                <stop offset="50%" stopColor="rgba(251, 146, 60, 0.5)" />
                <stop offset="100%" stopColor="rgba(251, 191, 36, 0)" />
              </radialGradient>
            </defs>

            {showHeatmap && mockRegions.map((region) => {
              const pos = getRegionScreenPosition(region);
              const radius = 40 + (region.deforestationSeverity * 5) * (zoomLevel * 0.3);

              return (
                <circle
                  key={region.id}
                  cx={pos.x}
                  cy={pos.y}
                  r={radius}
                  fill="url(#heatmapGradient)"
                  className="transition-all duration-300"
                />
              );
            })}

            {mockRegions.map((region) => {
              const pos = getRegionScreenPosition(region);

              return (
                <g key={`marker-${region.id}`} transform={`translate(${pos.x}, ${pos.y})`}>
                  <circle
                    r="6"
                    fill="white"
                    className="cursor-pointer hover:r-8 transition-all"
                  />
                  <circle
                    r="4"
                    fill={
                      region.deforestationSeverity >= 9 ? '#ef4444' :
                      region.deforestationSeverity >= 7 ? '#f97316' :
                      region.deforestationSeverity >= 5 ? '#eab308' : '#22c55e'
                    }
                    className="cursor-pointer"
                  />
                </g>
              );
            })}

            {showTreeMarkers && plantedMarkers.map((marker) => {
              const region = mockRegions.find(r => r.id === marker.regionId);
              if (!region) return null;

              const pos = getRegionScreenPosition(region);

              return (
                <g key={marker.id} transform={`translate(${pos.x + (Math.random() - 0.5) * 30}, ${pos.y + (Math.random() - 0.5) * 30})`}>
                  <circle r="8" fill="rgba(34, 197, 94, 0.2)" />
                  <circle r="4" fill="#22c55e" />
                </g>
              );
            })}
          </svg>

          {mockRegions.map((region) => {
            const pos = getRegionScreenPosition(region);
            const isVisible = pos.x > -100 && pos.x < (mapRef.current?.clientWidth || 0) + 100 &&
                            pos.y > -100 && pos.y < (mapRef.current?.clientHeight || 0) + 100;

            if (!isVisible) return null;

            return (
              <div
                key={`label-${region.id}`}
                className="absolute pointer-events-none"
                style={{
                  left: `${pos.x}px`,
                  top: `${pos.y - 30}px`,
                  transform: 'translate(-50%, -100%)'
                }}
              >
                <div className="bg-slate-900/90 backdrop-blur-sm text-white px-3 py-1.5 rounded-lg text-sm font-medium shadow-lg whitespace-nowrap">
                  {region.name}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {clickPosition && selectedRegion && (
        <div
          className="absolute z-30 pointer-events-none"
          style={{
            left: `${clickPosition.x}px`,
            top: `${clickPosition.y}px`,
            transform: 'translate(-50%, -50%)'
          }}
        >
          <div className="animate-ping absolute w-8 h-8 bg-green-400 rounded-full opacity-75" />
          <div className="relative w-8 h-8 bg-green-500 rounded-full border-4 border-white shadow-xl" />
        </div>
      )}

      {selectedRegion && clickPosition && (
        <div className="absolute z-40 pointer-events-auto" style={{
          left: `${Math.min(clickPosition.x, (mapRef.current?.clientWidth || 800) - 350)}px`,
          top: `${Math.min(clickPosition.y, (mapRef.current?.clientHeight || 600) - 250)}px`
        }}>
          <div className="bg-white rounded-2xl shadow-2xl p-6 w-80 animate-scaleIn">
            <button
              onClick={() => {
                setClickPosition(null);
                setSelectedRegion(null);
              }}
              className="absolute top-4 right-4 p-1.5 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-slate-500" />
            </button>

            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="w-5 h-5 text-green-600" />
                <h3 className="font-bold text-slate-900 text-lg">{selectedRegion.name}</h3>
              </div>
              <p className="text-slate-600 text-sm">{selectedRegion.country}</p>
            </div>

            <div className="bg-slate-50 rounded-xl p-4 mb-4">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <div className="text-slate-500 mb-1">Climate</div>
                  <div className="font-semibold text-slate-900">{selectedRegion.climateType}</div>
                </div>
                <div>
                  <div className="text-slate-500 mb-1">Severity</div>
                  <div className="font-semibold text-red-600">{selectedRegion.deforestationSeverity}/10</div>
                </div>
              </div>
            </div>

            <div className="mb-4">
              <div className="text-slate-500 text-xs mb-2">Coordinates</div>
              <div className="font-mono text-sm text-slate-700 bg-slate-50 rounded px-3 py-2">
                {clickPosition.lat.toFixed(4)}°, {clickPosition.lng.toFixed(4)}°
              </div>
            </div>

            <button
              onClick={handlePlantHere}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-bold transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
            >
              <Trees className="w-5 h-5" />
              Plant Tree Here
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
