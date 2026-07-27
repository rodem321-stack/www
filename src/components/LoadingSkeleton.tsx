import React from 'react';
import { CloudSun, Sparkles } from 'lucide-react';

export const LoadingSkeleton: React.FC = () => {
  return (
    <div className="w-full space-y-6 animate-pulse">
      {/* Hero Weather Card Skeleton */}
      <div className="rounded-3xl bg-slate-900/90 border border-slate-800 p-8 text-white relative overflow-hidden">
        <div className="flex items-center justify-between mb-6">
          <div className="h-7 w-48 bg-slate-800 rounded-xl" />
          <div className="h-6 w-28 bg-slate-800 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-4 items-center">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 bg-slate-800 rounded-2xl flex items-center justify-center">
              <CloudSun className="w-10 h-10 text-slate-600 animate-spin-slow" />
            </div>
            <div className="space-y-3">
              <div className="h-12 w-32 bg-slate-800 rounded-xl" />
              <div className="h-5 w-24 bg-slate-800 rounded-lg" />
            </div>
          </div>

          <div className="bg-slate-800/40 rounded-2xl p-4 space-y-3 border border-slate-800">
            <div className="h-4 w-full bg-slate-800 rounded-md" />
            <div className="h-3 w-full bg-slate-800 rounded-full" />
            <div className="h-3 w-3/4 bg-slate-800 rounded-md" />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-slate-800">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-16 bg-slate-800/60 rounded-2xl p-3" />
          ))}
        </div>
      </div>

      {/* AI Caster Skeleton */}
      <div className="rounded-3xl bg-slate-900/90 border border-slate-800 p-8 space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-purple-500/20 rounded-2xl">
            <Sparkles className="w-6 h-6 text-purple-400 animate-spin" />
          </div>
          <div className="space-y-2">
            <div className="h-5 w-48 bg-slate-800 rounded-lg" />
            <div className="h-3 w-32 bg-slate-800 rounded-md" />
          </div>
        </div>

        <div className="h-16 bg-slate-800/80 rounded-2xl" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="h-28 bg-slate-800/60 rounded-2xl" />
          <div className="h-28 bg-slate-800/60 rounded-2xl" />
        </div>
      </div>

      <div className="text-center text-xs text-sky-400 flex items-center justify-center gap-2 py-2">
        <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
        기상청 API 단기예보 수신 및 Gemini AI 라이프스타일 분석 진행 중...
      </div>
    </div>
  );
};
