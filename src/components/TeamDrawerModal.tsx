import React from 'react';
import { TEAM_MEMBERS } from '../data/portfolioData';

interface TeamDrawerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TeamDrawerModal: React.FC<TeamDrawerModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#051424]/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-[#122131] border border-[#00dbe9]/40 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,219,233,0.2)] p-6 flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="flex justify-between items-center mb-4 pb-3 border-b border-white/10">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[#00dbe9] text-2xl">group</span>
            <div>
              <h3 className="font-['Montserrat'] text-lg font-bold text-[#dbfcff]">
                Tim Rekayasa Perangkat Lunak
              </h3>
              <p className="font-['JetBrains_Mono'] text-xs text-[#00dbe9]">
                Siswa RPL SMK - Core Software Engineers
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#051424] text-[#b9cacb] hover:text-[#dbfcff] flex items-center justify-center transition-all cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Member Cards list */}
        <div className="overflow-y-auto space-y-4 pr-1 flex-1">
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.id}
              className="p-4 rounded-xl bg-[#051424] border border-[#273647] hover:border-[#00dbe9]/50 transition-all flex flex-col sm:flex-row gap-4 items-start sm:items-center"
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#00dbe9] to-[#ebb2ff] p-[2px] shrink-0">
                <div className="w-full h-full rounded-full bg-[#122131] flex items-center justify-center text-[#dbfcff] font-['Montserrat'] font-bold text-lg">
                  {member.avatar}
                </div>
              </div>

              <div className="flex-1 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="font-['Montserrat'] text-base font-bold text-[#dbfcff]">
                    {member.name}
                  </h4>
                  <span className="px-2 py-0.5 rounded-full bg-[#00dbe9]/15 border border-[#00dbe9]/30 text-[10px] font-['JetBrains_Mono'] text-[#00dbe9]">
                    {member.role}
                  </span>
                </div>
                <p className="font-['Inter'] text-xs text-[#b9cacb]">{member.bio}</p>
                <div className="flex flex-wrap gap-1 mt-2">
                  {member.skills.map((s) => (
                    <span key={s} className="px-2 py-0.5 rounded bg-[#1c2b3c] font-['JetBrains_Mono'] text-[10px] text-[#00dbe9]">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={member.github}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 rounded-lg bg-[#1c2b3c] text-xs font-['JetBrains_Mono'] text-[#00dbe9] hover:bg-[#00dbe9] hover:text-[#002022] transition-all cursor-pointer shrink-0"
              >
                GitHub
              </a>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-4 pt-3 border-t border-white/10 flex justify-between items-center text-xs font-['JetBrains_Mono'] text-[#b9cacb]">
          <span>Status: 3 Developers Active</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-[#1c2b3c] rounded text-[#dbfcff] hover:bg-[#273647] cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
