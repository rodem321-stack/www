import React from 'react';
import {
  Sun,
  CloudSun,
  Cloud,
  CloudRain,
  CloudSnow,
  Droplets,
  Wind,
  Thermometer,
  Umbrella,
  Compass,
} from 'lucide-react';
import { CurrentWeather, LocationInfo } from '../types';

interface WeatherCardProps {
  location: LocationInfo;
  current: CurrentWeather;
  isKmaData?: boolean;
}

export const WeatherCard: React.FC<WeatherCardProps> = ({ location, current, isKmaData }) => {
  // Select Weather Icon
  const getWeatherIcon = () => {
    if (current.ptyCode === 1 || current.ptyCode === 4) {
      return <CloudRain className="w-16 h-16 text-sky-300 animate-bounce-slow" />;
    }
    if (current.ptyCode === 2 || current.ptyCode === 3) {
      return <CloudSnow className="w-16 h-16 text-indigo-200" />;
    }
    if (current.skyCode === 4) {
      return <Cloud className="w-16 h-16 text-slate-300" />;
    }
    if (current.skyCode === 3) {
      return <CloudSun className="w-16 h-16 text-amber-300" />;
    }
    return <Sun className="w-16 h-16 text-amber-400 animate-spin-slow" />;
  };

  // Background Gradient according to weather
  const getCardTheme = () => {
    if (current.ptyCode > 0) {
      return 'from-slate-900 via-sky-950 to-indigo-950 border-sky-500/30';
    }
    if (current.skyCode === 4) {
      return 'from-slate-900 via-slate-800 to-zinc-900 border-slate-700';
    }
    if (current.temp >= 28) {
      return 'from-slate-900 via-amber-950/70 to-orange-950 border-amber-500/30';
    }
    return 'from-slate-900 via-sky-900/60 to-indigo-900/80 border-sky-500/20';
  };

  return (
    <div
      className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${getCardTheme()} border p-6 sm:p-8 text-white shadow-2xl shadow-black/40 backdrop-blur-xl transition-all`}
    >
      {/* Decorative ambient background glow */}
      <div className="absolute -right-12 -top-12 w-64 h-64 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -left-12 -bottom-12 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Header Row */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              {location.region || location.name}
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            격자 좌표 (NX: {location.nx}, NY: {location.ny}) • {current.updatedAt} 기준 예보
          </p>
        </div>

        <div className="flex items-center gap-2">
          {isKmaData ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              기상청 단기예보
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-sky-500/20 text-sky-300 border border-sky-500/30">
              글로벌 고해상도 예보
            </span>
          )}
        </div>
      </div>

      {/* Main Temperature & Weather Status Row */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6 items-center my-4">
        {/* Left: Temperature & Status */}
        <div className="flex items-center gap-6">
          <div className="p-3 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md shadow-inner">
            {getWeatherIcon()}
          </div>
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-5xl sm:text-6xl font-black tracking-tight text-white">
                {current.temp}
              </span>
              <span className="text-2xl sm:text-3xl font-light text-sky-300">°C</span>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-lg font-semibold text-slate-200">
                {current.ptyCode > 0 ? `${current.pty} 소식` : current.sky}
              </span>
              <span className="text-xs text-slate-400 bg-white/5 px-2 py-0.5 rounded-md border border-white/10">
                체감 {current.feelsLike}°C
              </span>
            </div>
          </div>
        </div>

        {/* Right: Min / Max Bar */}
        <div className="bg-slate-800/40 border border-white/10 rounded-2xl p-4 backdrop-blur-md flex flex-col justify-center gap-3">
          <div className="flex items-center justify-between text-xs sm:text-sm font-medium">
            <span className="text-slate-400 flex items-center gap-1">
              <Thermometer className="w-4 h-4 text-sky-400" /> 오늘 기온 범주
            </span>
            <span className="text-white font-bold">
              <span className="text-sky-300">{current.minTemp}°C</span>
              <span className="text-slate-500 mx-1.5">/</span>
              <span className="text-rose-300">{current.maxTemp}°C</span>
            </span>
          </div>

          {/* Temperature visual bar */}
          <div className="w-full bg-slate-700/50 rounded-full h-2.5 overflow-hidden flex">
            <div
              className="bg-gradient-to-r from-sky-400 via-emerald-400 to-rose-400 h-full rounded-full transition-all duration-1000"
              style={{ width: '100%' }}
            />
          </div>

          <div className="flex justify-between text-[11px] text-slate-400">
            <span>최저 {current.minTemp}°C</span>
            <span>일교차 {Math.abs(current.maxTemp - current.minTemp)}°C</span>
            <span>최고 {current.maxTemp}°C</span>
          </div>
        </div>
      </div>

      {/* Bottom Metrics Cards Grid */}
      <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-white/10">
        {/* 강수확률 */}
        <div className="bg-slate-800/50 hover:bg-slate-800/70 border border-white/10 rounded-2xl p-3.5 transition-all">
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
            <Umbrella className="w-4 h-4 text-sky-400" />
            <span>강수확률</span>
          </div>
          <div className="text-xl font-bold text-white flex items-baseline gap-1">
            {current.pop} <span className="text-xs font-normal text-slate-400">%</span>
          </div>
        </div>

        {/* 습도 */}
        <div className="bg-slate-800/50 hover:bg-slate-800/70 border border-white/10 rounded-2xl p-3.5 transition-all">
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
            <Droplets className="w-4 h-4 text-cyan-400" />
            <span>현재 습도</span>
          </div>
          <div className="text-xl font-bold text-white flex items-baseline gap-1">
            {current.reh} <span className="text-xs font-normal text-slate-400">%</span>
          </div>
        </div>

        {/* 풍속 */}
        <div className="bg-slate-800/50 hover:bg-slate-800/70 border border-white/10 rounded-2xl p-3.5 transition-all">
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
            <Wind className="w-4 h-4 text-indigo-400" />
            <span>풍속</span>
          </div>
          <div className="text-xl font-bold text-white flex items-baseline gap-1">
            {current.wsd} <span className="text-xs font-normal text-slate-400">m/s</span>
          </div>
        </div>

        {/* 강수형태 */}
        <div className="bg-slate-800/50 hover:bg-slate-800/70 border border-white/10 rounded-2xl p-3.5 transition-all">
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
            <Compass className="w-4 h-4 text-emerald-400" />
            <span>강수 상태</span>
          </div>
          <div className="text-lg font-bold text-white truncate">
            {current.pty || '없음'}
          </div>
        </div>
      </div>
    </div>
  );
};
