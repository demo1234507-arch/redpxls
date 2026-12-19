"use client";

import React, { useState } from 'react';
import { 
  Calculator, 
  DollarSign, 
  Clock, 
  Check, 
  ArrowRight, 
  TrendingUp, 
  ShieldCheck, 
  Sparkles, 
  PieChart, 
  Repeat, 
  HelpCircle,
  FileText
} from 'lucide-react';
import { FaqSection } from '../components/FaqSection';

interface FreeToolsPageProps {
  onStartProject: () => void;
  onNavSelect: (page: string) => void;
}

export const FreeToolsPage: React.FC<FreeToolsPageProps> = ({ 
  onStartProject, 
  onNavSelect 
}) => {
  const [activeTab, setActiveTab] = useState<'roi' | 'cost' | 'repurpose' | 'timeline'>('roi');

  // ROI Calculator State
  const [monthlyAdSpend, setMonthlyAdSpend] = useState<number>(10000);
  const [currentConversionRate, setCurrentConversionRate] = useState<number>(1.5);
  const [avgCustomerLtv, setAvgCustomerLtv] = useState<number>(1200);

  // Repurposing Calculator State
  const [podcastsPerMonth, setPodcastsPerMonth] = useState<number>(4);

  // ROI Math
  const estimatedNewConversionsWithVideo = Math.round((monthlyAdSpend / 50) * (currentConversionRate * 2.2 / 100));
  const additionalMonthlyRevenue = estimatedNewConversionsWithVideo * avgCustomerLtv;

  return (
    <div className="w-full bg-[#fdfaf8] text-slate-900 pt-8 pb-20 font-['Plus_Jakarta_Sans',sans-serif]">
      
      {/* Breadcrumb Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-6">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <button onClick={() => onNavSelect('home')} className="hover:text-slate-900 transition-colors cursor-pointer">Home</button>
          <span>/</span>
          <span className="text-red-600 font-bold">Free Video & Creative Calculators</span>
        </div>
      </div>

      {/* HERO SECTION */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-100 border border-red-200 text-red-700 font-extrabold text-xs uppercase tracking-wider">
            <Calculator className="w-3.5 h-3.5 text-red-600" />
            <span>100% Free Interactive Marketing Tools</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-black font-heading text-slate-950 tracking-tight leading-tight">
            Calculate Your Video ROI & Production Timeline Instantly.
          </h1>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-medium">
            Data-backed calculators engineered for B2B marketers, SaaS founders, and creators to project revenue impact and production turnaround.
          </p>
        </div>
      </div>

      {/* TOOL NAVIGATION TABS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-12">
        <div className="flex items-center justify-center gap-2 flex-wrap">
          {[
            { id: 'roi', label: 'Video Marketing ROI Calculator', icon: TrendingUp },
            { id: 'cost', label: 'Video Production Cost Estimator', icon: DollarSign },
            { id: 'repurpose', label: 'Content Repurposing Yield', icon: Repeat },
            { id: 'timeline', label: '24-Hour SLA Timeline Checker', icon: Clock }
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id as any)}
              className={`px-5 py-3 rounded-2xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === t.id
                  ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              <t.icon className="w-4 h-4" />
              <span>{t.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* TAB CONTENT PANEL */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 mb-20">
        
        {/* TAB 1: ROI CALCULATOR */}
        {activeTab === 'roi' && (
          <div className="bg-slate-950 text-white rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-2xl space-y-8">
            <div className="border-b border-slate-800 pb-4">
              <h2 className="text-2xl font-black font-heading text-white">Video Marketing Revenue Impact Estimator</h2>
              <p className="text-xs text-slate-400 mt-1">Based on benchmark data across 180+ SaaS & DTC performance ad campaigns.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="space-y-5">
                {/* Ad Spend Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-slate-300">Monthly Ad Spend:</span>
                    <span className="text-red-400">${monthlyAdSpend.toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min={2000}
                    max={100000}
                    step={1000}
                    value={monthlyAdSpend}
                    onChange={(e) => setMonthlyAdSpend(Number(e.target.value))}
                    className="w-full accent-red-600 cursor-pointer"
                  />
                </div>

                {/* Conversion Rate Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-slate-300">Current Landing Page Conversion:</span>
                    <span className="text-red-400">{currentConversionRate}%</span>
                  </div>
                  <input
                    type="range"
                    min={0.5}
                    max={5.0}
                    step={0.1}
                    value={currentConversionRate}
                    onChange={(e) => setCurrentConversionRate(Number(e.target.value))}
                    className="w-full accent-red-600 cursor-pointer"
                  />
                </div>

                {/* Customer LTV Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-slate-300">Average Customer LTV:</span>
                    <span className="text-red-400">${avgCustomerLtv.toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min={200}
                    max={10000}
                    step={200}
                    value={avgCustomerLtv}
                    onChange={(e) => setAvgCustomerLtv(Number(e.target.value))}
                    className="w-full accent-red-600 cursor-pointer"
                  />
                </div>
              </div>

              {/* Result Summary Box */}
              <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
                <div className="text-xs font-extrabold text-red-400 uppercase tracking-wider">Projected Revenue Lift with Redpxls Video Edits</div>
                
                <div>
                  <div className="text-[11px] text-slate-400">Additional Monthly Revenue Lift</div>
                  <div className="text-3xl font-black text-emerald-400 font-heading">+${additionalMonthlyRevenue.toLocaleString()}</div>
                </div>

                <div className="pt-3 border-t border-slate-800 space-y-2 text-xs">
                  <div className="flex justify-between text-slate-300">
                    <span>Projected Conversion Increase:</span>
                    <span className="text-white font-bold">{currentConversionRate}% → {(currentConversionRate * 2.2).toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Redpxls Monthly Unlimited Retainer:</span>
                    <span className="text-red-400 font-bold">$995/mo</span>
                  </div>
                </div>

                <button
                  onClick={onStartProject}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs py-3.5 rounded-xl cursor-pointer shadow-lg shadow-red-600/30"
                >
                  Claim Your Video Strategy Call
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PRODUCTION COST ESTIMATOR */}
        {activeTab === 'cost' && (
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-xl space-y-6">
            <h2 className="text-2xl font-black font-heading text-slate-950">Video Production Cost Breakdown</h2>
            <p className="text-xs text-slate-600">See itemized cost comparisons for 24-hour video editing vs hiring local production houses.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-3">
                <h3 className="font-extrabold text-sm text-slate-900">Traditional Agency / Studio Quote</h3>
                <ul className="text-xs text-slate-600 space-y-2">
                  <li className="flex justify-between"><span>Filming & Directing:</span> <span className="font-bold">$3,500</span></li>
                  <li className="flex justify-between"><span>Post-Production Editing:</span> <span className="font-bold">$2,800</span></li>
                  <li className="flex justify-between"><span>Motion Graphics & Titles:</span> <span className="font-bold">$1,500</span></li>
                  <li className="flex justify-between"><span>Stock Music & Color Grading:</span> <span className="font-bold">$800</span></li>
                  <li className="pt-2 border-t font-black text-red-600 flex justify-between text-sm"><span>Total Single Video:</span> <span>$8,600</span></li>
                </ul>
              </div>

              <div className="bg-red-950 text-white p-6 rounded-2xl border border-red-800 space-y-3">
                <h3 className="font-extrabold text-sm text-white">Redpxls Monthly Retainer</h3>
                <ul className="text-xs text-slate-300 space-y-2">
                  <li className="flex justify-between"><span>Unlimited Video Edits:</span> <span className="font-bold text-emerald-400">Included</span></li>
                  <li className="flex justify-between"><span>24-Hour Express SLA:</span> <span className="font-bold text-emerald-400">Included</span></li>
                  <li className="flex justify-between"><span>Motion Graphics & Captions:</span> <span className="font-bold text-emerald-400">Included</span></li>
                  <li className="flex justify-between"><span>Commercial Stock Licenses:</span> <span className="font-bold text-emerald-400">Included</span></li>
                  <li className="pt-2 border-t border-red-800 font-black text-white flex justify-between text-sm"><span>Total Monthly Cost:</span> <span className="text-emerald-400">$995/mo</span></li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: REPURPOSING CALCULATOR */}
        {activeTab === 'repurpose' && (
          <div className="bg-slate-950 text-white rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-2xl space-y-6">
            <h2 className="text-2xl font-black font-heading text-white">Content Repurposing Yield Calculator</h2>
            <p className="text-xs text-slate-400">Calculate how many vertical clips, tweets, and thumbnails 1 long-form podcast yields.</p>
            
            <div className="space-y-4 pt-2">
              <div className="flex justify-between text-xs font-bold">
                <span>Long-Form Podcasts / Webinars per Month:</span>
                <span className="text-red-400">{podcastsPerMonth} Episodes</span>
              </div>
              <input
                type="range"
                min={1}
                max={12}
                value={podcastsPerMonth}
                onChange={(e) => setPodcastsPerMonth(Number(e.target.value))}
                className="w-full accent-red-600 cursor-pointer"
              />

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
                <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 text-center">
                  <div className="text-2xl font-black text-red-400 font-heading">{podcastsPerMonth * 8}</div>
                  <div className="text-[10px] text-slate-400 font-bold mt-1">Short-Form Reels</div>
                </div>
                <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 text-center">
                  <div className="text-2xl font-black text-emerald-400 font-heading">{podcastsPerMonth * 2}</div>
                  <div className="text-[10px] text-slate-400 font-bold mt-1">YouTube Long-Form Cuts</div>
                </div>
                <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 text-center">
                  <div className="text-2xl font-black text-amber-400 font-heading">{podcastsPerMonth * 8}</div>
                  <div className="text-[10px] text-slate-400 font-bold mt-1">High-CTR Thumbnails</div>
                </div>
                <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 text-center">
                  <div className="text-2xl font-black text-sky-400 font-heading">{podcastsPerMonth * 16}</div>
                  <div className="text-[10px] text-slate-400 font-bold mt-1">Subtitled Video Clips</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: SLA TIMELINE CHECKER */}
        {activeTab === 'timeline' && (
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-xl space-y-6">
            <h2 className="text-2xl font-black font-heading text-slate-950">24-Hour Express SLA Guaranteed Timeline</h2>
            <div className="space-y-4 pt-2">
              {[
                { time: '0 Hour', title: 'Footage Uploaded', desc: 'Raw clips submitted to Frame.io portal before 6:00 PM EST/PST.' },
                { time: '12 Hours', title: 'Hook & Edit Execution', desc: 'Dedicated editor cuts filler, inserts kinetic titles & SFX.' },
                { time: '24 Hours', title: 'Draft 1 Delivered', desc: 'Review completed 4K video render in your inbox for 1-click signoff.' }
              ].map((step, idx) => (
                <div key={idx} className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <span className="bg-red-600 text-white text-xs font-black px-3 py-1 rounded-full shrink-0 mt-0.5">{step.time}</span>
                  <div>
                    <h4 className="font-extrabold text-sm text-slate-900">{step.title}</h4>
                    <p className="text-xs text-slate-600 mt-0.5">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* FAQ SECTION */}
      <FaqSection onStartProject={onStartProject} />
    </div>
  );
};
