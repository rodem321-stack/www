import React from 'react';
import { AlertCircle, RefreshCw, MapPin } from 'lucide-react';

interface ErrorMessageProps {
  message: string;
  onRetry: () => void;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, onRetry }) => {
  return (
    <div className="bg-slate-900/90 border border-rose-500/30 rounded-3xl p-8 text-center text-white shadow-2xl backdrop-blur-xl max-w-lg mx-auto my-8">
      <div className="w-14 h-14 bg-rose-500/20 rounded-2xl border border-rose-500/30 flex items-center justify-center mx-auto mb-4 text-rose-400">
        <AlertCircle className="w-8 h-8" />
      </div>

      <h3 className="text-xl font-bold text-white mb-2">날씨 정보를 가져올 수 없습니다</h3>
      <p className="text-sm text-slate-300 leading-relaxed mb-6">{message}</p>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={onRetry}
          className="px-5 py-3 bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-medium text-sm rounded-xl shadow-lg flex items-center gap-2 transition-all active:scale-95"
        >
          <RefreshCw className="w-4 h-4" />
          <span>다시 시도</span>
        </button>

        <button
          onClick={() => window.location.reload()}
          className="px-5 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium text-sm rounded-xl border border-slate-700 flex items-center gap-2 transition-all"
        >
          <MapPin className="w-4 h-4" />
          <span>초기 화면으로 이동</span>
        </button>
      </div>
    </div>
  );
};
