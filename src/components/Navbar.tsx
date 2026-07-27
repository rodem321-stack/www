import React from 'react';
import { CloudSun, Sparkles, RefreshCw } from 'lucide-react';

interface NavbarProps {
  onRefresh: () => void;
  isLoading: boolean;
  isKmaData?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ onRefresh, isLoading, isKmaData }) => {
  return (
    <header className="w-full bg-slate-900/80 backdrop-blur-md border-b border-slate-800 sticky top-0 z-40 text-white">
      <div className="max-w-5xl mx-auto px-4 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-gradient-to-tr from-sky-500 to-indigo-600 rounded-2xl shadow-lg shadow-sky-500/20 flex items-center justify-center">
            <CloudSun className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg sm:text-xl font-bold tracking-tight bg-gradient-to-r from-white via-sky-100 to-sky-300 bg-clip-text text-transparent">
                스마트 날씨 & AI 캐스터
              </h1>
              <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                <Sparkles className="w-3 h-3" /> Gemini 3.6
              </span>
            </div>
            <p className="text-xs text-slate-400">기상청 단기예보 × AI 맞춤 생활 날씨</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {isKmaData !== undefined && (
            <span
              className={`hidden md:inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg border font-medium ${
                isKmaData
                  ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                  : 'bg-amber-500/10 text-amber-300 border-amber-500/30'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${isKmaData ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
              {isKmaData ? '기상청 공공 API' : '글로벌 예보'}
            </span>
          )}

          <button
            onClick={onRefresh}
            disabled={isLoading}
            title="날씨 새로고침"
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all disabled:opacity-50 active:scale-95 border border-slate-700"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin text-sky-400' : ''}`} />
          </button>
        </div>
      </div>
    </header>
  );
};
