import React from 'react';
import { ArrowUp, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 text-xs py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-amber-400 text-slate-950 font-black flex items-center justify-center text-sm">
                JT
              </div>
              <span className="text-white font-bold text-base">Joseph Tope</span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Digital Marketer, Website Designer & Graphic Designer delivering performance growth and distinct brand identities worldwide.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-2">
            <p className="text-slate-200 font-bold uppercase tracking-wider text-[11px]">Navigation</p>
            <ul className="space-y-1.5">
              <li><a href="#services" className="hover:text-amber-400 transition-colors">Services</a></li>
              <li><a href="#work" className="hover:text-amber-400 transition-colors">Case Studies</a></li>
              <li><a href="#ai-audit" className="hover:text-amber-400 transition-colors">AI Marketing Audit</a></li>
              <li><a href="#estimator" className="hover:text-amber-400 transition-colors">Scope Estimator</a></li>
            </ul>
          </div>

          {/* Core Pillars */}
          <div className="space-y-2">
            <p className="text-slate-200 font-bold uppercase tracking-wider text-[11px]">Services</p>
            <ul className="space-y-1.5">
              <li><span className="text-slate-300">Digital Marketing & Meta Ads</span></li>
              <li><span className="text-slate-300">Custom Website Design & Shopify</span></li>
              <li><span className="text-slate-300">Graphic Design & Brand Books</span></li>
              <li><span className="text-slate-300">SEO & Sales Funnels</span></li>
            </ul>
          </div>

          {/* Back to top */}
          <div className="space-y-3 flex flex-col items-start md:items-end justify-between">
            <button
              onClick={scrollToTop}
              className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 hover:text-white hover:border-amber-400 transition-all flex items-center gap-2"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 text-amber-400" />
            </button>
            <p className="text-[11px] text-slate-500">
              © {new Date().getFullYear()} Joseph Tope. All rights reserved.
            </p>
          </div>

        </div>

      </div>
    </footer>
  );
};
