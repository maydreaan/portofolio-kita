import React, { useState } from 'react';
import { NavTab, Project } from './types';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { TechStackPreview } from './components/TechStackPreview';
import { ProjectsSection } from './components/ProjectsSection';
import { InteractiveTerminal } from './components/InteractiveTerminal';
import { ContactSection } from './components/ContactSection';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { ContactModal } from './components/ContactModal';
import { TeamDrawerModal } from './components/TeamDrawerModal';
import { SystemLogView } from './components/SystemLogView';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('hub');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isContactOpen, setIsContactOpen] = useState<boolean>(false);
  const [isTeamModalOpen, setIsTeamModalOpen] = useState<boolean>(false);

  const handleViewBuilds = () => {
    setActiveTab('builds');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenContact = () => {
    setIsContactOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#051424] text-[#d4e4fa] flex flex-col selection:bg-[#00f0ff]/30 selection:text-[#dbfcff]">
      {/* Fixed Navigation Header */}
      <Header
        activeTab={activeTab}
        onOpenTeamModal={() => setIsTeamModalOpen(true)}
        onOpenContactModal={handleOpenContact}
      />

      {/* Main Content Body */}
      <main className="flex-1 pt-16 pb-24">
        {activeTab === 'hub' && (
          <div className="space-y-6">
            <HeroSection
              onViewBuilds={handleViewBuilds}
              onOpenContact={handleOpenContact}
            />

            <AboutSection />

            <TechStackPreview />

            <ProjectsSection onSelectProject={(p) => setSelectedProject(p)} />

            <div className="w-full max-w-[1200px] mx-auto px-4 py-8">
              <div className="mb-4">
                <h3 className="font-['Montserrat'] text-xl font-bold text-[#dbfcff]">
                  Interactive Cyber Terminal
                </h3>
                <p className="font-['Inter'] text-xs text-[#b9cacb]">
                  Jalankan perintah langsung untuk mendiagnosis data tim dan simulasi kompilasi kode.
                </p>
              </div>
              <InteractiveTerminal />
            </div>

            <ContactSection onOpenContactModal={handleOpenContact} />
          </div>
        )}

        {activeTab === 'builds' && (
          <div className="py-6 space-y-8">
            <ProjectsSection onSelectProject={(p) => setSelectedProject(p)} />

            <div className="w-full max-w-[1200px] mx-auto px-4">
              <div className="mb-4">
                <h3 className="font-['Montserrat'] text-xl font-bold text-[#dbfcff]">
                  Command Line Project Inspector
                </h3>
                <p className="font-['Inter'] text-xs text-[#b9cacb]">
                  Ketik 'builds' atau 'run java' untuk memeriksa detail arsitektur.
                </p>
              </div>
              <InteractiveTerminal />
            </div>
          </div>
        )}

        {activeTab === 'stack' && (
          <div className="py-6 space-y-8">
            <TechStackPreview />

            <div className="w-full max-w-[1200px] mx-auto px-4">
              <div className="mb-4">
                <h3 className="font-['Montserrat'] text-xl font-bold text-[#dbfcff]">
                  Code Snippet Diagnostics
                </h3>
                <p className="font-['Inter'] text-xs text-[#b9cacb]">
                  Gunakan perintah 'stack' atau 'run php' untuk memverifikasi logika backend.
                </p>
              </div>
              <InteractiveTerminal />
            </div>
          </div>
        )}

        {activeTab === 'log' && (
          <SystemLogView />
        )}
      </main>

      {/* Floating Bottom Nav */}
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Modals & Drawers */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      <TeamDrawerModal
        isOpen={isTeamModalOpen}
        onClose={() => setIsTeamModalOpen(false)}
      />
    </div>
  );
}
