import React from 'react';
import { NavTab } from '../types';

interface BottomNavProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
  const tabs: { id: NavTab; label: string; icon: string }[] = [
    { id: 'hub', label: 'HUB', icon: 'dashboard' },
    { id: 'builds', label: 'BUILDS', icon: 'terminal' },
    { id: 'stack', label: 'STACK', icon: 'layers' },
    { id: 'log', label: 'LOG', icon: 'history_edu' },
  ];

  return (
    <nav className="fixed bottom-0 w-full z-50 bg-[#1c2b3c]/90 backdrop-blur-xl pb-safe border-t border-white/10 shadow-[0_-4px_20px_rgba(0,0,0,0.4)]">
      <div className="flex justify-around items-center h-16 max-w-[600px] mx-auto">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center justify-center min-w-[56px] min-h-[44px] transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'text-[#00dbe9] drop-shadow-[0_0_8px_rgba(0,219,233,0.5)] scale-105'
                  : 'text-[#b9cacb] hover:text-[#dbfcff]'
              }`}
            >
              <span className="material-symbols-outlined text-[22px]">{tab.icon}</span>
              <span className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-widest font-medium mt-0.5">
                {tab.label}
              </span>
              {isActive && (
                <span className="w-1.5 h-1.5 rounded-full bg-[#00dbe9] mt-0.5 animate-pulse"></span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
