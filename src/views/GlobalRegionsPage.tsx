"use client";

import React, { useState, useEffect } from 'react';
import { 
  Globe, 
  Clock, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight, 
  Zap, 
  Building2, 
  Star, 
  Lock, 
  Target, 
  Award, 
  Users, 
  Home, 
  Check, 
  DollarSign,
  ChevronRight,
  PhoneCall,
  Calendar
} from 'lucide-react';
import { REGIONAL_INBOUND_HUBS, RegionalHubData } from '../data/regionalInboundData';
import { FaqSection } from '../components/FaqSection';
import { PageSkeletonLoader } from '../components/PageSkeletonLoader';

interface GlobalRegionsPageProps {
  initialRegionCode?: 'US' | 'UK' | 'CA' | 'EU';
  onStartProject: () => void;
  onNavSelect: (page: string) => void;
}

export const GlobalRegionsPage: React.FC<GlobalRegionsPageProps> = ({ 
  initialRegionCode = 'US', 
  onStartProject, 
  onNavSelect 
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [activeCode, setActiveCode] = useState<'US' | 'UK' | 'CA' | 'EU'>(initialRegionCode);
  const [currencyRate, setCurrencyRate] = useState<number>(1);

  useEffect(() => {
    setIsLoading(true);
    setActiveCode(initialRegionCode);
    const timer = setTimeout(() => setIsLoading(false), 200);
    return () => clearTimeout(timer);
  }, [initialRegionCode]);

  const currentRegion: RegionalHubData = 
    REGIONAL_INBOUND_HUBS.find(r => r.code === activeCode) || REGIONAL_INBOUND_HUBS[0];

  if (isLoading) {
    return <PageSkeletonLoader type="industry" />;
  }

  // Get localized icon
  const getPerkIcon = (iconName: string) => {
    switch (iconName) {
      case 'Clock': return <Clock className="w-5 h-5 text-red-600" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5 text-emerald-600" />;
      case 'Target': return <Target className="w-5 h-5 text-rose-600" />;
      case 'Award': return <Award className="w-5 h-5 text-amber-600" />;
      case 'Users': return <Users className="w-5 h-5 text-red-600" />;
      case 'Lock': return <Lock className="w-5 h-5 text-red-600" />;
      case 'Home': return <Home className="w-5 h-5 text-indigo-600" />;
      default: return <Globe className="w-5 h-5 text-red-600" />;
    }
  };

  return (
    <div className="w-full bg-[#fdfaf8] text-slate-900 pt-8 pb-20 font-['Plus_Jakarta_Sans',sans-serif]">
      
      {/* Breadcrumb Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-6">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <button onClick={() => onNavSelect('home')} className="hover:text-slate-900 transition-colors cursor-pointer">Home</button>
          <span>/</span>
          <span className="text-slate-600">Global Coverage</span>
          <span>/</span>
          <span className="text-red-600 font-bold">{currentRegion.countryName} Inbound Hub</span>
        </div>
      </div>

      {/* REGIONAL SELECTOR TABS HEADER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-12">
        <div className="bg-white p-2.5 rounded-3xl border border-slate-200/90 shadow-md grid grid-cols-2 md:grid-cols-4 gap-2">
          {REGIONAL_INBOUND_HUBS.map((reg) => {
            const isSelected = reg.code === activeCode;
            return (
              <button
                key={reg.id}
                onClick={() => setActiveCode(reg.code)}
                className={`p-3.5 rounded-2xl flex items-center gap-3 transition-all cursor-pointer text-left ${
                  isSelected
                    ? 'bg-red-600 text-white shadow-lg shadow-red-600/30 scale-[1.02]'
                    : 'bg-slate-50/80 text-slate-700 hover:bg-slate-100 border border-slate-200/60'
                }`}
              >
                <span className="text-2xl">{reg.flagEmoji}</span>
                <div>
                  <div className="font-extrabold text-xs sm:text-sm">{reg.countryName.split(' ')[0]}</div>
                  <div className={`text-[10px] font-medium ${isSelected ? 'text-red-100' : 'text-slate-500'}`}>
                    {reg.currencyCode} ({reg.currencySymbol}) Invoicing
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* HERO SECTION FOR SELECTED REGION */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-16">
        <div className="bg-slate-950 text-white rounded-3xl p-8 sm:p-14 border border-slate-800 shadow-2xl relative overflow-hidden">
          
          {/* Subtle Ambient Background */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Hero */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center gap-2 bg-red-600/30 text-red-400 border border-red-500/40 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider">
                  <span>{currentRegion.flagEmoji}</span>
                  <span>Dedicated {currentRegion.countryName} Hub</span>
                </span>
                <span className="inline-flex items-center gap-1.5 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-bold">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{currentRegion.activeHours}</span>
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black font-heading tracking-tight text-white leading-tight">
                {currentRegion.heroTitle}
              </h1>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-medium">
                {currentRegion.heroSubtitle}
              </p>

              {/* Compliance Badges Pill List */}
              <div className="space-y-2 pt-2">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Regional Compliance & Tax Guarantee:</div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  {currentRegion.complianceBadges.map((badge, idx) => (
                    <span key={idx} className="inline-flex items-center gap-2 text-xs font-bold text-slate-200 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-full">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{badge}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex items-center gap-4 flex-wrap">
                <button
                  onClick={onStartProject}
                  className="bg-red-600 hover:bg-red-700 text-white font-extrabold text-sm px-8 py-4 rounded-full shadow-lg shadow-red-600/40 transition-all hover:scale-105 flex items-center gap-2 cursor-pointer"
                >
                  <span>Book {currentRegion.countryName.split(' ')[0]} Discovery Call</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => onNavSelect('Pricing Calculator')}
                  className="bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs font-bold px-5 py-4 rounded-full transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <span>View Rates in {currentRegion.currencyCode} ({currentRegion.currencySymbol})</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Right Regional Summary Card */}
            <div className="lg:col-span-5 bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="text-3xl">{currentRegion.flagEmoji}</span>
                  <div>
                    <div className="font-extrabold text-sm text-white">{currentRegion.countryName}</div>
                    <div className="text-xs text-slate-400">Timezones Covered</div>
                  </div>
                </div>
                <span className="text-xs font-extrabold text-red-400 bg-red-950 px-3 py-1 rounded-full border border-red-800/80">
                  Active Now
                </span>
              </div>

              {/* Covered Timezones List */}
              <div className="space-y-2">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Synchronized Timezones:</div>
                <div className="space-y-1.5">
                  {currentRegion.timezones.map((tz, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                      <div className="w-2 h-2 rounded-full bg-emerald-400" />
                      <span>{tz}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Popular Services in Region */}
              <div className="space-y-2 pt-2 border-t border-slate-800">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Top Inbound Services in {currentRegion.countryName.split(' ')[0]}:</div>
                <div className="space-y-1.5">
                  {currentRegion.popularServicesInRegion.map((serv, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs font-bold text-slate-200">
                      <Check className="w-3.5 h-3.5 text-red-500 shrink-0" />
                      <span>{serv}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* REGIONAL ADVANTAGES GRID */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-4xl font-black text-slate-950 font-heading">
            Tailored execution for {currentRegion.countryName} businesses.
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Why leading brands and high-margin agencies in {currentRegion.countryName} choose Redpxls over local hiring or generic marketplaces.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {currentRegion.regionalPerks.map((perk, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-xs hover:shadow-xl hover:border-red-200 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center font-bold">
                  {getPerkIcon(perk.iconName)}
                </div>
                <h3 className="font-extrabold text-base text-slate-900 font-heading">
                  {perk.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {perk.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

     

      {/* FAQ SECTION */}
      <FaqSection onStartProject={onStartProject} />
    </div>
  );
};
