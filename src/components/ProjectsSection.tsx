import React, { useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const [filterCategory, setFilterCategory] = useState<string>('ALL');

  const categories = ['ALL', 'Fullstack', 'Backend Logic', 'Web Development', 'AI & Systems'];

  const filteredProjects = filterCategory === 'ALL'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === filterCategory);

  return (
    <section className="w-full py-12 px-4 max-w-[1200px] mx-auto relative" id="projects">
      {/* Background Glow */}
      <div className="absolute left-0 top-1/2 w-48 h-72 bg-[#00dbe9]/15 filter blur-[120px] rounded-full pointer-events-none"></div>

      <div className="flex flex-col gap-8 relative z-10">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="font-['Montserrat'] text-2xl sm:text-3xl font-bold text-[#d4e4fa] tracking-tight">
              Featured Builds
            </h2>
            <p className="font-['Inter'] text-xs sm:text-sm text-[#b9cacb] mt-1">
              Portofolio proyek nyata yang dirancang dan dikembangkan secara independen oleh tim RPL.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-1.5 bg-[#122131] p-1.5 rounded-xl border border-white/5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-3 py-1 rounded-lg font-['JetBrains_Mono'] text-xs transition-all cursor-pointer ${
                  filterCategory === cat
                    ? 'bg-[#00dbe9] text-[#002022] font-bold shadow-[0_0_10px_rgba(0,219,233,0.3)]'
                    : 'text-[#b9cacb] hover:text-[#d4e4fa] hover:bg-[#1c2b3c]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project, index) => {
            const isWide = project.id === 'umkm-app' || index === 2;
            return (
              <div
                key={project.id}
                onClick={() => onSelectProject(project)}
                className={`flex flex-col bg-[#122131] border border-[#3b494b]/30 rounded-2xl overflow-hidden hover:border-[#00dbe9]/60 transition-all duration-500 hover:shadow-[0_8px_30px_rgba(0,219,233,0.15)] group cursor-pointer ${
                  isWide ? 'md:col-span-2' : ''
                }`}
              >
                {/* Project Image Header */}
                <div className={`relative overflow-hidden bg-[#010f1f] ${isWide ? 'h-48 md:h-64' : 'h-52'}`}>
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#122131] via-transparent to-transparent"></div>
                  
                  {/* Category Badge */}
                  <div className="absolute top-3 right-3 bg-[#051424]/80 backdrop-blur-md px-2.5 py-1 rounded-md border border-[#00dbe9]/30 text-[11px] font-['JetBrains_Mono'] text-[#00dbe9]">
                    {project.category}
                  </div>
                </div>

                {/* Project Details */}
                <div className="p-6 flex flex-col gap-3">
                  <div className="flex justify-between items-center">
                    <h3 className="font-['Montserrat'] text-lg font-bold text-[#00dbe9] group-hover:text-[#dbfcff] transition-colors">
                      {project.title}
                    </h3>
                    <span className="material-symbols-outlined text-[#b9cacb] group-hover:text-[#00dbe9] transition-colors text-sm">
                      open_in_new
                    </span>
                  </div>

                  <p className="font-['Inter'] text-xs sm:text-sm text-[#b9cacb] line-clamp-2 leading-relaxed">
                    {project.shortDesc}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-2 pt-2 border-t border-white/5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="font-['JetBrains_Mono'] text-[10px] text-[#b9cacb] bg-[#273647] px-2.5 py-1 rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
