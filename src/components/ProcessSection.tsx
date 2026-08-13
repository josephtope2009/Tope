import React from 'react';
import { WORKFLOW_STEPS } from '../data/portfolioData';
import { Search, Compass, Cpu, Rocket, ArrowRight } from 'lucide-react';

interface ProcessSectionProps {
  onOpenContact: () => void;
}

export const ProcessSection: React.FC<ProcessSectionProps> = ({ onOpenContact }) => {
  const getStepIcon = (index: number) => {
    switch (index) {
      case 0: return <Search className="w-6 h-6 text-amber-400" />;
      case 1: return <Compass className="w-6 h-6 text-amber-400" />;
      case 2: return <Cpu className="w-6 h-6 text-amber-400" />;
      case 3: return <Rocket className="w-6 h-6 text-amber-400" />;
      default: return <Search className="w-6 h-6 text-amber-400" />;
    }
  };

  return (
    <section id="process" className="py-24 bg-slate-900/40 border-t border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider">
            Execution Methodology
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            How Joseph Tope Delivers Seamless Results
          </h2>
          <p className="text-slate-300 text-sm sm:text-base">
            A battle-tested 4-step workflow that ensures clear communication, zero missed deadlines, and high-impact business outcomes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {WORKFLOW_STEPS.map((step, idx) => (
            <div
              key={idx}
              className="bg-slate-950 border border-slate-800/90 rounded-3xl p-6 sm:p-8 space-y-5 relative group hover:border-amber-500/50 transition-all duration-300"
            >
              <div className="flex items-center justify-between">
                <span className="text-3xl font-black text-slate-700 group-hover:text-amber-400 transition-colors font-mono">
                  {step.step}
                </span>
                <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center">
                  {getStepIcon(idx)}
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <button
            onClick={onOpenContact}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 font-bold text-xs transition-all"
          >
            <span>Ready to start Step 01 with Joseph?</span>
            <ArrowRight className="w-4 h-4 text-amber-400" />
          </button>
        </div>

      </div>
    </section>
  );
};
