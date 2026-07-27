import React from 'react';
import { Sun, Calendar, MapPin, Sparkles } from 'lucide-react';
import { ActiveTab } from '../types';

interface BottomNavProps {
  activeTab: ActiveTab;
  onChangeTab: (tab: ActiveTab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onChangeTab }) => {
  const tabs: { id: ActiveTab; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: '날씨', icon: <Sun className="w-5 h-5" /> },
    { id: 'forecast', label: '예보', icon: <Calendar className="w-5 h-5" /> },
    { id: 'locations', label: '지역', icon: <MapPin className="w-5 h-5" /> },
    { id: 'ai-insights', label: 'AI 케어', icon: <Sparkles className="w-5 h-5" /> },
  ];

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-md">
      <nav className="bg-white/90 backdrop-blur-2xl border border-white/80 shadow-2xl shadow-indigo-950/15 rounded-full p-2 flex items-center justify-around transition-all">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onChangeTab(tab.id)}
              className={`relative flex items-center justify-center transition-all duration-300 ${
                isActive
                  ? 'w-12 h-12 rounded-full bg-gradient-to-tr from-violet-600 via-indigo-600 to-purple-500 text-white shadow-lg shadow-indigo-500/35 scale-105'
                  : 'w-11 h-11 rounded-full text-slate-500 hover:text-slate-800 hover:bg-slate-100/70'
              }`}
              title={tab.label}
            >
              {tab.icon}
              {isActive && (
                <span className="absolute -top-1 right-0 flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-indigo-500" />
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
};
