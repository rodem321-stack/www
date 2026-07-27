import React, { useState } from 'react';
import { Search, MapPin, Navigation, X } from 'lucide-react';

interface SearchBarProps {
  onSearch: (query: string) => void;
  onGpsSearch: (lat: number, lng: number) => void;
  isLoading: boolean;
  currentRegion?: string;
}

const POPULAR_CITIES = [
  { label: '서울 강남', query: '서울시 강남구' },
  { label: '수원시', query: '수원시' },
  { label: '부산 해운대', query: '부산 해운대구' },
  { label: '인천', query: '인천광역시' },
  { label: '제주도', query: '제주특별자치도' },
  { label: '대구', query: '대구광역시' },
  { label: '대전', query: '대전광역시' },
  { label: '강릉', query: '강릉시' },
];

export const SearchBar: React.FC<SearchBarProps> = ({
  onSearch,
  onGpsSearch,
  isLoading,
  currentRegion,
}) => {
  const [inputVal, setInputVal] = useState('');
  const [gpsLoading, setGpsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputVal.trim()) {
      onSearch(inputVal.trim());
    }
  };

  const handleChipClick = (query: string) => {
    setInputVal(query);
    onSearch(query);
  };

  const handleCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert('사용하시는 브라우저에서 위치 정보를 지원하지 않습니다.');
      return;
    }

    setGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGpsLoading(false);
        onGpsSearch(pos.coords.latitude, pos.coords.longitude);
      },
      (err) => {
        setGpsLoading(false);
        console.warn('Geolocation error:', err);
        alert('위치 정보를 가져올 수 없습니다. 지역명을 직접 입력해 주세요.');
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  return (
    <div className="w-full space-y-3">
      {/* Search Input Box */}
      <form onSubmit={handleSubmit} className="relative flex items-center gap-2">
        <div className="relative flex-1">
          <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="지역 이름 검색 (예: 서울시 강남구, Suwon-si, 부산, 제주)"
            disabled={isLoading}
            className="w-full bg-slate-800/90 hover:bg-slate-800 border border-slate-700/80 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 text-white placeholder-slate-400 rounded-2xl pl-11 pr-10 py-3.5 text-sm sm:text-base outline-none transition-all shadow-inner"
          />
          {inputVal && (
            <button
              type="button"
              onClick={() => setInputVal('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-1"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <button
          type="submit"
          disabled={isLoading || !inputVal.trim()}
          className="px-5 py-3.5 bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-medium text-sm sm:text-base rounded-2xl shadow-lg shadow-sky-500/25 flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-50 shrink-0"
        >
          <Search className="w-4 h-4" />
          <span className="hidden sm:inline">검색</span>
        </button>

        <button
          type="button"
          onClick={handleCurrentLocation}
          disabled={isLoading || gpsLoading}
          title="현재 GPS 위치 찾기"
          className="p-3.5 bg-slate-800 hover:bg-slate-700 text-sky-400 border border-slate-700/80 rounded-2xl transition-all active:scale-95 disabled:opacity-50 shrink-0 flex items-center justify-center"
        >
          <Navigation className={`w-5 h-5 ${gpsLoading ? 'animate-spin text-amber-400' : ''}`} />
        </button>
      </form>

      {/* Popular City Quick Chips */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
        <span className="text-slate-400 shrink-0 mr-1 font-medium text-[11px]">추천 지역:</span>
        {POPULAR_CITIES.map((city) => {
          const isActive = currentRegion && currentRegion.includes(city.label);
          return (
            <button
              key={city.query}
              type="button"
              onClick={() => handleChipClick(city.query)}
              disabled={isLoading}
              className={`px-3 py-1.5 rounded-full whitespace-nowrap transition-all text-xs font-medium border ${
                isActive
                  ? 'bg-sky-500/20 text-sky-300 border-sky-500/40 shadow-sm shadow-sky-500/10'
                  : 'bg-slate-800/60 hover:bg-slate-800 text-slate-300 border-slate-700/60 hover:border-slate-600'
              }`}
            >
              {city.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};
