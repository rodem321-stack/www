import React, { useState, useEffect } from 'react';
import { Search, MapPin, Plus, Navigation, Trash2, CheckCircle2, Sun, Cloud, CloudRain } from 'lucide-react';
import { LocationInfo } from '../types';

interface LocationsViewProps {
  currentRegion: string;
  onSelectCity: (query: string) => void;
  onGpsSearch: (lat: number, lng: number) => void;
  isLoading: boolean;
}

interface SavedCity {
  id: string;
  name: string;
  timeStr: string;
  temp: number;
  condition: string;
  high: number;
  low: number;
  bgGradient: string;
  bgImage?: string;
}

export const LocationsView: React.FC<LocationsViewProps> = ({
  currentRegion,
  onSelectCity,
  onGpsSearch,
  isLoading,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [savedCities, setSavedCities] = useState<SavedCity[]>([
    {
      id: 'seoul',
      name: '서울',
      timeStr: '오전 10:24',
      temp: 24,
      condition: '맑음',
      high: 26,
      low: 18,
      bgGradient: 'from-sky-400 to-indigo-500',
      bgImage: 'https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=300&q=80',
    },
    {
      id: 'tokyo',
      name: '도쿄',
      timeStr: '오전 10:24',
      temp: 19,
      condition: '흐림',
      high: 21,
      low: 15,
      bgGradient: 'from-amber-300 to-orange-400',
      bgImage: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=300&q=80',
    },
    {
      id: 'newyork',
      name: '뉴욕',
      timeStr: '오후 9:24',
      temp: 12,
      condition: '비',
      high: 14,
      low: 10,
      bgGradient: 'from-slate-700 to-indigo-900',
      bgImage: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=300&q=80',
    },
  ]);

  const recommendedCities = [
    { name: '제주', temp: 22, condition: '맑음', icon: 'sun' },
    { name: '런던', temp: 14, condition: '흐림', icon: 'cloud' },
    { name: '부산', temp: 23, condition: '맑음', icon: 'sun' },
    { name: '파리', temp: 18, condition: '비', icon: 'rain' },
  ];

  // Sync saved cities to localStorage
  useEffect(() => {
    const saved = localStorage.getItem('smart_weather_saved_cities_v2');
    if (saved) {
      try {
        setSavedCities(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    onSelectCity(searchQuery.trim());
    setSearchQuery('');
  };

  const handleAddCity = (cityName: string) => {
    onSelectCity(cityName);
    if (!savedCities.some((c) => c.name === cityName)) {
      const newCity: SavedCity = {
        id: Date.now().toString(),
        name: cityName,
        timeStr: '현재',
        temp: 22,
        condition: '맑음',
        high: 25,
        low: 17,
        bgGradient: 'from-sky-400 to-indigo-500',
      };
      const updated = [newCity, ...savedCities];
      setSavedCities(updated);
      localStorage.setItem('smart_weather_saved_cities_v2', JSON.stringify(updated));
    }
  };

  const handleDeleteCity = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = savedCities.filter((c) => c.id !== id);
    setSavedCities(updated);
    localStorage.setItem('smart_weather_saved_cities_v2', JSON.stringify(updated));
  };

  const handleGetGps = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          onGpsSearch(pos.coords.latitude, pos.coords.longitude);
        },
        () => {
          alert('위치 권한을 허용해 주세요.');
        }
      );
    }
  };

  return (
    <div className="space-y-6 pb-28 pt-2">
      {/* Search Input Bar */}
      <form onSubmit={handleSearchSubmit} className="relative">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="새로운 도시 검색..."
          className="w-full py-3.5 pl-12 pr-10 bg-white/80 backdrop-blur-xl border border-white/90 rounded-full text-slate-800 placeholder-slate-400 font-medium text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
        />
        <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
        {searchQuery && (
          <button
            type="submit"
            className="absolute right-3 top-1/2 -translate-y-1/2 px-3 py-1 bg-indigo-600 text-white font-bold text-xs rounded-full shadow"
          >
            검색
          </button>
        )}
      </form>

      {/* 저장된 도시 (Saved Cities Section) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-xl font-bold text-slate-900">저장된 도시</h3>
          <span className="text-xs font-bold text-indigo-600 hover:underline cursor-pointer">
            편집
          </span>
        </div>

        <div className="space-y-3">
          {savedCities.map((city) => {
            const isCurrent = currentRegion.includes(city.name);
            return (
              <div
                key={city.id}
                onClick={() => onSelectCity(city.name)}
                className={`relative overflow-hidden rounded-[28px] p-5 border cursor-pointer transition-all hover:scale-[1.01] shadow-sm flex items-center justify-between ${
                  isCurrent
                    ? 'bg-gradient-to-r from-sky-100 via-indigo-50 to-purple-100 border-indigo-300 ring-2 ring-indigo-500/20'
                    : 'bg-white/80 hover:bg-white border-white/90'
                }`}
              >
                {/* Left side: City Info */}
                <div className="space-y-2 z-10">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-indigo-600" />
                    <h4 className="text-xl font-extrabold text-slate-900">{city.name}</h4>
                    {isCurrent && (
                      <span className="text-[10px] font-bold px-2 py-0.5 bg-indigo-600 text-white rounded-full">
                        현재
                      </span>
                    )}
                  </div>
                  <div className="text-xs font-medium text-slate-400">{city.timeStr}</div>
                  <div className="inline-block px-3 py-1 rounded-full bg-slate-100/80 text-slate-700 text-xs font-bold">
                    {city.condition}
                  </div>
                </div>

                {/* Right side: Temperature & Photo Background Card */}
                <div className="flex items-center gap-3 z-10">
                  <div className="text-right">
                    <div className="text-3xl font-black text-slate-900">{city.temp}°</div>
                    <div className="text-[10px] font-bold text-slate-400">
                      H:{city.high}° L:{city.low}°
                    </div>
                  </div>

                  {city.bgImage && (
                    <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-inner relative hidden sm:block border border-white">
                      <img src={city.bgImage} alt={city.name} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/10" />
                    </div>
                  )}

                  <button
                    onClick={(e) => handleDeleteCity(city.id, e)}
                    className="p-2 text-slate-300 hover:text-rose-500 rounded-full hover:bg-rose-50 transition-colors"
                    title="도시 삭제"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 현재 위치 추가 Button */}
      <button
        onClick={handleGetGps}
        disabled={isLoading}
        className="w-full py-4 bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-base rounded-full shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2 transition-all active:scale-95"
      >
        <Navigation className="w-5 h-5" />
        <span>현재 위치 추가</span>
      </button>

      {/* 추천 지역 (Recommended Regions) */}
      <div className="space-y-3">
        <h3 className="text-xl font-bold text-slate-900 px-1">추천 지역</h3>

        <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
          {recommendedCities.map((rec, idx) => (
            <div
              key={idx}
              className="flex-shrink-0 w-32 bg-white/80 backdrop-blur-xl border border-white/90 rounded-[28px] p-4 text-center space-y-2 shadow-sm"
            >
              <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center mx-auto text-amber-500">
                {rec.icon === 'sun' ? (
                  <Sun className="w-5 h-5" />
                ) : rec.icon === 'cloud' ? (
                  <Cloud className="w-5 h-5 text-slate-400" />
                ) : (
                  <CloudRain className="w-5 h-5 text-sky-500" />
                )}
              </div>

              <div>
                <div className="text-sm font-bold text-slate-900">{rec.name}</div>
                <div className="text-xs font-semibold text-slate-500">{rec.temp}°</div>
              </div>

              <button
                onClick={() => handleAddCity(rec.name)}
                className="w-8 h-8 rounded-full bg-indigo-50 hover:bg-indigo-600 text-indigo-600 hover:text-white flex items-center justify-center mx-auto transition-colors shadow-sm"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
