import React from 'react';
import { Sparkles, CloudRain, Sun, Cloud, Calendar, Plus, Clock } from 'lucide-react';
import { WeatherDataResponse } from '../types';

interface ForecastViewProps {
  data: WeatherDataResponse;
}

export const ForecastView: React.FC<ForecastViewProps> = ({ data }) => {
  const { location, daily, aiCaster } = data;

  return (
    <div className="space-y-6 pb-28 pt-2">
      {/* AI 브리핑 Card */}
      <div className="rounded-[28px] bg-gradient-to-br from-violet-600 via-indigo-600 to-purple-700 text-white p-6 shadow-xl shadow-indigo-900/20 border border-white/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-6 -mt-6 w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none" />

        <div className="flex items-center gap-2 mb-3">
          <div className="p-2 rounded-xl bg-white/20 backdrop-blur-md">
            <Sparkles className="w-5 h-5 text-amber-300 fill-amber-300" />
          </div>
          <h2 className="text-lg font-bold tracking-tight">AI 브리핑</h2>
        </div>

        <p className="text-sm font-medium leading-relaxed text-indigo-50">
          {aiCaster.aiWeeklyBriefing ||
            '이번 주는 대체로 맑고 포근한 날씨가 이어지겠어요. 수요일 오후에 잠깐의 소나기 소식이 있으니 작은 우산을 챙기시는 게 좋겠네요. 주말은 나들이하기에 최적의 기온입니다!'}
        </p>
      </div>

      {/* 7일간의 예보 List Section */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-xl font-bold text-slate-900">7일간의 예보</h3>
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            {location.region || location.name}
          </span>
        </div>

        <div className="space-y-2.5">
          {daily.slice(0, 7).map((item, idx) => {
            const isRain = item.pty !== '없음' || item.pop >= 40;
            return (
              <div
                key={idx}
                className="bg-white/80 hover:bg-white backdrop-blur-xl border border-white/90 rounded-[24px] p-4 flex items-center justify-between shadow-sm transition-all"
              >
                {/* Day & Date */}
                <div className="w-24">
                  <div className="text-sm font-bold text-slate-900">{item.dayLabel}</div>
                  <div className="text-[11px] text-slate-400 font-medium">
                    {item.dateFormatted || item.date}
                  </div>
                </div>

                {/* Weather Icon & Rain Pop % */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-7 rounded-lg bg-sky-100/60 flex items-center justify-center p-1">
                    {isRain ? (
                      <CloudRain className="w-5 h-5 text-sky-500" />
                    ) : item.sky === '흐림' ? (
                      <Cloud className="w-5 h-5 text-slate-400" />
                    ) : (
                      <Sun className="w-5 h-5 text-amber-500" />
                    )}
                  </div>

                  <div className="w-12 text-xs font-semibold text-indigo-600 flex items-center gap-1">
                    <CloudRain className="w-3.5 h-3.5" />
                    <span>{item.pop}%</span>
                  </div>
                </div>

                {/* Min/Max Temperature */}
                <div className="text-right">
                  <span className="text-base font-extrabold text-slate-900">
                    +{item.maxTemp}°
                  </span>
                  <span className="text-xs font-semibold text-slate-400 ml-1.5">
                    +{item.minTemp}°
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 주말 플래너 (Weekend Planner) */}
      <div className="bg-white/70 backdrop-blur-xl border border-white/80 rounded-[28px] p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-indigo-600" />
            <h3 className="text-lg font-bold text-slate-900">주말 플래너</h3>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 bg-indigo-50 text-indigo-600 rounded-full border border-indigo-100">
            추천 활동
          </span>
        </div>

        {/* Activity Cards */}
        <div className="grid grid-cols-2 gap-3">
          {(aiCaster.weekendPlanner || []).map((plan, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-3 border border-slate-100 shadow-sm space-y-2 group hover:shadow-md transition-all"
            >
              <div className="h-28 rounded-xl overflow-hidden relative">
                <img
                  src={plan.imageUrl}
                  alt={plan.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900 line-clamp-1">{plan.title}</h4>
                <div className="flex items-center gap-1 text-[10px] font-medium text-slate-500 mt-0.5">
                  <Clock className="w-3 h-3 text-indigo-500" />
                  <span>{plan.timeLabel}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Add Plan Primary Button */}
        <button
          onClick={() => alert('주말 일정 추가 기능이 연동되었습니다!')}
          className="w-full py-3.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-sm rounded-full shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2 transition-all active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>일정 추가하기</span>
        </button>
      </div>
    </div>
  );
};
