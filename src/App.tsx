/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioGrid } from './components/PortfolioGrid';
import { AIAuditTool } from './components/AIAuditTool';
import { ProjectEstimator } from './components/ProjectEstimator';
import { ProcessSection } from './components/ProcessSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { AuditResult } from './types';

export default function App() {
  const [selectedContactService, setSelectedContactService] = useState('Website Design & Development');
  const [prefilledMessage, setPrefilledMessage] = useState('');

  const handleOpenEstimator = () => {
    const el = document.getElementById('estimator');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleScrollToAudit = () => {
    const el = document.getElementById('ai-audit');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectServiceFromCard = (serviceId: string) => {
    switch (serviceId) {
      case 'digital-marketing':
        setSelectedContactService('Digital Marketing & PPC Ads');
        break;
      case 'website-design':
        setSelectedContactService('Website Design & Development');
        break;
      case 'graphic-design':
        setSelectedContactService('Graphic Design & Brand Identity');
        break;
      default:
        setSelectedContactService('Website Design & Development');
    }
    handleOpenContact();
  };

  const handleStartProjectWithTitle = (projectTitle: string) => {
    setSelectedContactService('Website Design & Development');
    setPrefilledMessage(`Hi Joseph, I saw your case study for "${projectTitle}" in your portfolio and would like to build a similar project for my brand.`);
    handleOpenContact();
  };

  const handleApplyAuditToQuote = (auditData: AuditResult, websiteUrl: string) => {
    setSelectedContactService('Digital Marketing & PPC Ads');
    setPrefilledMessage(
      `Hi Joseph, I ran your AI Marketing Audit for "${websiteUrl || 'my website'}". The audit scored ${auditData.websiteScore}/100 and suggested:\n- ${auditData.marketingStrategy.slice(0, 2).join('\n- ')}\nI would like to hire you to implement these growth recommendations.`
    );
    handleOpenContact();
  };

  const handleSendEstimateToContact = (estimateDetails: {
    serviceName: string;
    addons: string[];
    timeline: string;
    totalPrice: number;
  }) => {
    setSelectedContactService(estimateDetails.serviceName);
    setPrefilledMessage(
      `Hi Joseph, I configured an estimated quote using your Project Calculator for "${estimateDetails.serviceName}".\nAdd-ons requested: ${estimateDetails.addons.join(', ') || 'None'}\nTimeline: ${estimateDetails.timeline}\nEstimated Investment: $${estimateDetails.totalPrice.toLocaleString()}\nLet's schedule a call to finalize scope.`
    );
    handleOpenContact();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-amber-400 selection:text-slate-950">
      {/* Top Sticky Header Navbar */}
      <Navbar
        onOpenEstimator={handleOpenEstimator}
        onOpenContact={handleOpenContact}
      />

      <main>
        {/* Hero Section */}
        <Hero
          onOpenEstimator={handleOpenEstimator}
          onOpenContact={handleOpenContact}
          onScrollToAudit={handleScrollToAudit}
        />

        {/* Core Services Pillars */}
        <ServicesSection onSelectService={handleSelectServiceFromCard} />

        {/* Selected Portfolio & Case Studies */}
        <PortfolioGrid onStartProjectWithTitle={handleStartProjectWithTitle} />

        {/* Interactive AI Marketing Audit Tool */}
        <AIAuditTool onApplyAuditToQuote={handleApplyAuditToQuote} />

        {/* Project Scope & Budget Estimator */}
        <ProjectEstimator onSendEstimateToContact={handleSendEstimateToContact} />

        {/* Execution Workflow / Process */}
        <ProcessSection onOpenContact={handleOpenContact} />

        {/* Testimonials & Client Endorsements */}
        <TestimonialsSection />

        {/* About Joseph Tope */}
        <AboutSection onOpenContact={handleOpenContact} />

        {/* Contact & Consultation Brief Form */}
        <ContactSection
          initialService={selectedContactService}
          initialMessage={prefilledMessage}
        />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
