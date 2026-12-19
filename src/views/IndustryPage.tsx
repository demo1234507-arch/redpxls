"use client";

import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  TrendingUp, 
  MessageSquare,
  ShieldCheck,
  Star,
  Users,
  Youtube,
  Check,
  Zap,
  Code,
  ShoppingBag,
  Home,
  HeartPulse,
  BookOpen,
  Gamepad2,
  ChevronRight
} from 'lucide-react';
import { INDUSTRIES_SERVED, IndustryDetailItem } from '../data/industriesData';
import { FaqSection } from '../components/FaqSection';
import { PageSkeletonLoader } from '../components/PageSkeletonLoader';

interface IndustryPageProps {
  industryName: string;
  onStartProject: () => void;
  onNavSelect: (page: string) => void;
}

export const IndustryPage: React.FC<IndustryPageProps> = ({ industryName, onStartProject, onNavSelect }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [activeIndustryName, setActiveIndustryName] = useState<string>(industryName || 'SaaS & Tech Startups');

  useEffect(() => {
    setIsLoading(true);
    setActiveIndustryName(industryName || 'SaaS & Tech Startups');
    const timer = setTimeout(() => setIsLoading(false), 200);
    return () => clearTimeout(timer);
  }, [industryName]);

  if (isLoading) {
    return <PageSkeletonLoader type="industry" />;
  }

  // Find active industry
  const currentIndustry: IndustryDetailItem = 
    INDUSTRIES_SERVED.find(i => i.name === activeIndustryName) || 
    INDUSTRIES_SERVED.find(i => i.name.toLowerCase().includes(activeIndustryName.toLowerCase())) || 
    INDUSTRIES_SERVED[0];

  // Helper for industry icons
  const getIndustryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code': return <Code className="w-4 h-4" />;
      case 'ShoppingBag': return <ShoppingBag className="w-4 h-4" />;
      case 'Youtube': return <Youtube className="w-4 h-4" />;
      case 'Users': return <Users className="w-4 h-4" />;
      case 'TrendingUp': return <TrendingUp className="w-4 h-4" />;
      case 'Home': return <Home className="w-4 h-4" />;
      case 'HeartPulse': return <HeartPulse className="w-4 h-4" />;
      case 'BookOpen': return <BookOpen className="w-4 h-4" />;
      case 'Gamepad2': return <Gamepad2 className="w-4 h-4" />;
      default: return <Building2 className="w-4 h-4" />;
    }
  };

  return (
    <div className="w-full bg-[#fcf9f7] text-slate-900 pt-8 pb-20 font-['Plus_Jakarta_Sans',sans-serif]">
      
      {/* Breadcrumb Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-6">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <button onClick={() => onNavSelect('home')} className="hover:text-slate-900 transition-colors cursor-pointer">Home</button>
          <span>/</span>
          <button onClick={() => onNavSelect('Industries')} className="hover:text-slate-900 transition-colors cursor-pointer">Industries</button>
          <span>/</span>
          <span className="text-red-600 font-bold">{currentIndustry.name}</span>
        </div>
      </div>

      {/* ALL 9 INDUSTRIES TABS SWITCHER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-12">
        <div className="bg-white p-2 rounded-2xl border border-slate-200/80 shadow-xs flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {INDUSTRIES_SERVED.map((ind) => (
            <button
              key={ind.id}
              onClick={() => setActiveIndustryName(ind.name)}
              className={`px-3.5 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2 whitespace-nowrap transition-all cursor-pointer ${
                currentIndustry.id === ind.id
                  ? 'bg-red-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {getIndustryIcon(ind.iconName)}
              <span>{ind.name}</span>
            </button>
          ))}
        </div>
      </div>

  {/* HERO SECTION - CENTERED */}
<div className="max-w-5xl mx-auto px-4 sm:px-6 mb-16">
  <div className="flex flex-col items-center text-center space-y-6">

    {/* Industry Badge */}
    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-100 border border-red-200 text-red-700 font-extrabold text-xs uppercase tracking-wider">
      {getIndustryIcon(currentIndustry.iconName)}
      <span>
        Tailored for {currentIndustry.name}
      </span>
    </div>

    {/* Hero Headline */}
    <h1 className="max-w-4xl text-3xl sm:text-5xl lg:text-6xl font-black text-slate-950 font-heading tracking-tight leading-[1.15]">
      {currentIndustry.heroHeadline}
    </h1>

    {/* Hero Description */}
    <p className="max-w-3xl text-slate-600 text-base sm:text-lg leading-relaxed font-medium">
      {currentIndustry.heroSub}
    </p>

    {/* Key Deliverables */}
    <div className="pt-2 flex flex-col items-center w-full">

      <div className="text-xs font-bold uppercase text-slate-400 tracking-wider mb-4">
        Tailored Deliverables for {currentIndustry.name}
      </div>

      <div className="flex flex-wrap justify-center gap-3 max-w-4xl">
        {currentIndustry.keyDeliverables.map((del, i) => (
          <div
            key={i}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50 border border-slate-200 text-xs sm:text-sm font-semibold text-slate-800"
          >
            <div className="w-4 h-4 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0">
              <Check className="w-3 h-3" />
            </div>

            <span>{del}</span>
          </div>
        ))}
      </div>

    </div>

    {/* CTA + Stat */}
    <div className="pt-5 flex items-center justify-center gap-4 flex-wrap">

      <button
        onClick={onStartProject}
        className="bg-red-600 hover:bg-red-700 text-white font-bold text-sm px-8 py-3.5 rounded-full shadow-lg shadow-red-600/30 transition-all hover:scale-105 flex items-center gap-2 cursor-pointer"
      >
        <span>
          Launch {currentIndustry.name.split(' ')[0]} Campaign
        </span>

        <ArrowRight className="w-4 h-4" />
      </button>

      <span className="text-xs font-extrabold text-emerald-800 bg-emerald-100/80 px-3.5 py-2 rounded-full border border-emerald-200">
        {currentIndustry.statBadge}
      </span>

    </div>

  </div>
</div>

      {/* CHALLENGES vs REDPXLS SOLUTIONS COMPARISON */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Industry Pain Points */}
          <div className="bg-slate-950 text-white rounded-3xl p-8 border border-slate-800 shadow-xl space-y-6">
            <h2 className="text-xl font-extrabold font-heading text-red-400 flex items-center gap-2">
              <Zap className="w-5 h-5 text-red-500" />
              <span>Why Traditional Editing Fails {currentIndustry.name}</span>
            </h2>
            <ul className="space-y-4">
              {currentIndustry.challenges.map((pt, i) => (
                <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  <span className="w-2 h-2 rounded-full bg-red-500 mt-2 shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* REDPXLS Solutions Blueprint */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200/90 shadow-xl space-y-6">
            <h2 className="text-xl font-extrabold font-heading text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>The REDPXLS Solution Blueprint</span>
            </h2>
            <div className="space-y-4">
              {currentIndustry.solutions.map((sol, i) => (
                <div key={i} className="p-4 bg-slate-50 rounded-2xl border border-slate-200/60 space-y-1">
                  <div className="font-bold text-sm text-slate-900 font-heading">{sol.title}</div>
                  <div className="text-xs text-slate-600 leading-relaxed">{sol.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      

      {/* FAQ SECTION */}
      <FaqSection onStartProject={onStartProject} />
    </div>
  );
};
