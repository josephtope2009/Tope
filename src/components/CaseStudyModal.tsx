import React from 'react';
import { Project } from '../types';
import { X, CheckCircle2, ExternalLink, Calendar, Wrench, BarChart3, Award, Sparkles } from 'lucide-react';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
  onStartSimilarProject: (projectTitle: string) => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ project, onClose, onStartSimilarProject }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto animate-fadeIn">
      <div
        className="bg-slate-900 border border-slate-800 rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl relative my-8 text-left max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Controls */}
        <div className="p-4 sm:p-6 border-b border-slate-800 flex items-center justify-between bg-slate-950/80 sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs px-3 py-1 rounded-full font-bold">
              {project.categoryLabel}
            </span>
            <span className="text-xs text-slate-400 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>{project.year}</span>
            </span>
          </div>

          <button
            onClick={onClose}
            id="close-modal-btn"
            className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
            aria-label="Close case study details"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-6 sm:p-8 space-y-8 overflow-y-auto">
          
          {/* Main Title & Client */}
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              {project.title}
            </h2>
            <p className="text-sm text-slate-400 font-medium">
              Client: <strong className="text-slate-200">{project.client}</strong>
            </p>
          </div>

          {/* Hero Image / Banner */}
          <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 h-64 sm:h-80 shadow-inner">
            <img
              src={project.image}
              alt={project.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4 bg-slate-950/90 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-amber-500/30 text-amber-400 font-black text-sm shadow-xl">
              {project.metricsBadge}
            </div>
          </div>

          {/* Results Highlights Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-950 p-5 rounded-2xl border border-slate-800/80">
            {project.caseStudy.results.map((res, idx) => (
              <div key={idx} className="text-center space-y-1">
                <p className="text-2xl sm:text-3xl font-black text-amber-400">{res.metric}</p>
                <p className="text-xs font-semibold text-slate-300">{res.label}</p>
              </div>
            ))}
          </div>

          {/* Case Study Details: Challenge & Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-950/60 p-5 rounded-2xl border border-slate-800 space-y-2">
              <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
                <span>The Challenge</span>
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                {project.caseStudy.challenge}
              </p>
            </div>

            <div className="bg-slate-950/60 p-5 rounded-2xl border border-slate-800 space-y-2">
              <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-2">
                <span>Joseph's Solution</span>
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                {project.caseStudy.solution}
              </p>
            </div>
          </div>

          {/* Key Deliverables & Tools */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider">
              Project Deliverables & Assets Executed
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.caseStudy.keyDeliverables.map((del, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-xs text-slate-300 bg-slate-950/40 p-3 rounded-xl border border-slate-800/60">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{del}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tools & Tech Used */}
          <div className="space-y-2">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <Wrench className="w-3.5 h-3.5 text-amber-400" />
              <span>Tools & Platforms Applied:</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {project.caseStudy.toolsUsed.map((tool, idx) => (
                <span key={idx} className="px-3 py-1 rounded-lg bg-slate-800 text-slate-200 text-xs font-medium border border-slate-700">
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Testimonial Quote if available */}
          {project.caseStudy.testimonialQuote && (
            <div className="bg-gradient-to-r from-amber-500/10 via-slate-900 to-indigo-500/10 p-5 rounded-2xl border border-amber-500/20 space-y-3">
              <p className="text-xs text-amber-200 italic leading-relaxed">
                "{project.caseStudy.testimonialQuote.quote}"
              </p>
              <div className="text-xs">
                <span className="font-bold text-white">{project.caseStudy.testimonialQuote.author}</span>
                <span className="text-slate-400"> — {project.caseStudy.testimonialQuote.title}</span>
              </div>
            </div>
          )}

        </div>

        {/* Modal Bottom Sticky Footer */}
        <div className="p-4 sm:p-6 border-t border-slate-800 bg-slate-950 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-400 text-center sm:text-left">
            Need similar results for your business?
          </p>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-800 text-slate-300 hover:text-white"
            >
              Close
            </button>
            <button
              onClick={() => {
                onClose();
                onStartSimilarProject(project.title);
              }}
              className="px-5 py-2.5 rounded-xl text-xs font-bold bg-amber-400 text-slate-950 hover:bg-amber-300 flex-1 sm:flex-none flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Build Project Like This</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
