import React, { useState, useMemo } from 'react';
import { Calculator, Check, ArrowRight, Clock, Sparkles, ShieldCheck, DollarSign } from 'lucide-react';
import { ProjectCategory } from '../types';

interface ProjectEstimatorProps {
  onSendEstimateToContact: (estimateDetails: {
    serviceName: string;
    addons: string[];
    timeline: string;
    totalPrice: number;
  }) => void;
}

interface AddonOption {
  id: string;
  name: string;
  price: number;
  category: ProjectCategory | 'all';
}

const ADDON_OPTIONS: AddonOption[] = [
  { id: 'seo-audit', name: 'Comprehensive Technical SEO & Schema Markup', price: 250, category: 'web-design' },
  { id: 'ad-creatives', name: '10 Custom Meta & Google Video/Graphic Ad Creatives', price: 350, category: 'digital-marketing' },
  { id: 'brand-book', name: '30-Page Brand Identity Book & Usage Guidelines', price: 300, category: 'graphic-design' },
  { id: 'copywriting', name: 'Full Web & Landing Page Sales Copywriting', price: 300, category: 'all' },
  { id: 'email-funnel', name: '5-Step Klaviyo/Mailchimp Lead Nurture Sequence', price: 250, category: 'digital-marketing' },
  { id: 'pitch-deck', name: '20-Slide Investor Pitch Deck Design', price: 400, category: 'graphic-design' },
  { id: 'speed-boost', name: 'Sub-2 Second Load Speed & Core Web Vitals Fix', price: 200, category: 'web-design' },
  { id: 'ongoing-mgmt', name: 'Monthly Campaign & Ad Management Retainer', price: 600, category: 'all' }
];

