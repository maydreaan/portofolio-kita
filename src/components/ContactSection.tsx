import React from 'react';

interface ContactSectionProps {
  onOpenContactModal: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenContactModal }) => {
  const currentYear = new Date().getFullYear();

  return (
    <section className="w-full py-16 px-4 border-t border-[#3b494b]/20 bg-[#010f1f]/80 mt-12" id="contact">
      <div className="max-w-[1200px] mx-auto flex flex-col items-center text-center gap-8">
        <h2 className="font-['Montserrat'] text-2xl sm:text-3xl font-bold text-[#d4e4fa] tracking-tight">
          Init Connection
        </h2>

        <p className="font-['Inter'] text-sm sm:text-base text-[#b9cacb] max-w-md leading-relaxed">
          Tertarik untuk berkolaborasi atau melihat source code kami? Jangan ragu untuk menghubungi.
        </p>

        {/* Social / Contact Icons */}
        <div className="flex gap-4">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="w-12 h-12 rounded-full bg-[#122131] border border-[#3b494b]/50 flex items-center justify-center text-[#b9cacb] hover:text-[#00dbe9] hover:border-[#00dbe9]/50 hover:bg-[#1c2b3c] transition-all duration-300 shadow-md hover:scale-105"
            title="GitHub Repository"
          >
            <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"></path>
            </svg>
          </a>

          <button
            onClick={onOpenContactModal}
            className="w-12 h-12 rounded-full bg-[#122131] border border-[#3b494b]/50 flex items-center justify-center text-[#b9cacb] hover:text-[#ebb2ff] hover:border-[#ebb2ff]/50 hover:bg-[#1c2b3c] transition-all duration-300 shadow-md hover:scale-105 cursor-pointer"
            title="Send Email / Direct Message"
          >
            <span className="material-symbols-outlined text-[24px]">mail</span>
          </button>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="w-12 h-12 rounded-full bg-[#122131] border border-[#3b494b]/50 flex items-center justify-center text-[#b9cacb] hover:text-[#c8c6c8] hover:border-[#c8c6c8]/50 hover:bg-[#1c2b3c] transition-all duration-300 shadow-md hover:scale-105"
            title="Instagram / Photos"
          >
            <span className="material-symbols-outlined text-[24px]">photo_camera</span>
          </a>
        </div>

        {/* Footer text */}
        <p className="font-['JetBrains_Mono'] text-xs text-[#b9cacb]/60 mt-6">
          © {currentYear} Azzaria, Maydreaan &amp; Iving. All systems nominal.
        </p>
      </div>
    </section>
  );
};
