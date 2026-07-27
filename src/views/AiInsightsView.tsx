import React from 'react';
import {
  Sparkles,
  Wind,
  Sun,
  Leaf,
  Gauge,
  Activity,
  Footprints,
  Coffee,
  Car,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { WeatherDataResponse } from '../types';

interface AiInsightsViewProps {
  data: WeatherDataResponse;
}

export const AiInsightsView: React.FC<AiInsightsViewProps> = ({ data }) => {
  const { current, aiCaster } = data;

  const getActivityIcon = (iconType: string) => {
    switch (iconType) {
      case 'jogging':
        return <Footprints className="w-5 h-5 text-indigo-600" />;
      case 'tea':
        return <Coffee className="w-5 h-5 text-amber-600" />;
      case 'drive':
        return <Car className="w-5 h-5 text-sky-600" />;
      default:
        return <Activity className="w-5 h-5 text-purple-600" />;
    }
  };

  return (
    <div className="space-y-6 pb-28 pt-2">
      {/* AI PREDICTION CARE Banner Card */}
      <div className="rounded-[28px] bg-gradient-to-br from-violet-600 via-indigo-600 to-purple-700 text-white p-6 shadow-xl shadow-indigo-900/20 border border-white/20 relative overflow-hidden space-y-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-white/20 backdrop-blur-md">
            <Sparkles className="w-5 h-5 text-amber-300 fill-amber-300" />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-200">
            AI 맞춤 기상 케어
          </span>
        </div>

        <div>
          <h2 className="text-2xl font-black tracking-tight mb-2">
            "{aiCaster.aiPredictionCareTitle || '오늘은 자외선이 강해요'}"
          </h2>
          <p className="text-sm font-medium leading-relaxed text-indigo-100">
            {aiCaster.aiPredictionCareBody ||
              '오후 2시경 자외선 지수가 \'매우 높음\' 단계까지 올라갑니다. 장시간 야외 활동 시 수분을 자주 섭취하고 챙이 넓은 모자를 챙기세요.'}
          </p>
        </div>

        {/* Advice Chips */}
        <div className="flex flex-wrap gap-2 pt-1">
          {(aiCaster.aiPredictionCareChips || ['자외선 차단제 필수', '수분 섭취 권장']).map((chip, idx) => (
            <span
              key={idx}
              className="px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-xs font-bold text-white shadow-sm flex items-center gap-1.5"
            >
              <Sun className="w-3.5 h-3.5 text-amber-300" />
              <span>{chip}</span>
            </span>
          ))}
        </div>
      </div>

      {/* 2x2 Environmental Indicators Grid */}
      <div className="grid grid-cols-2 gap-4">
        {/* AQI Circle Gauge */}
        <div className="bg-white/80 backdrop-blur-xl border border-white/90 rounded-[28px] p-5 shadow-sm space-y-3 flex flex-col items-center text-center">
          <div className="flex items-center justify-between w-full text-xs font-bold text-slate-500">
            <Wind className="w-4 h-4 text-emerald-500" />
            <span className="text-teal-600">AQI</span>
          </div>

          <div className="relative w-20 h-20 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-slate-200"
                strokeWidth="3"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-teal-500"
                strokeDasharray="35, 100"
                strokeWidth="3"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xl font-extrabold text-slate-900">{current.aqi}</span>
              <span className="text-[10px] font-bold text-teal-600">{current.aqiLabel}</span>
            </div>
          </div>

          <p className="text-[11px] text-slate-500 leading-snug font-medium">
            미세먼지 농도가 낮아 산책하기 좋습니다.
          </p>
        </div>

        {/* UV Index Bar Card */}
        <div className="bg-white/80 backdrop-blur-xl border border-white/90 rounded-[28px] p-5 shadow-sm space-y-3 flex flex-col justify-between">
          <div className="flex items-center justify-between w-full text-xs font-bold text-slate-500">
            <Sun className="w-4 h-4 text-amber-500" />
            <span className="text-amber-600">UV</span>
          </div>

          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-slate-900">{current.uvIndex}</span>
              <span className="text-xs font-bold text-rose-500">{current.uvLabel}</span>
            </div>

            <div className="w-full bg-slate-200 rounded-full h-2 my-2 overflow-hidden">
              <div
                className="bg-gradient-to-r from-amber-400 to-rose-500 h-full rounded-full"
                style={{ width: `${Math.min(100, (current.uvIndex / 10) * 100)}%` }}
              />
            </div>
          </div>

          <p className="text-[11px] text-slate-500 leading-snug font-medium">
            10분 내 피부 화상 위험이 있습니다.
          </p>
        </div>

        {/* Pollen Count / 꽃가루 농도 */}
        <div className="bg-white/80 backdrop-blur-xl border border-white/90 rounded-[28px] p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <Leaf className="w-4 h-4 text-emerald-500" />
            <span className="text-emerald-600">꽃가루 농도</span>
          </div>

          <div className="text-2xl font-black text-slate-900">{current.pollenLevel}</div>

          <div className="flex gap-1.5">
            <div className="h-2 flex-1 rounded-full bg-emerald-500" />
            <div className="h-2 flex-1 rounded-full bg-slate-200" />
            <div className="h-2 flex-1 rounded-full bg-slate-200" />
            <div className="h-2 flex-1 rounded-full bg-slate-200" />
          </div>
        </div>

        {/* Air Pressure / 기압 */}
        <div className="bg-white/80 backdrop-blur-xl border border-white/90 rounded-[28px] p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <Gauge className="w-4 h-4 text-indigo-500" />
            <span>기압</span>
          </div>

          <div>
            <div className="text-2xl font-black text-slate-900">
              {current.pressure} <span className="text-xs font-bold text-slate-400">hPa</span>
            </div>
            <div className="text-xs font-bold text-indigo-600 mt-1 flex items-center gap-1">
              <span>→ 안정적</span>
            </div>
          </div>
        </div>
      </div>

      {/* 오늘의 활동 추천 List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-xl font-bold text-slate-900">오늘의 활동 추천</h3>
          <span className="text-xs font-bold text-indigo-600 hover:underline cursor-pointer">
            전체 보기
          </span>
        </div>

        <div className="space-y-2.5">
          {(aiCaster.recommendedActivities || []).map((act) => {
            const isGood = act.statusTag === '적합' || act.statusTag === '추천';
            return (
              <div
                key={act.id}
                className="bg-white/80 hover:bg-white backdrop-blur-xl border border-white/90 rounded-[24px] p-4 flex items-center justify-between shadow-sm transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center">
                    {getActivityIcon(act.iconType)}
                  </div>

                  <div>
                    <h4 className="text-base font-bold text-slate-900">{act.title}</h4>
                    <p className="text-xs text-slate-500 font-medium leading-snug">
                      <span className="font-semibold text-slate-700">{act.timeSlot}</span> |{' '}
                      {act.description}
                    </p>
                  </div>
                </div>

                <span
                  className={`px-3 py-1 rounded-full text-xs font-extrabold shadow-xs ${
                    isGood
                      ? 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                      : 'bg-amber-100 text-amber-700 border border-amber-200'
                  }`}
                >
                  {act.statusTag}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
