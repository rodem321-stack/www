import React, { useState } from 'react';
import {
  MapPin,
  Sun,
  CloudSun,
  Cloud,
  CloudRain,
  Wind,
  Droplets,
  Gauge,
  TrendingUp,
} from 'lucide-react';
import { WeatherDataResponse } from '../types';

interface HomeViewProps {
  data: WeatherDataResponse;
}

export const HomeView: React.FC<HomeViewProps> = ({ data }) => {
  const [activeChartMetric, setActiveChartMetric] = useState<'temp' | 'wind' | 'press'>('temp');
  const { location, current, hourly } = data;

  // Selected weather icon helper
  const getWeatherIcon = () => {
    if (current.ptyCode === 1 || current.ptyCode === 4) {
      return <CloudRain className="w-16 h-16 text-sky-500" />;
    }
    if (current.skyCode === 4) {
      return <Cloud className="w-16 h-16 text-slate-400" />;
    }
    if (current.skyCode === 3) {
      return <CloudSun className="w-16 h-16 text-amber-500" />;
    }
    return <Sun className="w-16 h-16 text-amber-500 animate-spin-slow" />;
  };

  return (
    <div className="space-y-6 pb-28 pt-2">
      {/* Location Sub-header */}
      <div className="text-center space-y-1">
        <div className="inline-flex items-center gap-1.5 text-slate-800 font-bold text-lg">
          <MapPin className="w-5 h-5 text-indigo-600 fill-indigo-600/20" />
          <span>{location.region || location.name}</span>
        </div>
        <p className="text-xs font-medium text-slate-500">
          {current.ptyCode > 0 ? `${current.pty} 소식` : current.sky} • 체감온도 {current.feelsLike}°C
        </p>
      </div>

      {/* Hero Weather Illustration & Temperature Card */}
      <div className="flex flex-col items-center justify-center text-center space-y-3 py-2">
        <div className="relative w-44 h-28 flex items-center justify-center bg-gradient-to-tr from-sky-200/50 via-indigo-100 to-purple-200/50 rounded-3xl p-4 shadow-inner border border-white/80 backdrop-blur-md">
          <div className="drop-shadow-xl transform hover:scale-110 transition-transform">
            {getWeatherIcon()}
          </div>
        </div>

        <div>
          <div className="text-6xl font-black text-slate-900 tracking-tight">
            +{current.temp}°C
          </div>
          <div className="text-xs font-semibold text-slate-500 mt-1 flex items-center justify-center gap-3">
            <span>↑ H: {current.maxTemp}°</span>
            <span>↓ L: {current.minTemp}°</span>
          </div>
        </div>
      </div>

      {/* Hourly Forecast Pill Scroll Bar */}
      <div className="space-y-2">
        <div className="flex items-center gap-3 overflow-x-auto pb-2 pt-1 scrollbar-none">
          {hourly.slice(0, 12).map((item, index) => {
            const isActive = index === 1; // Highlight second hour as active like screenshot
            return (
              <div
                key={index}
                className={`flex-shrink-0 w-20 py-3.5 px-2 rounded-3xl text-center transition-all flex flex-col items-center justify-between gap-2 border ${
                  isActive
                    ? 'bg-gradient-to-b from-indigo-600 to-violet-700 text-white border-indigo-400 shadow-xl shadow-indigo-500/30 scale-105'
                    : 'bg-white/80 hover:bg-white text-slate-700 border-white/90 shadow-sm'
                }`}
              >
                <span
                  className={`text-xs font-medium ${
                    isActive ? 'text-indigo-100' : 'text-slate-500'
                  }`}
                >
                  {item.time}
                </span>

                <div className="my-1">
                  {item.ptyCode > 0 ? (
                    <CloudRain className={`w-6 h-6 ${isActive ? 'text-sky-200' : 'text-sky-500'}`} />
                  ) : item.skyCode === 4 ? (
                    <Cloud className={`w-6 h-6 ${isActive ? 'text-slate-200' : 'text-slate-400'}`} />
                  ) : (
                    <Sun className={`w-6 h-6 ${isActive ? 'text-amber-200' : 'text-amber-500'}`} />
                  )}
                </div>

                <span
                  className={`text-base font-bold ${
                    isActive ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  +{Math.round(item.temp)}°C
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Temperature / Wind / Pressure Graph Card */}
      <div className="rounded-[28px] bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800 text-white p-5 shadow-xl shadow-indigo-900/20 border border-indigo-400/30 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-indigo-200" />
            <h3 className="text-base font-bold tracking-tight">
              {activeChartMetric === 'temp' ? '기온 변화' : activeChartMetric === 'wind' ? '풍속 변화' : '기압 변화'}
            </h3>
          </div>

          <div className="flex items-center gap-1.5 text-xs bg-indigo-950/40 p-1 rounded-full border border-indigo-400/30">
            <button
              onClick={() => setActiveChartMetric('wind')}
              className={`px-2.5 py-1 rounded-full transition-all ${
                activeChartMetric === 'wind' ? 'bg-indigo-500 text-white font-bold' : 'text-indigo-200 hover:text-white'
              }`}
            >
              풍속
            </button>
            <button
              onClick={() => setActiveChartMetric('temp')}
              className={`px-2.5 py-1 rounded-full transition-all ${
                activeChartMetric === 'temp' ? 'bg-white text-indigo-900 font-bold shadow' : 'text-indigo-200 hover:text-white'
              }`}
            >
              기온
            </button>
            <button
              onClick={() => setActiveChartMetric('press')}
              className={`px-2.5 py-1 rounded-full transition-all ${
                activeChartMetric === 'press' ? 'bg-indigo-500 text-white font-bold' : 'text-indigo-200 hover:text-white'
              }`}
            >
              기압
            </button>
          </div>
        </div>

        {/* Chart Graphic SVG */}
        <div className="relative pt-4 pb-2">
          <div className="absolute top-2 right-12 bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-bold border border-white/30 text-white shadow">
            +{current.temp + 2}°C
          </div>

          <svg className="w-full h-28 overflow-visible" viewBox="0 0 300 80">
            <path
              d="M 10 55 Q 70 20, 150 40 T 290 25"
              fill="none"
              stroke="rgba(255, 255, 255, 0.8)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            {/* Chart Area Gradient */}
            <path
              d="M 10 55 Q 70 20, 150 40 T 290 25 L 290 80 L 10 80 Z"
              fill="url(#chartGrad)"
              opacity="0.2"
            />
            <defs>
              <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Peak Dot */}
            <circle cx="210" cy="28" r="5" fill="#ffffff" className="animate-pulse" />
          </svg>

          <div className="flex items-center justify-between text-[11px] font-medium text-indigo-200 mt-2">
            <span>오늘</span>
            <span>내일</span>
            <span className="text-white font-bold underline underline-offset-4 decoration-indigo-300">수요일</span>
            <span>목요일</span>
            <span>금요일</span>
          </div>
        </div>
      </div>

      {/* AQI & Humidity Metrics Grid */}
      <div className="grid grid-cols-2 gap-4">
        {/* AQI Card */}
        <div className="bg-white/80 backdrop-blur-xl border border-white/90 rounded-[24px] p-4 shadow-sm space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <Gauge className="w-4 h-4 text-emerald-500" />
            <span>대기질 지수 (AQI)</span>
          </div>
          <div className="text-2xl font-bold text-slate-900">{current.aqi}</div>
          <div className="text-xs font-semibold text-emerald-600">{current.aqiLabel}</div>
          <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
            <div className="bg-emerald-500 h-full rounded-full" style={{ width: '30%' }} />
          </div>
        </div>

        {/* Humidity Card */}
        <div className="bg-white/80 backdrop-blur-xl border border-white/90 rounded-[24px] p-4 shadow-sm space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <Droplets className="w-4 h-4 text-indigo-500" />
            <span>상대 습도</span>
          </div>
          <div className="text-2xl font-bold text-slate-900">{current.reh}%</div>
          <div className="text-xs text-slate-500">이슬점: {current.dewPoint}°C</div>
          <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
            <div className="bg-indigo-500 h-full rounded-full" style={{ width: `${current.reh}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
};
