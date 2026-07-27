import React from 'react';
import { Sparkles, Shirt, ShieldAlert, Quote, Smile, ThumbsUp } from 'lucide-react';
import { AICasterAnalysis } from '../types';

interface AICasterCardProps {
  aiCaster: AICasterAnalysis;
  locationName: string;
}

export const AICasterCard: React.FC<AICasterCardProps> = ({ aiCaster, locationName }) => {
  const getComfortBadge = (score: number) => {
    if (score >= 80) return { label: '매우 쾌적 🌿', color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' };
    if (score >= 60) return { label: '보통 / 무난 🙂', color: 'bg-sky-500/20 text-sky-300 border-sky-500/30' };
    if (score >= 40) return { label: '대비 필요 ☂️', color: 'bg-amber-500/20 text-amber-300 border-amber-500/30' };
    return { label: '주의 필요 ⚠️', color: 'bg-rose-500/20 text-rose-300 border-rose-500/30' };
  };

  const comfortInfo = getComfortBadge(aiCaster.comfortIndex || 85);

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950/70 to-slate-900 border border-indigo-500/30 p-6 sm:p-8 text-white shadow-2xl shadow-indigo-950/40 backdrop-blur-xl">
      {/* Sparkle decorative background */}
      <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
        <Sparkles className="w-48 h-48 text-indigo-300" />
      </div>

      {/* Header Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-5 border-b border-indigo-500/20">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="p-3 bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 rounded-2xl shadow-lg shadow-purple-500/30 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white animate-pulse" />
            </div>
            <span className="absolute -bottom-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-pink-500"></span>
            </span>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl sm:text-2xl font-black tracking-tight bg-gradient-to-r from-white via-indigo-100 to-purple-200 bg-clip-text text-transparent">
                Gemini AI 기상 캐스터
              </h3>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                LIVE AI
              </span>
            </div>
            <p className="text-xs text-slate-400">{locationName} 맞춤형 라이프스타일 코칭</p>
          </div>
        </div>

        {/* Comfort Index Meter */}
        <div className="flex items-center gap-2 bg-slate-800/60 px-3.5 py-2 rounded-2xl border border-indigo-500/20">
          <Smile className="w-4 h-4 text-purple-400" />
          <div className="text-right">
            <div className="text-[10px] text-slate-400">외출 쾌적도</div>
            <div className="text-xs font-bold text-indigo-200">
              {aiCaster.comfortIndex || 85}점{' '}
              <span className={`inline-block ml-1 px-1.5 py-0.2 rounded text-[10px] ${comfortInfo.color}`}>
                {comfortInfo.label}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 1. Witty Summary Quote Bubble (한 줄 총평) */}
      <div className="relative mb-6">
        <div className="bg-gradient-to-r from-indigo-900/40 to-purple-900/40 border border-indigo-500/30 rounded-2xl p-4 sm:p-5 relative shadow-inner">
          <Quote className="w-6 h-6 text-indigo-400/40 absolute top-3 left-3 -scale-x-100" />
          <p className="text-base sm:text-lg font-bold text-indigo-100 pl-6 sm:pl-8 leading-relaxed">
            "{aiCaster.wittySummary}"
          </p>
        </div>
      </div>

      {/* 2. Clothing & Outing Tips Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Recommended Outfit (추천 옷차림) */}
        <div className="bg-slate-800/60 hover:bg-slate-800/80 border border-indigo-500/20 rounded-2xl p-5 transition-all flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-indigo-300 font-bold text-sm mb-2.5">
              <div className="p-1.5 bg-indigo-500/20 rounded-lg text-indigo-300">
                <Shirt className="w-4 h-4" />
              </div>
              <span>오늘 맞춤 옷차림</span>
            </div>
            <p className="text-sm text-slate-200 leading-relaxed font-medium">
              {aiCaster.clothingAdvice}
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-700/50 flex items-center gap-1.5 text-xs text-indigo-300/80">
            <ThumbsUp className="w-3.5 h-3.5" />
            <span>기온 및 일교차 기반 코디 추천</span>
          </div>
        </div>

        {/* Outing Tips & Cautions (외출 팁 & 주의사항) */}
        <div className="bg-slate-800/60 hover:bg-slate-800/80 border border-purple-500/20 rounded-2xl p-5 transition-all flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-purple-300 font-bold text-sm mb-2.5">
              <div className="p-1.5 bg-purple-500/20 rounded-lg text-purple-300">
                <ShieldAlert className="w-4 h-4" />
              </div>
              <span>외출 시 주의사항 & 팁</span>
            </div>
            <p className="text-sm text-slate-200 leading-relaxed font-medium">
              {aiCaster.outingTips}
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-700/50 flex items-center gap-1.5 text-xs text-purple-300/80">
            <Sparkles className="w-3.5 h-3.5" />
            <span>우산, 강수, 자외선, 바람 종합 대비</span>
          </div>
        </div>
      </div>

      {/* Keywords Chips */}
      {aiCaster.keyKeywords && aiCaster.keyKeywords.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 mt-5 pt-4 border-t border-indigo-500/20">
          <span className="text-xs text-slate-400 font-medium mr-1">AI 핵심 키워드:</span>
          {aiCaster.keyKeywords.map((kw, i) => (
            <span
              key={i}
              className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-indigo-500/10 text-indigo-300 border border-indigo-500/20"
            >
              #{kw}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};
