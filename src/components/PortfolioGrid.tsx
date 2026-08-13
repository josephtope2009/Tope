import React, { useState } from 'react';
import { PORTFOLIO_PROJECTS } from '../data/portfolioData';
import { Project, ProjectCategory } from '../types';
import { CaseStudyModal } from './CaseStudyModal';
import { ArrowUpRight, Filter, Sparkles, TrendingUp, Globe, Palette } from 'lucide-react';

interface PortfolioGridProps {
  onStartProjectWithTitle: (title: string) => void;
}

export const PortfolioGrid: React.FC<PortfolioGridProps> = ({ onStartProjectWithTitle }) => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('all');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const filteredProjects = selectedCategory === 'all'
    ? PORTFOLIO_PROJECTS
    : PORTFOLIO_PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section id="work" className="py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider">
              Selected Works & Case Studies
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Real Client Outcomes Across Marketing & Design
            </h2>
            <p className="text-slate-300 text-sm sm:text-base">
              Explore recent projects built by Joseph Tope — engineered for conversion speed, visual prestige, and measurable return on investment.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 bg-slate-900/90 p-1.5 rounded-2xl border border-slate-800">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedCategory === 'all'
                  ? 'bg-amber-400 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              All Work ({PORTFOLIO_PROJECTS.length})
            </button>
            <button
              onClick={() => setSelectedCategory('digital-marketing')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                selectedCategory === 'digital-marketing'
                  ? 'bg-amber-400 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Marketing</span>
            </button>
            <button
              onClick={() => setSelectedCategory('web-design')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                selectedCategory === 'web-design'
                  ? 'bg-amber-400 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Web Design</span>
            </button>
            <button
              onClick={() => setSelectedCategory('graphic-design')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                selectedCategory === 'graphic-design'
                  ? 'bg-amber-400 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Palette className="w-3.5 h-3.5" />
              <span>Graphic Branding</span>
            </button>
          </div>
        </div>

        {/* Portfolio Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setActiveProject(project)}
              className="group bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden cursor-pointer hover:border-amber-500/50 transition-all duration-300 flex flex-col justify-between hover:shadow-2xl hover:shadow-amber-500/10 transform hover:-translate-y-1"
            >
              <div>
                {/* Image Container */}
                <div className="relative h-56 sm:h-64 overflow-hidden bg-slate-950">
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                  {/* Top Category Badge */}
                  <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-xl border border-slate-800 text-[11px] font-bold text-slate-200">
                    {project.categoryLabel}
                  </div>

                  {/* Top Right Outcome Metric Badge */}
                  <div className="absolute top-3 right-3 bg-amber-400 text-slate-950 px-3 py-1 rounded-xl font-black text-xs shadow-lg">
                    {project.metricsBadge}
                  </div>
                </div>

                {/* Card Text Content */}
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
                    <span>{project.client}</span>
                    <span>{project.year}</span>
                  </div>

                  <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-amber-300 transition-colors leading-snug">
                    {project.title}
                  </h3>

                  <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
                    {project.shortDescription}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-0.5 rounded-lg bg-slate-950 border border-slate-800/80 text-[10px] font-medium text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Trigger */}
              <div className="p-6 pt-0">
                <div className="w-full py-2.5 rounded-xl bg-slate-950 group-hover:bg-amber-400 text-slate-300 group-hover:text-slate-950 font-bold text-xs border border-slate-800 group-hover:border-amber-400 transition-all flex items-center justify-center gap-1.5">
                  <span>View Case Study Details</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Case Study Modal */}
      <CaseStudyModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onStartSimilarProject={onStartProjectWithTitle}
      />
    </section>
  );
};
