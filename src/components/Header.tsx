import React from 'react';
import { LOGO_URL } from '../data/portfolioData';
import { NavTab } from '../types';

interface HeaderProps {
  activeTab: NavTab;
  onOpenTeamModal: () => void;
  onOpenContactModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, onOpenTeamModal, onOpenContactModal }) => {
  const getTabTitle = () => {
    switch (activeTab) {
      case 'hub':
        return 'Dashboard';
      case 'builds':
        return 'Featured Builds';
      case 'stack':
        return 'Tech Stack & Skills';
      case 'log':
        return 'System Logs & Metrics';
      default:
        return 'Dashboard';
    }
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-[#122131]/85 backdrop-blur-xl pt-safe shadow-[0_1px_12px_rgba(0,0,0,0.3)] border-b border-white/5 transition-all">
      <div className="h-16 px-4 md:px-8 max-w-[1200px] mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img 
            src={LOGO_URL} 
            alt="RPL Tech Logo" 
            className="h-8 w-auto object-contain hover:scale-105 transition-transform cursor-pointer"
            onClick={onOpenTeamModal}
          />
          <span className="font-['Montserrat'] font-bold text-lg md:text-xl tracking-tight text-[#dbfcff] drop-shadow-[0_0_8px_rgba(0,219,233,0.3)]">
            {getTabTitle()}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onOpenContactModal}
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1c2b3c] border border-[#00dbe9]/30 text-xs text-[#dbfcff] hover:bg-[#00dbe9]/20 transition-all cursor-pointer"
          >
            <span className="w-2 h-2 rounded-full bg-[#00dbe9] animate-ping"></span>
            <span>Init Connection</span>
          </button>

          <button
            onClick={onOpenTeamModal}
            className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#00dbe9] to-[#ebb2ff] p-[1.5px] cursor-pointer hover:shadow-[0_0_15px_rgba(0,219,233,0.4)] transition-all"
            title="Team Members & Profile"
          >
            <div className="w-full h-full rounded-full bg-[#051424] flex items-center justify-center text-[#dbfcff]">
              <span className="material-symbols-outlined text-[18px]">person</span>
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};
