import React from 'react';
import { ArrowRight, Sparkles, TrendingUp, Globe, Palette, CheckCircle2, ShieldCheck, Play } from 'lucide-react';
import { JOSEPH_TOPE_PROFILE } from '../data/portfolioData';

interface HeroProps {
  onOpenEstimator: () => void;
  onOpenContact: () => void;
  onScrollToAudit: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenEstimator, onOpenContact, onScrollToAudit }) => {
  return (
    <section id="hero-section" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-slate-950">
      {/* Background Subtle Gradient Accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Content */}
          <div className="lg:col-span-7 space-y-8 text-left">
            
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-xs font-medium text-slate-300 shadow-inner">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>{JOSEPH_TOPE_PROFILE.availabilityStatus}</span>
              <span className="text-slate-600">•</span>
              <span className="text-amber-400 font-semibold">Lagos & Global Remote</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]">
                Turning Clicks Into <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 bg-clip-text text-transparent">Customers</span> & Ideas Into Iconic <span className="bg-gradient-to-r from-indigo-300 via-indigo-400 to-indigo-500 bg-clip-text text-transparent">Brands</span>.
              </h1>
              
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal max-w-2xl">
                Hi, I'm <strong className="text-white font-bold">Joseph Tope</strong>. I bridge the gap between high-impact <span className="text-amber-400 font-medium">Digital Marketing</span>, high-converting <span className="text-amber-400 font-medium">Website Design</span>, and memorable <span className="text-amber-400 font-medium">Graphic Branding</span> to scale revenue for forward-thinking businesses.
              </p>
            </div>

            {/* Core Pillars Badges */}
            <div className="flex flex-wrap gap-2.5 pt-1">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs font-semibold text-slate-200">
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                <span>Performance Marketing</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs font-semibold text-slate-200">
                <Globe className="w-4 h-4 text-amber-400" />
                <span>Modern Web & UI/UX Design</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs font-semibold text-slate-200">
                <Palette className="w-4 h-4 text-indigo-400" />
                <span>Graphic & Brand Identity</span>
              </div>
            </div>

            {/* Call to Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <button
                onClick={onOpenContact}
                id="hero-cta-contact"
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-slate-950 font-bold text-sm shadow-xl shadow-amber-500/20 hover:shadow-amber-500/35 transition-all flex items-center justify-center gap-2 transform hover:-translate-y-0.5"
              >
                <span>Hire Joseph Tope</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenEstimator}
                id="hero-cta-estimator"
                className="px-5 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 hover:border-slate-700 font-semibold text-sm transition-all flex items-center justify-center gap-2 shadow-md"
              >
                <span>Project Scope & Budget Calculator</span>
              </button>

              <button
                onClick={onScrollToAudit}
                id="hero-cta-ai-audit"
                className="px-4 py-3.5 rounded-xl bg-indigo-950/60 hover:bg-indigo-900/80 text-indigo-200 border border-indigo-800/60 font-semibold text-sm transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span>Free AI Audit</span>
              </button>
            </div>

            {/* Quick Guarantee */}
            <div className="flex items-center gap-6 pt-2 text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>100% Custom Work</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Fast 14-Day Delivery</span>
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>ROI Guaranteed</span>
              </span>
            </div>

          </div>

          {/* Right Column: Visual Portrait & Cards */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Decorative Frame */}
              <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 via-indigo-600 to-amber-400 rounded-3xl blur-lg opacity-30 animate-pulse pointer-events-none" />

              <div className="relative rounded-3xl bg-slate-900 border border-slate-800/90 overflow-hidden shadow-2xl p-3">
                {/* Image */}
                <div className="relative h-96 sm:h-[420px] rounded-2xl overflow-hidden bg-slate-950">
                  <img
                    src={JOSEPH_TOPE_PROFILE.headshot}
                    alt="Joseph Tope - Digital Marketer & Designer"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                  
                  {/* Floating Overlay Badge: Title */}
                  <div className="absolute top-4 left-4 bg-slate-950/80 backdrop-blur-md px-3.5 py-2 rounded-xl border border-slate-800/80 flex items-center gap-2 shadow-lg">
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="text-xs font-bold text-slate-100">Joseph Tope</span>
                    <span className="text-[10px] text-amber-400 bg-amber-400/10 px-1.5 py-0.5 rounded font-mono">PRO</span>
                  </div>

                  {/* Floating Overlay Badge: Bottom Result Card */}
                  <div className="absolute bottom-4 left-4 right-4 bg-slate-900/90 backdrop-blur-md p-3.5 rounded-2xl border border-slate-800 shadow-xl flex items-center justify-between">
                    <div className="space-y-0.5">
                      <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Client Impact Record</p>
                      <p className="text-lg font-black text-white tracking-tight">$1.8M+ Generated</p>
                      <p className="text-xs text-amber-400 font-medium">3.4x Average Campaign ROAS</p>
                    </div>
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-300 flex items-center justify-center text-slate-950 font-bold text-sm shadow-md">
                      ★ 4.9
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Stat Widget */}
              <div className="absolute -bottom-6 -left-6 bg-slate-900/95 backdrop-blur-md p-3.5 rounded-2xl border border-slate-800 shadow-2xl hidden sm:flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">48+ Websites Built</p>
                  <p className="text-[11px] text-slate-400">Shopify • WordPress • React</p>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Stats Strip */}
        <div className="mt-16 pt-10 border-t border-slate-800/80 grid grid-cols-2 md:grid-cols-4 gap-6">
          {JOSEPH_TOPE_PROFILE.stats.map((stat, idx) => (
            <div key={idx} className="bg-slate-900/40 border border-slate-800/60 p-5 rounded-2xl text-center space-y-1 hover:border-slate-700/80 transition-colors">
              <p className="text-2xl sm:text-3xl font-black text-amber-400 tracking-tight">{stat.value}</p>
              <p className="text-xs font-medium text-slate-300">{stat.label}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
