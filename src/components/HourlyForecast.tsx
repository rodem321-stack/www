import React from 'react';
import {
  Sun,
  CloudSun,
  Cloud,
  CloudRain,
  CloudSnow,
  Umbrella,
  Wind,
  Clock,
} from 'lucide-react';
import { HourlyForecastItem } from '../types';

interface HourlyForecastProps {
  hourly: HourlyForecastItem[];
}

export const HourlyForecast: React.FC<HourlyForecastProps> = ({ hourly }) => {
  const getIcon = (item: HourlyForecastItem) => {
    if (item.ptyCode === 1 || item.ptyCode === 4) {
      return <CloudRain className="w-7 h-7 text-sky-400" />;
    }
    if (item.ptyCode === 2 || item.ptyCode === 3) {
      return <CloudSnow className="w-7 h-7 text-indigo-300" />;
    }
    if (item.skyCode === 4) {
      return <Cloud className="w-7 h-7 text-slate-300" />;
    }
    if (item.skyCode === 3) {
      return <CloudSun className="w-7 h-7 text-amber-300" />;
    }
    return <Sun className="w-7 h-7 text-amber-400" />;
  };

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 text-white backdrop-blur-xl shadow-xl">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-sky-500/10 rounded-xl text-sky-400">
            <Clock className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-white">시간대별 예보</h3>
        </div>
        <span className="text-xs text-slate-400">24시간 예보 흐름</span>
      </div>

      {/* Scrollable Hourly Row */}
      <div className="flex items-center gap-3 overflow-x-auto pb-3 pt-1 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-slate-800/40">
        {hourly.slice(0, 16).map((item, index) => {
          const isNow = index === 0;
          return (
            <div
              key={`${item.date}_${item.time}_${index}`}
              className={`flex-shrink-0 w-24 sm:w-28 rounded-2xl p-3.5 text-center transition-all flex flex-col items-center justify-between gap-2 border ${
                isNow
                  ? 'bg-gradient-to-b from-sky-500/20 to-indigo-600/20 border-sky-500/50 shadow-lg shadow-sky-500/10 scale-105'
                  : 'bg-slate-800/50 hover:bg-slate-800 border-slate-700/60'
              }`}
            >
              <div className="text-xs font-semibold text-slate-300">
                {isNow ? (
                  <span className="text-sky-400 font-bold">지금</span>
                ) : (
                  item.time
                )}
              </div>

              <div className="my-1 my-auto flex items-center justify-center">
                {getIcon(item)}
              </div>

              <div className="text-lg font-extrabold text-white">
                {Math.round(item.temp)}°C
              </div>

              {/* Rain prob badge */}
              <div
                className={`w-full text-[11px] font-medium py-0.5 rounded-md flex items-center justify-center gap-1 ${
                  item.pop >= 40
                    ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30 font-bold'
                    : 'text-slate-400 bg-slate-800/80'
                }`}
              >
                <Umbrella className="w-3 h-3" />
                <span>{item.pop}%</span>
              </div>

              {/* Wind speed */}
              <div className="text-[10px] text-slate-400 flex items-center gap-0.5">
                <Wind className="w-2.5 h-2.5" />
                <span>{item.wsd}m/s</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
