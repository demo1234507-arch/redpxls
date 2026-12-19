"use client";

import React, { useState, useEffect } from 'react';
import { 
  Clapperboard, 
  Palette, 
  Volume2, 
  Sparkles, 
  Play, 
  Subtitles, 
  Film, 
  LayoutGrid, 
  Video,
  ArrowRight,
  Clock,
  CheckCircle2,
  Zap,
  Code,
  Globe,
  Smartphone,
  Search,
  Target,
  Presentation,
  Box,
  PenTool,
  Youtube,
  ShieldCheck,
  Check,
  ChevronRight
} from 'lucide-react';
import { NICHE_VIDEO_SERVICES, NicheServiceItem } from '../data/nicheServicesData';
import { FaqSection } from '../components/FaqSection';
import { PageSkeletonLoader } from '../components/PageSkeletonLoader';

interface ServicePageProps {
  serviceSlug: string;
  onStartProject: () => void;
  onNavSelect: (page: string) => void;
}

export const ServicePage: React.FC<ServicePageProps> = ({ serviceSlug, onStartProject, onNavSelect }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSlug, setActiveSlug] = useState<string>(serviceSlug || 'short-form-viral-reels');

  useEffect(() => {
    setIsLoading(true);
    setActiveSlug(serviceSlug || 'short-form-viral-reels');
    const timer = setTimeout(() => setIsLoading(false), 200);
    return () => clearTimeout(timer);
  }, [serviceSlug]);

  if (isLoading) {
    return <PageSkeletonLoader type="service" />;
  }

  // Find active niche service
  const currentService: NicheServiceItem = 
    NICHE_VIDEO_SERVICES.find(s => s.slug === activeSlug) || 
    NICHE_VIDEO_SERVICES.find(s => s.slug.includes(activeSlug)) || 
    NICHE_VIDEO_SERVICES[0];

  return (
    <div className="w-full bg-[#fdfaf8] text-slate-900 pt-8 pb-20 font-['Plus_Jakarta_Sans',sans-serif]">
      
      {/* Breadcrumb Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-6">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <button onClick={() => onNavSelect('home')} className="hover:text-slate-900 transition-colors cursor-pointer">Home</button>
          <span>/</span>
          <button onClick={() => onNavSelect('Services')} className="hover:text-slate-900 transition-colors cursor-pointer">Services</button>
          <span>/</span>
          <span className="text-red-600 font-bold">{currentService.title}</span>
        </div>
      </div>

      {/* NICHE SERVICES SELECTOR BAR */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-10">
        <div className="bg-white p-2 rounded-2xl border border-slate-200/80 shadow-xs flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {NICHE_VIDEO_SERVICES.map((s) => (
            <button
              key={s.id}
              onClick={() => setActiveSlug(s.slug)}
              className={`px-3.5 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all cursor-pointer ${
                currentService.id === s.id
                  ? 'bg-red-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {s.title.split(' ')[0]} {s.title.split(' ')[1]}
            </button>
          ))}
        </div>
      </div>

     {/* HERO CONTENT - CENTERED */}
<div className="max-w-5xl mx-auto px-4 sm:px-6 mb-16">
  <div className="flex flex-col items-center text-center space-y-6">

    {/* Badge */}
    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-100/80 border border-red-200 text-red-700 font-extrabold text-xs uppercase tracking-wider">
      <Zap className="w-3.5 h-3.5 fill-red-600 text-red-600" />
      <span>
        {currentService.badge} ({currentService.turnaround})
      </span>
    </div>

    {/* Title */}
    <h1 className="max-w-4xl text-3xl sm:text-5xl lg:text-6xl font-black text-slate-950 font-heading tracking-tight leading-[1.15]">
      {currentService.title}
    </h1>

    {/* Description */}
    <p className="max-w-3xl text-slate-600 text-base sm:text-lg leading-relaxed font-medium">
      {currentService.fullDesc}
    </p>

    {/* Key Deliverables */}
    <div className="pt-2 flex flex-col items-center">
      <div className="text-xs font-bold uppercase text-slate-400 tracking-wider mb-4">
        Included Deliverables
      </div>

      <div className="flex flex-wrap justify-center gap-3 max-w-3xl">
        {currentService.keyDeliverables.map((del, i) => (
          <div
            key={i}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50 border border-slate-200 text-xs sm:text-sm font-semibold text-slate-800"
          >
            <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
              <Check className="w-3 h-3" />
            </div>

            <span>{del}</span>
          </div>
        ))}
      </div>
    </div>

    {/* CTA */}
    <div className="pt-5 flex items-center justify-center gap-4 flex-wrap">

      <button
        onClick={onStartProject}
        className="bg-red-600 hover:bg-red-700 text-white font-bold text-sm px-8 py-3.5 rounded-full shadow-[0_8px_25px_rgba(239,68,68,0.35)] hover:shadow-[0_10px_30px_rgba(239,68,68,0.45)] transition-all hover:scale-105 flex items-center gap-2 cursor-pointer"
      >
        <span>
          Start Your {currentService.title.split(' ')[0]} Project
        </span>

        <ArrowRight className="w-4 h-4" />
      </button>

      <span className="text-xs font-bold text-red-600 bg-red-50 px-3.5 py-2 rounded-full border border-red-100">
        {currentService.metrics}
      </span>

    </div>

  </div>
</div>

      {/* CORE FEATURES BREAKDOWN GRID */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-20">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 font-heading">
            Why creators & brands choose our {currentService.title.split(' ')[0]} edits.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {currentService.featuresList.map((feat, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-xs hover:shadow-xl hover:border-red-200 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center font-bold">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-base text-slate-900 font-heading">
                  {feat.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 24-HOUR WORKFLOW TIMELINE */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-20">
        <div className="bg-slate-950 text-white rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-2xl">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold text-red-400 bg-red-950/80 px-3 py-1 rounded-full uppercase tracking-wider border border-red-800/60">
              Execution Timeline
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white font-heading mt-3">
              How your project gets delivered in 24 hours.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {currentService.processSteps.map((step, idx) => (
              <div key={idx} className="bg-slate-900/90 p-6 rounded-2xl border border-slate-800 relative">
                <span className="text-3xl font-black text-red-500 font-heading">{step.step}</span>
                <h3 className="text-lg font-bold text-white mt-2 font-heading">{step.title}</h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ SECTION */}
      <FaqSection onStartProject={onStartProject} />
    </div>
  );
};