export const ProjectEstimator: React.FC<ProjectEstimatorProps> = ({ onSendEstimateToContact }) => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('web-design');
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['copywriting']);
  const [timeline, setTimeline] = useState<'rush' | 'standard' | 'flexible'>('standard');

  const basePrice = useMemo(() => {
    switch (selectedCategory) {
      case 'digital-marketing': return 750;
      case 'web-design': return 950;
      case 'graphic-design': return 500;
      case 'all': return 1800; // 360 Full Package
      default: return 950;
    }
  }, [selectedCategory]);

  const addonsPrice = useMemo(() => {
    return selectedAddons.reduce((sum, addonId) => {
      const option = ADDON_OPTIONS.find((a) => a.id === addonId);
      return sum + (option ? option.price : 0);
    }, 0);
  }, [selectedAddons]);

  const timelineMultiplier = useMemo(() => {
    if (timeline === 'rush') return 1.25; // 25% rush fee
    if (timeline === 'flexible') return 0.95; // 5% discount
    return 1.0;
  }, [timeline]);

  const calculatedTotal = useMemo(() => {
    return Math.round((basePrice + addonsPrice) * timelineMultiplier);
  }, [basePrice, addonsPrice, timelineMultiplier]);

  const toggleAddon = (addonId: string) => {
    if (selectedAddons.includes(addonId)) {
      setSelectedAddons(selectedAddons.filter((id) => id !== addonId));
    } else {
      setSelectedAddons([...selectedAddons, addonId]);
    }
  };

  const getServiceName = () => {
    switch (selectedCategory) {
      case 'digital-marketing': return 'Digital Marketing & Growth Campaigns';
      case 'web-design': return 'Custom Website Design & E-commerce';
      case 'graphic-design': return 'Graphic Design & Brand Identity';
      case 'all': return 'Full 360° Growth & Branding Package';
      default: return 'Custom Digital Services';
    }
  };

  const handleApplyEstimate = () => {
    const addonNames = selectedAddons.map((id) => ADDON_OPTIONS.find((a) => a.id === id)?.name || id);
    onSendEstimateToContact({
      serviceName: getServiceName(),
      addons: addonNames,
      timeline: timeline === 'rush' ? 'Rush (7-10 Days)' : timeline === 'flexible' ? 'Flexible (3-4 Weeks)' : 'Standard (14 Days)',
      totalPrice: calculatedTotal
    });
  };

  return (
    <section id="estimator" className="py-24 bg-slate-950 relative border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider">
            <Calculator className="w-3.5 h-3.5" />
            <span>Interactive Project Estimator</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Calculate Your Project Scope & Budget Instantly
          </h2>
          <p className="text-slate-300 text-sm sm:text-base">
            Configure your project requirements below to see an instant turnaround estimate and pricing breakdown with Joseph Tope.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Column */}
          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-8 shadow-xl">
            
            {/* Step 1: Core Service Pillar */}
            <div className="space-y-3">
              <label className="block text-xs font-bold text-amber-400 uppercase tracking-wider">
                Step 1: Select Primary Service Pillar
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={() => setSelectedCategory('web-design')}
                  className={`p-4 rounded-2xl border text-left transition-all ${
                    selectedCategory === 'web-design'
                      ? 'bg-amber-500/10 border-amber-400 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <p className="font-bold text-sm">Website Design & UX</p>
                  <p className="text-[11px] text-slate-400 mt-1">Shopify, WordPress, Landing Pages</p>
                  <p className="text-xs font-bold text-amber-400 mt-2">From $950</p>
                </button>

                <button
                  onClick={() => setSelectedCategory('digital-marketing')}
                  className={`p-4 rounded-2xl border text-left transition-all ${
                    selectedCategory === 'digital-marketing'
                      ? 'bg-amber-500/10 border-amber-400 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <p className="font-bold text-sm">Digital Marketing Ads</p>
                  <p className="text-[11px] text-slate-400 mt-1">Meta PPC, Funnels, SEO & Email</p>
                  <p className="text-xs font-bold text-amber-400 mt-2">From $750</p>
                </button>

                <button
                  onClick={() => setSelectedCategory('graphic-design')}
                  className={`p-4 rounded-2xl border text-left transition-all ${
                    selectedCategory === 'graphic-design'
                      ? 'bg-amber-500/10 border-amber-400 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <p className="font-bold text-sm">Graphic Design & Brand</p>
                  <p className="text-[11px] text-slate-400 mt-1">Logos, Brand Book, Social Kits</p>
                  <p className="text-xs font-bold text-amber-400 mt-2">From $500</p>
                </button>

                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`p-4 rounded-2xl border text-left transition-all ${
                    selectedCategory === 'all'
                      ? 'bg-amber-500/10 border-amber-400 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <p className="font-bold text-sm flex items-center justify-between">
                    <span>Full 360° Growth Kit</span>
                    <span className="text-[10px] bg-amber-400 text-slate-950 px-1.5 py-0.5 rounded font-black">POPULAR</span>
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1">Web + Marketing + Graphics</p>
                  <p className="text-xs font-bold text-amber-400 mt-2">From $1,800</p>
                </button>
              </div>
            </div>

            {/* Step 2: Add-on Features */}
            <div className="space-y-3">
              <label className="block text-xs font-bold text-amber-400 uppercase tracking-wider">
                Step 2: Customize Optional Add-ons
              </label>
              <div className="space-y-2">
                {ADDON_OPTIONS.map((addon) => {
                  const isChecked = selectedAddons.includes(addon.id);
                  return (
                    <div
                      key={addon.id}
                      onClick={() => toggleAddon(addon.id)}
                      className={`p-3 rounded-xl border cursor-pointer flex items-center justify-between transition-all ${
                        isChecked
                          ? 'bg-slate-950 border-amber-500/60 text-white'
                          : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                            isChecked ? 'bg-amber-400 border-amber-400 text-slate-950' : 'border-slate-700'
                          }`}
                        >
                          {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                        <span className="text-xs font-semibold">{addon.name}</span>
                      </div>
                      <span className="text-xs font-bold text-amber-400">+${addon.price}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Delivery Timeline */}
            <div className="space-y-3">
              <label className="block text-xs font-bold text-amber-400 uppercase tracking-wider">
                Step 3: Target Turnaround Speed
              </label>
              <div className="grid grid-cols-3 gap-3">
                <button
                  onClick={() => setTimeline('rush')}
                  className={`p-3 rounded-xl border text-center text-xs font-bold transition-all ${
                    timeline === 'rush'
                      ? 'bg-amber-400 text-slate-950 border-amber-400'
                      : 'bg-slate-950 text-slate-300 border-slate-800'
                  }`}
                >
                  ⚡ Rush (7 Days)
                </button>
                <button
                  onClick={() => setTimeline('standard')}
                  className={`p-3 rounded-xl border text-center text-xs font-bold transition-all ${
                    timeline === 'standard'
                      ? 'bg-amber-400 text-slate-950 border-amber-400'
                      : 'bg-slate-950 text-slate-300 border-slate-800'
                  }`}
                >
                  🚀 Standard (14 Days)
                </button>
                <button
                  onClick={() => setTimeline('flexible')}
                  className={`p-3 rounded-xl border text-center text-xs font-bold transition-all ${
                    timeline === 'flexible'
                      ? 'bg-amber-400 text-slate-950 border-amber-400'
                      : 'bg-slate-950 text-slate-300 border-slate-800'
                  }`}
                >
                  🌱 Flexible (3-4 Wks)
                </button>
              </div>
            </div>

          </div>

          {/* Estimate Result Summary Column */}
          <div className="lg:col-span-5 bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl sticky top-28">
            <div className="border-b border-slate-800 pb-4 space-y-1">
              <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">Estimate Summary</span>
              <h3 className="text-2xl font-black text-white">{getServiceName()}</h3>
            </div>

            {/* Price Box */}
            <div className="bg-slate-950 p-6 rounded-2xl border border-amber-500/30 text-center space-y-2 shadow-inner">
              <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Estimated Project Investment</span>
              <div className="text-4xl sm:text-5xl font-black text-amber-400 tracking-tight">
                ${calculatedTotal.toLocaleString()}
              </div>
              <p className="text-[11px] text-slate-400">
                Turnaround: <strong className="text-white">{timeline === 'rush' ? '7-10 Days' : timeline === 'flexible' ? '21-30 Days' : '14 Days'}</strong>
              </p>
            </div>

            {/* Selected Breakdown */}
            <div className="space-y-3">
              <p className="text-xs font-bold text-slate-300 uppercase tracking-wider">Package Inclusions:</p>
              <div className="space-y-2 text-xs text-slate-300">
                <div className="flex justify-between py-1 border-b border-slate-800">
                  <span>Base Pillar Service</span>
                  <span className="font-bold text-white">${basePrice}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-800">
                  <span>Add-ons ({selectedAddons.length})</span>
                  <span className="font-bold text-white">${addonsPrice}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-800">
                  <span>Timeline Speed Adjust</span>
                  <span className="font-bold text-white">
                    {timeline === 'rush' ? '+25%' : timeline === 'flexible' ? '-5%' : 'Standard'}
                  </span>
                </div>
              </div>
            </div>

            {/* Action */}
            <button
              onClick={handleApplyEstimate}
              id="apply-estimate-btn"
              className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-slate-950 font-bold text-sm shadow-xl shadow-amber-500/20 transition-all flex items-center justify-center gap-2 transform hover:-translate-y-0.5"
            >
              <span>Book Strategy Session With This Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <p className="text-[11px] text-slate-400 text-center flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Includes 100% Satisfaction Guarantee & Source Files</span>
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
