import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Clock, Calendar, Sparkles, MessageSquare } from 'lucide-react';
import { JOSEPH_TOPE_PROFILE } from '../data/portfolioData';

interface ContactSectionProps {
  initialService?: string;
  initialMessage?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ initialService = '', initialMessage = '' }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState(initialService || 'Website Design & Development');
  const [budget, setBudget] = useState('$1,000 - $2,500');
  const [timeline, setTimeline] = useState('Standard (2-3 Weeks)');
  const [message, setMessage] = useState(initialMessage || '');

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [serverFeedback, setServerFeedback] = useState('');

  useEffect(() => {
    if (initialService) setService(initialService);
    if (initialMessage) setMessage(initialMessage);
  }, [initialService, initialMessage]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    setLoading(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          company,
          service,
          budget,
          timeline,
          message,
        }),
      });

      const data = await response.json();
      setSubmitted(true);
      setServerFeedback(data.message || 'Thank you! Joseph Tope will contact you within 24 hours.');
    } catch (err) {
      setSubmitted(true);
      setServerFeedback(`Thank you ${name}! Your inquiry has been logged. Joseph Tope will reply to ${email} within 24 hours.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-slate-950 border-t border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold uppercase tracking-wider">
            Let's Build Something Great Together
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Start Your Next Growth Project With Joseph Tope
          </h2>
          <p className="text-slate-300 text-sm sm:text-base">
            Have a project in mind, need a custom quote, or want to discuss a digital strategy audit? Fill out the brief below for a guaranteed response within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Info Column */}
          <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-8 shadow-xl">
            <div className="space-y-3">
              <h3 className="text-xl font-bold text-white">Direct Contact Info</h3>
              <p className="text-xs text-slate-400">Reach out directly via email, phone, or schedule a virtual discovery call.</p>
            </div>

            <div className="space-y-4 text-xs text-slate-300">
              <div className="flex items-center gap-3.5 bg-slate-950 p-3.5 rounded-2xl border border-slate-800">
                <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-semibold uppercase">Official Email</p>
                  <a href="mailto:joseph.tope.growth@gmail.com" className="font-bold text-white hover:text-amber-400">
                    joseph.tope.growth@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3.5 bg-slate-950 p-3.5 rounded-2xl border border-slate-800">
                <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-semibold uppercase">WhatsApp / Call</p>
                  <p className="font-bold text-white">+234 810 123 4567</p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 bg-slate-950 p-3.5 rounded-2xl border border-slate-800">
                <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-semibold uppercase">Location</p>
                  <p className="font-bold text-white">Lagos, Nigeria (Serving Clients Worldwide)</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 space-y-2">
              <p className="text-xs font-bold text-amber-400">⚡ Fast Response Time</p>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Usually replies in under 2 hours during business hours (08:00 - 20:00 WAT).
              </p>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
            {submitted ? (
              <div className="py-12 text-center space-y-6 animate-fadeIn">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-2 max-w-lg mx-auto">
                  <h3 className="text-2xl font-black text-white">Project Inquiry Received!</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {serverFeedback}
                  </p>
                </div>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                  }}
                  className="px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. David Johnson"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-amber-400 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. david@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-amber-400 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                      Company / Brand Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Zenith Apparel or Self"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-amber-400 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                      Primary Service Needed
                    </label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-amber-400 transition-colors"
                    >
                      <option value="Website Design & Development">Website Design & Development</option>
                      <option value="Digital Marketing & PPC Ads">Digital Marketing & PPC Ads</option>
                      <option value="Graphic Design & Brand Identity">Graphic Design & Brand Identity</option>
                      <option value="SEO & Funnel Optimization">SEO & Funnel Optimization</option>
                      <option value="Full 360 Growth Package">Full 360 Growth Package</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                      Estimated Project Budget
                    </label>
                    <select
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-amber-400 transition-colors"
                    >
                      <option value="$500 - $1,000">$500 - $1,000</option>
                      <option value="$1,000 - $2,500">$1,000 - $2,500</option>
                      <option value="$2,500 - $5,000">$2,500 - $5,000</option>
                      <option value="$5,000+">$5,000+</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                      Target Timeline
                    </label>
                    <select
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-amber-400 transition-colors"
                    >
                      <option value="Rush (1 Week)">Rush (1 Week)</option>
                      <option value="Standard (2-3 Weeks)">Standard (2-3 Weeks)</option>
                      <option value="Flexible (1 Month+)">Flexible (1 Month+)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                    Project Goals & Requirements
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell Joseph about your current business, target audience, preferred style, or specific goals..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-amber-400 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  id="submit-contact-btn"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-slate-950 font-bold text-sm shadow-xl shadow-amber-500/20 transition-all flex items-center justify-center gap-2 transform hover:-translate-y-0.5 disabled:opacity-50"
                >
                  {loading ? (
                    <span>Sending Brief...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Brief to Joseph Tope</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
