import React from 'react';
import { Calendar, Sun, CloudSun, Cloud, CloudRain, Umbrella } from 'lucide-react';
import { DailyForecastItem } from '../types';

interface DailyForecastProps {
  daily: DailyForecastItem[];
}

export const DailyForecast: React.FC<DailyForecastProps> = ({ daily }) => {
  const getDailyIcon = (item: DailyForecastItem) => {
    if (item.pty !== '없음' || item.pop >= 50) {
      return <CloudRain className="w-6 h-6 text-sky-400" />;
    }
    if (item.sky === '흐림') {
      return <Cloud className="w-6 h-6 text-slate-300" />;
    }
    if (item.sky === '구름많음') {
      return <CloudSun className="w-6 h-6 text-amber-300" />;
    }
    return <Sun className="w-6 h-6 text-amber-400" />;
  };

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 text-white backdrop-blur-xl shadow-xl">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-indigo-500/10 rounded-xl text-indigo-400">
            <Calendar className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-white">단기 3일 예보</h3>
        </div>
        <span className="text-xs text-slate-400">오늘 • 내일 • 모레</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {daily.map((item, i) => (
          <div
            key={item.date || i}
            className="bg-slate-800/50 hover:bg-slate-800 border border-slate-700/60 rounded-2xl p-4 flex items-center justify-between transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-slate-700/40 rounded-xl">{getDailyIcon(item)}</div>
              <div>
                <div className="text-sm font-bold text-white">{item.dayLabel}</div>
                <div className="text-xs text-slate-400 mt-0.5">
                  {item.pty !== '없음' ? item.pty : item.sky}
                </div>
              </div>
            </div>

            <div className="text-right">
              <div className="text-sm font-bold">
                <span className="text-sky-300">{item.minTemp}°</span>
                <span className="text-slate-500 mx-1">/</span>
                <span className="text-rose-300">{item.maxTemp}°</span>
              </div>
              <div className="flex items-center justify-end gap-1 text-[11px] text-sky-400 mt-0.5 font-medium">
                <Umbrella className="w-3 h-3" />
                <span>{item.pop}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
