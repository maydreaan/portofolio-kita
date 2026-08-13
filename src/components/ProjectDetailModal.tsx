import React, { useState } from 'react';
import { Project } from '../types';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({ project, onClose }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'code' | 'schema' | 'preview'>('overview');
  const [simulatedState, setSimulatedState] = useState<string>('IDLE');
  const [testLog, setTestLog] = useState<string[]>([]);

  if (!project) return null;

  const handleRunDemo = () => {
    setSimulatedState('RUNNING');
    setTestLog([
      `[${new Date().toLocaleTimeString()}] Initializing sandbox environment for ${project.title}...`,
      `[${new Date().toLocaleTimeString()}] Loading dependencies: ${project.techStack.join(', ')}...`,
      `[${new Date().toLocaleTimeString()}] Executing mock test suite...`
    ]);

    setTimeout(() => {
      setTestLog((prev) => [
        ...prev,
        `[${new Date().toLocaleTimeString()}] Unit Test 1: Authentication Gate -> PASSED (4ms)`,
        `[${new Date().toLocaleTimeString()}] Unit Test 2: Database Query Execution -> PASSED (12ms)`,
        `[${new Date().toLocaleTimeString()}] Status: ALL SYSTEMS OPERATIONAL`
      ]);
      setSimulatedState('SUCCESS');
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#051424]/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-3xl max-h-[90vh] bg-[#122131] border border-[#00dbe9]/40 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,219,233,0.2)] flex flex-col">
        {/* Modal Header */}
        <div className="flex justify-between items-center p-5 border-b border-white/10 bg-[#1c2b3c]">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[#00dbe9]">terminal</span>
            <div>
              <h3 className="font-['Montserrat'] text-lg font-bold text-[#dbfcff]">
                {project.title}
              </h3>
              <p className="font-['JetBrains_Mono'] text-xs text-[#00dbe9]">
                Category: {project.category}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#051424] text-[#b9cacb] hover:text-[#dbfcff] hover:bg-[#273647] flex items-center justify-center transition-all cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Modal Tabs */}
        <div className="flex border-b border-white/10 bg-[#0d1c2d] px-4 gap-2">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-3 px-4 font-['JetBrains_Mono'] text-xs font-medium border-b-2 transition-all cursor-pointer ${
              activeTab === 'overview'
                ? 'border-[#00dbe9] text-[#00dbe9]'
                : 'border-transparent text-[#b9cacb] hover:text-[#dbfcff]'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('code')}
            className={`py-3 px-4 font-['JetBrains_Mono'] text-xs font-medium border-b-2 transition-all cursor-pointer ${
              activeTab === 'code'
                ? 'border-[#00dbe9] text-[#00dbe9]'
                : 'border-transparent text-[#b9cacb] hover:text-[#dbfcff]'
            }`}
          >
            Source Code
          </button>
          {project.dbSchema && (
            <button
              onClick={() => setActiveTab('schema')}
              className={`py-3 px-4 font-['JetBrains_Mono'] text-xs font-medium border-b-2 transition-all cursor-pointer ${
                activeTab === 'schema'
                  ? 'border-[#00dbe9] text-[#00dbe9]'
                  : 'border-transparent text-[#b9cacb] hover:text-[#dbfcff]'
              }`}
            >
              DB Schema
            </button>
          )}
          <button
            onClick={() => setActiveTab('preview')}
            className={`py-3 px-4 font-['JetBrains_Mono'] text-xs font-medium border-b-2 transition-all cursor-pointer ${
              activeTab === 'preview'
                ? 'border-[#00dbe9] text-[#00dbe9]'
                : 'border-transparent text-[#b9cacb] hover:text-[#dbfcff]'
            }`}
          >
            Live Demo Simulation
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {activeTab === 'overview' && (
            <div className="space-y-4">
              <div className="h-48 rounded-xl overflow-hidden relative border border-white/10">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#122131] via-transparent to-transparent"></div>
              </div>

              <div>
                <h4 className="font-['Montserrat'] text-sm font-bold text-[#dbfcff] mb-1">
                  Deskripsi Proyek
                </h4>
                <p className="font-['Inter'] text-xs sm:text-sm text-[#b9cacb] leading-relaxed">
                  {project.fullDesc}
                </p>
              </div>

              <div>
                <h4 className="font-['Montserrat'] text-sm font-bold text-[#dbfcff] mb-2">
                  Fitur Utama &amp; Keunggulan
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {project.highlights.map((highlight, i) => (
                    <li key={i} className="flex items-start gap-2 bg-[#0d1c2d] p-2.5 rounded-lg border border-white/5 text-xs text-[#d4e4fa]">
                      <span className="material-symbols-outlined text-sm text-[#00dbe9] shrink-0">check_circle</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-['Montserrat'] text-sm font-bold text-[#dbfcff] mb-2">
                  Teknologi Terintegrasi
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="px-3 py-1 rounded-md bg-[#273647] font-['JetBrains_Mono'] text-xs text-[#00dbe9]">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'code' && (
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="font-['JetBrains_Mono'] text-xs text-[#00dbe9]">
                  Main Logic Script
                </span>
                <button
                  onClick={() => navigator.clipboard.writeText(project.codeSnippet)}
                  className="text-xs font-['JetBrains_Mono'] text-[#b9cacb] hover:text-[#00dbe9] bg-[#1c2b3c] px-3 py-1 rounded cursor-pointer"
                >
                  Copy Snippet
                </button>
              </div>
              <div className="bg-[#051424] p-4 rounded-xl border border-[#00dbe9]/30 font-['JetBrains_Mono'] text-xs text-[#00dbe9] overflow-x-auto leading-relaxed">
                <pre>{project.codeSnippet}</pre>
              </div>
            </div>
          )}

          {activeTab === 'schema' && project.dbSchema && (
            <div className="space-y-3">
              <span className="font-['JetBrains_Mono'] text-xs text-[#ebb2ff]">
                Database Structure &amp; ERD Definition
              </span>
              <div className="bg-[#051424] p-4 rounded-xl border border-[#ebb2ff]/30 font-['JetBrains_Mono'] text-xs text-[#ebb2ff] overflow-x-auto leading-relaxed">
                <pre>{project.dbSchema}</pre>
              </div>
            </div>
          )}

          {activeTab === 'preview' && (
            <div className="space-y-4">
              <div className="bg-[#051424] p-4 rounded-xl border border-white/10 flex flex-col gap-3">
                <div className="flex justify-between items-center">
                  <span className="font-['JetBrains_Mono'] text-xs text-[#00dbe9]">
                    Virtual Sandbox Console
                  </span>
                  <button
                    onClick={handleRunDemo}
                    disabled={simulatedState === 'RUNNING'}
                    className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#00dbe9] to-[#ebb2ff] text-[#002022] font-['JetBrains_Mono'] font-bold text-xs hover:shadow-[0_0_15px_rgba(0,219,233,0.4)] transition-all cursor-pointer disabled:opacity-50"
                  >
                    {simulatedState === 'RUNNING' ? 'Running Simulation...' : '▶ Launch Test Suite'}
                  </button>
                </div>

                <div className="min-h-[160px] bg-[#010f1f] p-3 rounded-lg border border-white/5 font-['JetBrains_Mono'] text-xs text-[#d4e4fa] space-y-1">
                  {testLog.length === 0 ? (
                    <span className="text-[#b9cacb]/50">Click "Launch Test Suite" to execute sandbox diagnostic...</span>
                  ) : (
                    testLog.map((log, index) => (
                      <div key={index} className="text-[#00dbe9]">
                        {log}
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-white/10 bg-[#1c2b3c] flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#122131] border border-[#3b494b] font-['JetBrains_Mono'] text-xs text-[#b9cacb] hover:text-[#dbfcff] cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
