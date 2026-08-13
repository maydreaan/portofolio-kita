import React, { useState } from 'react';
import { TEAM_MEMBERS } from '../data/portfolioData';

export const AboutSection: React.FC = () => {
  const [selectedMember, setSelectedMember] = useState<string>('azzaria');

  const activeMember = TEAM_MEMBERS.find((m) => m.id === selectedMember) || TEAM_MEMBERS[0];

  return (
    <section className="w-full py-12 px-4 max-w-[1200px] mx-auto" id="about">
      <div className="flex flex-col gap-8">
        {/* Section Divider & Title */}
        <div className="flex items-center gap-4">
          <div className="h-px bg-gradient-to-r from-transparent to-[#00dbe9] flex-1"></div>
          <h2 className="font-['Montserrat'] text-xl sm:text-2xl font-bold text-[#d4e4fa] whitespace-nowrap tracking-tight">
            Tentang Kami
          </h2>
          <div className="h-px bg-gradient-to-l from-transparent to-[#00dbe9] flex-1"></div>
        </div>

        {/* Main About Card */}
        <div className="glass-card rounded-2xl p-6 md:p-8 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-[#00dbe9]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
          <div className="relative z-10 flex flex-col gap-4">
            <div className="flex items-center gap-3 mb-1">
              <span className="material-symbols-outlined text-3xl text-[#00dbe9]">terminal</span>
              <span className="font-['JetBrains_Mono'] text-xs text-[#00dbe9] font-medium tracking-wider uppercase">
                Rekayasa Perangkat Lunak (RPL)
              </span>
            </div>
            <p className="font-['Inter'] text-sm md:text-base text-[#b9cacb] leading-relaxed">
              Kami adalah siswa jurusan Rekayasa Perangkat Lunak (RPL) yang sangat bersemangat tentang dunia pemrograman. Perjalanan kami dimulai dari ketertarikan pada bagaimana aplikasi dibangun, dan kini kami aktif mengeksplorasi berbagai teknologi modern untuk menciptakan solusi digital.
            </p>
            <p className="font-['Inter'] text-sm md:text-base text-[#b9cacb] leading-relaxed">
              Fokus utama kami saat ini adalah pengembangan web full-stack, dari perancangan antarmuka yang intuitif hingga pengelolaan basis data yang efisien.
            </p>
          </div>
        </div>

        {/* Interactive Team Members Showcase */}
        <div className="flex flex-col gap-4 mt-2">
          <div className="flex justify-between items-center">
            <h3 className="font-['Montserrat'] text-lg font-bold text-[#dbfcff]">
              Tim Software Engineer
            </h3>
            <span className="font-['JetBrains_Mono'] text-xs text-[#b9cacb]">3 Members</span>
          </div>

          {/* Member Tabs */}
          <div className="grid grid-cols-3 gap-2 p-1.5 rounded-xl bg-[#122131] border border-white/5">
            {TEAM_MEMBERS.map((member) => {
              const isSelected = selectedMember === member.id;
              return (
                <button
                  key={member.id}
                  onClick={() => setSelectedMember(member.id)}
                  className={`py-2.5 px-3 rounded-lg font-['JetBrains_Mono'] text-xs transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#00dbe9] to-[#ebb2ff] text-[#002022] font-bold shadow-[0_0_12px_rgba(0,219,233,0.3)]'
                      : 'text-[#b9cacb] hover:text-[#d4e4fa] hover:bg-[#1c2b3c]'
                  }`}
                >
                  <span className="w-5 h-5 rounded-full bg-[#051424] text-[#00dbe9] flex items-center justify-center font-bold text-[10px]">
                    {member.avatar}
                  </span>
                  <span className="truncate">{member.name}</span>
                </button>
              );
            })}
          </div>

          {/* Selected Member Detail Card */}
          <div className="glass-card rounded-xl p-5 border border-[#00dbe9]/30 bg-gradient-to-br from-[#122131] to-[#1c2b3c]/80 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <span className="font-['Montserrat'] text-lg font-bold text-[#dbfcff]">
                  {activeMember.name}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-[#00dbe9]/15 border border-[#00dbe9]/30 text-[11px] font-['JetBrains_Mono'] text-[#00dbe9]">
                  {activeMember.role}
                </span>
              </div>
              <p className="text-xs text-[#b9cacb] max-w-xl">
                {activeMember.bio}
              </p>
              <div className="flex flex-wrap gap-1.5 mt-1">
                {activeMember.skills.map((skill) => (
                  <span key={skill} className="px-2 py-0.5 rounded bg-[#273647] text-[10px] font-['JetBrains_Mono'] text-[#dbfcff]">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="shrink-0 flex items-center gap-3">
              <a
                href={activeMember.github}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 rounded-lg bg-[#051424] border border-[#3b494b] text-xs font-['JetBrains_Mono'] text-[#00dbe9] hover:border-[#00dbe9] hover:bg-[#122131] transition-all flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-sm">code</span>
                <span>GitHub Profile</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
