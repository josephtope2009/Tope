import React from 'react';
import { JOSEPH_TOPE_PROFILE } from '../data/portfolioData';
import { CheckCircle2, Award, Zap, Heart, Sparkles, MapPin, Mail, Phone } from 'lucide-react';

interface AboutSectionProps {
  onOpenContact: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenContact }) => {
  return (
    <section id="about" className="py-24 bg-slate-900/60 border-t border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column Image & Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative rounded-3xl overflow-hidden border border-slate-800 bg-slate-950 p-3 shadow-2xl">
              <div className="relative h-96 sm:h-[450px] rounded-2xl overflow-hidden">
                <img
                  src={JOSEPH_TOPE_PROFILE.headshot}
                  alt="Joseph Tope"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />

                <div className="absolute bottom-4 left-4 right-4 bg-slate-900/90 backdrop-blur-md p-4 rounded-2xl border border-slate-800 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-white">Joseph Tope</span>
                    <span className="text-xs text-amber-400 font-semibold">{JOSEPH_TOPE_PROFILE.yearsExperience} Exp</span>
                  </div>
                  <p className="text-xs text-slate-400 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    <span>Based in {JOSEPH_TOPE_PROFILE.location}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Guarantees */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800/80 text-center space-y-1">
                <p className="text-xs font-bold text-amber-400">Data-Driven Strategy</p>
                <p className="text-[11px] text-slate-400">Every design backed by conversion analytics</p>
              </div>
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800/80 text-center space-y-1">
                <p className="text-xs font-bold text-amber-400">Clean Vector Art</p>
                <p className="text-[11px] text-slate-400">100% scalable source files delivered</p>
              </div>
            </div>
          </div>

          {/* Right Column Text & Skill Radar */}
          <div className="lg:col-span-7 space-y-8 text-left">
            
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider">
                About Joseph Tope
              </div>
              
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                Where Design Aesthetics Meet Measurable Business Performance
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {JOSEPH_TOPE_PROFILE.bio}
              </p>
            </div>

            {/* Skillsets Breakdown Tabs */}
            <div className="space-y-6 pt-2">
              <h3 className="text-base font-bold text-white uppercase tracking-wider">Core Mastery & Expertise</h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* Marketing */}
                <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
                  <p className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Digital Marketing</p>
                  <ul className="space-y-2">
                    {JOSEPH_TOPE_PROFILE.skills.marketing.map((skill, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Web Design */}
                <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
                  <p className="text-xs font-bold text-amber-400 uppercase tracking-wider">Website Design</p>
                  <ul className="space-y-2">
                    {JOSEPH_TOPE_PROFILE.skills.webDesign.map((skill, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Graphic Design */}
                <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
                  <p className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Graphic Design</p>
                  <ul className="space-y-2">
                    {JOSEPH_TOPE_PROFILE.skills.graphicDesign.map((skill, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            </div>

            {/* Direct Contact Button */}
            <div className="pt-4 flex items-center gap-4">
              <button
                onClick={onOpenContact}
                className="px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs transition-all shadow-lg shadow-amber-500/15"
              >
                Schedule Direct Strategy Call with Joseph
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
