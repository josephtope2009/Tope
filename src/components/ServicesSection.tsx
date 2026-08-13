import React, { useState } from 'react';
import { SERVICE_PACKAGES, JOSEPH_TOPE_PROFILE } from '../data/portfolioData';
import { TrendingUp, Globe, Palette, Check, ArrowRight, Clock, DollarSign, Sparkles } from 'lucide-react';
import { ProjectCategory } from '../types';

interface ServicesSectionProps {
  onSelectService: (serviceId: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const [activeTab, setActiveTab] = useState<ProjectCategory>('all');

  const filteredServices = activeTab === 'all'
    ? SERVICE_PACKAGES
    : SERVICE_PACKAGES.filter((s) => s.category === activeTab);

  const getCategoryIcon = (category: ProjectCategory) => {
    switch (category) {
      case 'digital-marketing':
        return <TrendingUp className="w-5 h-5 text-emerald-400" />;
      case 'web-design':
        return <Globe className="w-5 h-5 text-amber-400" />;
      case 'graphic-design':
        return <Palette className="w-5 h-5 text-indigo-400" />;
      default:
        return <Sparkles className="w-5 h-5 text-amber-400" />;
    }
  };

  return (
    <section id="services" className="py-24 bg-slate-900/60 border-t border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider">
            Services & Expertise
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Comprehensive Digital Solutions for Business Growth
          </h2>
          <p className="text-slate-300 text-base leading-relaxed">
            Whether you need a high-ROI digital ad campaign, a custom website redesign, or an iconic graphic brand identity, Joseph Tope delivers end-to-end expertise.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'all'
                  ? 'bg-amber-400 text-slate-950 shadow-md shadow-amber-500/10'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              All Services (3 Pillars)
            </button>
            <button
              onClick={() => setActiveTab('digital-marketing')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'digital-marketing'
                  ? 'bg-amber-400 text-slate-950 shadow-md shadow-amber-500/10'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Digital Marketing</span>
            </button>
            <button
              onClick={() => setActiveTab('web-design')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'web-design'
                  ? 'bg-amber-400 text-slate-950 shadow-md shadow-amber-500/10'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Website Design</span>
            </button>
            <button
              onClick={() => setActiveTab('graphic-design')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'graphic-design'
                  ? 'bg-amber-400 text-slate-950 shadow-md shadow-amber-500/10'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              <Palette className="w-3.5 h-3.5" />
              <span>Graphic Design</span>
            </button>
          </div>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="bg-slate-950 rounded-3xl border border-slate-800/90 p-6 lg:p-8 flex flex-col justify-between hover:border-slate-700 transition-all duration-300 hover:shadow-2xl hover:shadow-amber-500/5 group"
            >
              <div className="space-y-6">
                
                {/* Header Top */}
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center shadow-inner group-hover:border-amber-500/50 transition-colors">
                    {getCategoryIcon(service.category)}
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Starting From</span>
                    <p className="text-xl font-black text-amber-400">${service.startingPrice}</p>
                  </div>
                </div>

                {/* Service Title & Description */}
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-amber-300 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs font-semibold text-amber-400/90">{service.tagline}</p>
                  <p className="text-xs text-slate-300 leading-relaxed pt-1">
                    {service.description}
                  </p>
                </div>

                {/* Key Features Checkmarks */}
                <div className="space-y-2.5 pt-2 border-t border-slate-900">
                  <p className="text-xs font-bold text-slate-300 uppercase tracking-wider">What's Included:</p>
                  <ul className="space-y-2">
                    {service.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Delivery Time Pill */}
                <div className="flex items-center gap-2 pt-2 text-xs text-slate-400 bg-slate-900/60 p-2.5 rounded-xl border border-slate-800/80">
                  <Clock className="w-4 h-4 text-amber-400" />
                  <span>Turnaround Time: <strong className="text-slate-200">{service.deliverableTime}</strong></span>
                </div>

              </div>

              {/* Card Footer Button */}
              <div className="pt-8 mt-6 border-t border-slate-900">
                <button
                  onClick={() => onSelectService(service.id)}
                  id={`select-service-${service.id}`}
                  className="w-full py-3 rounded-xl bg-slate-900 hover:bg-amber-400 text-slate-200 hover:text-slate-950 font-bold text-xs border border-slate-800 hover:border-amber-400 transition-all flex items-center justify-center gap-2 group-hover:shadow-lg"
                >
                  <span>Request {service.title.split('&')[0]}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Tools & Technologies Strip */}
        <div className="mt-16 bg-slate-950 border border-slate-800/80 rounded-3xl p-6 md:p-8 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-900 pb-4">
            <div>
              <h4 className="text-lg font-bold text-white">Joseph's Preferred Tech Stack & Tools</h4>
              <p className="text-xs text-slate-400">Industry-standard tools for design, analytics, e-commerce & advertising</p>
            </div>
            <span className="text-xs text-amber-400 font-semibold bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
              Mastered & Certified
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 pt-2">
            {JOSEPH_TOPE_PROFILE.tools.map((tool, idx) => (
              <div
                key={idx}
                className="bg-slate-900/80 border border-slate-800/80 rounded-xl p-3 flex items-center gap-2.5 text-xs text-slate-200 hover:border-amber-500/40 hover:bg-slate-900 transition-all"
              >
                <div className="w-2 h-2 rounded-full bg-amber-400" />
                <div className="truncate">
                  <p className="font-semibold truncate">{tool.name}</p>
                  <p className="text-[10px] text-slate-400 truncate">{tool.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
