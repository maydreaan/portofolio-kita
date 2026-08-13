import React, { useState } from 'react';
import { TECH_STACK } from '../data/portfolioData';
import { TechStackItem } from '../types';

interface TechStackPreviewProps {
  onSelectStack?: (item: TechStackItem) => void;
}

export const TechStackPreview: React.FC<TechStackPreviewProps> = ({ onSelectStack }) => {
  const [activeItem, setActiveItem] = useState<TechStackItem | null>(null);

  const handleCardClick = (item: TechStackItem) => {
    setActiveItem(item);
    if (onSelectStack) {
      onSelectStack(item);
    }
  };

  return (
    <section className="w-full py-12 px-4 bg-[#010f1f]/50 border-y border-white/5">
      <div className="max-w-[1200px] mx-auto flex flex-col gap-8">
        <div className="text-center">
          <h2 className="font-['Montserrat'] text-xl sm:text-2xl font-bold text-[#d4e4fa] tracking-tight">
            Tech Stack &amp; Skills
          </h2>
          <p className="font-['Inter'] text-xs sm:text-sm text-[#b9cacb] mt-1">
            Teknologi dan kerangka kerja yang kami gunakan untuk membangun aplikasi skala produksi.
          </p>
        </div>

        {/* Stack Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {TECH_STACK.map((item) => {
            const isSelected = activeItem?.id === item.id;
            return (
              <div
                key={item.id}
                onClick={() => handleCardClick(item)}
                className={`flex flex-col items-center justify-center p-5 rounded-xl bg-[#122131]/80 border transition-all duration-300 cursor-pointer group ${
                  isSelected
                    ? 'border-[#00dbe9] bg-[#1c2b3c] shadow-[0_0_15px_rgba(0,219,233,0.25)] scale-105'
                    : 'border-white/5 hover:border-[#00dbe9]/40 hover:bg-[#1c2b3c]'
                }`}
              >
                <span className={`material-symbols-outlined text-3xl mb-2 transition-colors ${
                  isSelected ? 'text-[#00dbe9]' : 'text-[#b9cacb] group-hover:text-[#00dbe9]'
                }`}>
                  {item.icon}
                </span>
                <span className="font-['JetBrains_Mono'] text-xs font-semibold text-[#d4e4fa] text-center">
                  {item.name}
                </span>
                <span className="text-[10px] text-[#b9cacb] mt-1 font-['JetBrains_Mono']">
                  {item.experience}
                </span>
              </div>
            );
          })}
        </div>

        {/* Selected Stack Inspector Modal / Banner */}
        {activeItem && (
          <div className="glass-card rounded-xl p-5 border border-[#00dbe9]/40 bg-[#122131] transition-all animate-fadeIn">
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-2xl text-[#00dbe9]">{activeItem.icon}</span>
                <div>
                  <h4 className="font-['Montserrat'] text-base font-bold text-[#dbfcff]">
                    {activeItem.name} <span className="text-xs text-[#00dbe9] font-mono">({activeItem.proficiency}% Proficiency)</span>
                  </h4>
                  <p className="text-xs text-[#b9cacb]">{activeItem.desc}</p>
                </div>
              </div>
              <button
                onClick={() => setActiveItem(null)}
                className="text-[#b9cacb] hover:text-[#dbfcff] text-xs font-mono px-2 py-1 bg-[#1c2b3c] rounded"
              >
                ✕ Close
              </button>
            </div>
            <div className="mt-2 bg-[#051424] p-3 rounded-lg border border-white/5 font-['JetBrains_Mono'] text-xs text-[#00dbe9] overflow-x-auto">
              <pre>{activeItem.codeExample}</pre>
            </div>
          </div>
        )}

        {/* Category Pills */}
        <div className="flex flex-wrap justify-center gap-2 mt-1">
          <span className="px-4 py-1.5 rounded-full bg-[#00dbe9]/10 border border-[#00dbe9]/20 font-['JetBrains_Mono'] text-xs text-[#00dbe9]">
            Web Development
          </span>
          <span className="px-4 py-1.5 rounded-full bg-[#ebb2ff]/10 border border-[#ebb2ff]/20 font-['JetBrains_Mono'] text-xs text-[#ebb2ff]">
            Backend Logic
          </span>
          <span className="px-4 py-1.5 rounded-full bg-[#f8f4f7]/10 border border-[#c8c6c8]/20 font-['JetBrains_Mono'] text-xs text-[#c8c6c8]">
            UI/UX Basics
          </span>
          <span className="px-4 py-1.5 rounded-full bg-[#00dbe9]/10 border border-[#00dbe9]/20 font-['JetBrains_Mono'] text-xs text-[#00dbe9]">
            Bootstrap
          </span>
        </div>
      </div>
    </section>
  );
};
