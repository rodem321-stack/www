import React from 'react';
import { CloudSun, Search } from 'lucide-react';
import { ActiveTab } from '../types';

interface HeaderProps {
  title: string;
  activeTab: ActiveTab;
  onOpenSearch: () => void;
}

export const Header: React.FC<HeaderProps> = ({ title, onOpenSearch }) => {
  return (
    <header className="w-full pt-4 pb-2 px-6 flex items-center justify-between sticky top-0 z-30 bg-slate-50/80 backdrop-blur-md">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-400 via-indigo-500 to-purple-500 p-0.5 shadow-md shadow-indigo-500/15 flex items-center justify-center">
          <div className="w-full h-full bg-white/90 rounded-[14px] flex items-center justify-center">
            <CloudSun className="w-6 h-6 text-indigo-600" />
          </div>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 font-sans">
          {title}
        </h1>
      </div>

      <button
        onClick={onOpenSearch}
        className="w-10 h-10 rounded-full bg-white/80 border border-slate-200/80 shadow-sm hover:bg-slate-100 flex items-center justify-center text-slate-700 transition-all active:scale-95"
        title="지역 검색"
      >
        <Search className="w-5 h-5" />
      </button>
    </header>
  );
};
