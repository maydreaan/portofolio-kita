import React from 'react';
import { DEV_HERO_ARTWORK } from '../data/portfolioData';

interface HeroSectionProps {
  onViewBuilds: () => void;
  onOpenContact: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onViewBuilds, onOpenContact }) => {
  return (
    <section className="relative flex flex-col items-center justify-center w-full pt-8 pb-12 overflow-hidden">
      {/* Ambient Background Glow Effects */}
      <div className="absolute inset-0 pointer-events-none opacity-40 overflow-hidden">
        <div className="absolute top-10 left-1/4 w-72 h-72 bg-[#00f0ff] rounded-full mix-blend-screen filter blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-[#b600f8] rounded-full mix-blend-screen filter blur-[150px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 flex flex-col items-center text-center gap-6 w-full max-w-[900px] mx-auto px-4">
        {/* Subsystem Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#122131]/80 border border-[#00dbe9]/30 backdrop-blur-md shadow-[0_0_15px_rgba(0,219,233,0.15)]">
          <span className="w-2 h-2 rounded-full bg-[#00dbe9] animate-ping"></span>
          <span className="font-['JetBrains_Mono'] text-xs text-[#00dbe9] font-medium tracking-wide">Siswa RPL SMK</span>
        </div>

        {/* Headline */}
        <h1 className="font-['Montserrat'] text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.15] tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-[#dbfcff] via-[#d4e4fa] to-[#ebb2ff] drop-shadow-sm">
          Azzaria, Maydreaan<br />&amp; Iving
        </h1>

        {/* Description */}
        <p className="font-['Inter'] text-sm sm:text-base text-[#b9cacb] max-w-lg mx-auto leading-relaxed">
          Tiga developer muda yang siap meretas masa depan. Berfokus pada Web Development, Programming, dan Solusi Teknologi Inovatif.
        </p>

        {/* Hero Artwork Container */}
        <div className="w-full aspect-[4/3] max-w-[650px] rounded-2xl overflow-hidden shadow-2xl shadow-[#00dbe9]/20 relative group border border-[#273647] my-2 transition-transform duration-500 hover:border-[#00dbe9]/50">
          <div className="absolute inset-0 bg-gradient-to-t from-[#051424] via-transparent to-transparent z-10 pointer-events-none"></div>
          <img 
            src={DEV_HERO_ARTWORK} 
            alt="Cyberpunk style illustration of young developers coding" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute bottom-4 left-4 right-4 z-20 flex justify-between items-end">
            <div className="font-['JetBrains_Mono'] text-xs text-[#00dbe9] bg-[#051424]/85 backdrop-blur-md px-3 py-1.5 rounded-lg border border-[#00dbe9]/30 shadow-lg">
              System.out.println("Hello World");
            </div>
            <div className="hidden sm:block font-['JetBrains_Mono'] text-[11px] text-[#b9cacb] bg-[#122131]/80 backdrop-blur-md px-2.5 py-1 rounded border border-white/5">
              DEV_HQ // ACTIVE
            </div>
          </div>
        </div>

        {/* Call to Action Buttons */}
        <div className="flex gap-4 w-full max-w-[380px] justify-center mt-2">
          <button
            onClick={onViewBuilds}
            className="flex-1 bg-gradient-to-r from-[#00dbe9] to-[#ebb2ff] text-[#002022] font-['JetBrains_Mono'] font-bold text-sm py-3 px-6 rounded-xl text-center shadow-[0_0_20px_rgba(0,219,233,0.35)] hover:shadow-[0_0_30px_rgba(0,219,233,0.6)] transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
          >
            Lihat Karya
          </button>
          <button
            onClick={onOpenContact}
            className="flex-1 bg-[#122131] border border-[#3b494b] text-[#d4e4fa] font-['JetBrains_Mono'] font-medium text-sm py-3 px-6 rounded-xl text-center hover:bg-[#1c2b3c] hover:border-[#00dbe9]/50 hover:text-[#00dbe9] transition-all duration-300 cursor-pointer"
          >
            Hubungi
          </button>
        </div>
      </div>
    </section>
  );
};
