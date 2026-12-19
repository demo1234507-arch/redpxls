"use client";

import React, { useState } from 'react';
import { 
  Users, 
  ShieldCheck, 
  Calculator, 
  ArrowRight, 
  Zap, 
  Sparkles, 
  Check, 
  DollarSign, 
  TrendingUp, 
  Clock, 
  Award,
  ChevronRight,
  Briefcase
} from 'lucide-react';
import { FaqSection } from '../components/FaqSection';

interface AgencyWhiteLabelPageProps {
  onStartProject: () => void;
  onNavSelect: (page: string) => void;
}

export const AgencyWhiteLabelPage: React.FC<AgencyWhiteLabelPageProps> = ({ 
  onStartProject, 
  onNavSelect 
}) => {
  const [currency, setCurrency] = useState<'USD' | 'GBP' | 'EUR' | 'CAD'>('USD');
  const [clientCount, setClientCount] = useState<number>(5);
  const [clientMonthlyRetainer, setClientMonthlyRetainer] = useState<number>(3000);

  // Currency symbols & rates
  const currencySymbol = currency === 'USD' ? '$' : currency === 'GBP' ? '£' : currency === 'EUR' ? '€' : 'C$';
  const redpxlsMonthlyCostPerClient = currency === 'USD' ? 995 : currency === 'GBP' ? 795 : currency === 'EUR' ? 895 : 1295;

  const totalAgencyInboundRevenue = clientCount * clientMonthlyRetainer;
  const totalRedpxlsCost = clientCount * redpxlsMonthlyCostPerClient;
  const netAgencyProfit = totalAgencyInboundRevenue - totalRedpxlsCost;
  const profitMarginPercent = totalAgencyInboundRevenue > 0 
    ? Math.round((netAgencyProfit / totalAgencyInboundRevenue) * 100) 
    : 0;

  return (
    <div className="w-full bg-[#fdfaf8] text-slate-900 pt-8 pb-20 font-['Plus_Jakarta_Sans',sans-serif]">
      
      {/* Breadcrumb Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-6">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <button onClick={() => onNavSelect('home')} className="hover:text-slate-900 transition-colors cursor-pointer">Home</button>
          <span>/</span>
          <span className="text-slate-600">Partnership</span>
          <span>/</span>
          <span className="text-red-600 font-bold">White-Label Agency Program</span>
        </div>
      </div>

      {/* HERO SECTION */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-100 border border-red-200 text-red-700 font-extrabold text-xs uppercase tracking-wider">
              <Users className="w-3.5 h-3.5 text-red-600" />
              <span>For US, UK, CA & EU Marketing Agencies</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black font-heading text-slate-950 tracking-tight leading-tight">
              Expand Agency Service Offerings with Zero Hiring Overhead.
            </h1>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-medium">
              White-label top 1% video editors, motion graphics artists, and thumbnail designers under your agency brand. Scale client retainers at 65%+ net margins.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                'Unbranded Frame.io Feedback Links',
                'Dedicated US/UK Creative Lead',
                '24-Hour SLA Delivery Guarantee',
                'Client Portal & Slack Integration'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-xs font-bold text-slate-800 bg-white p-3 rounded-xl border border-slate-200">
                  <Check className="w-4 h-4 text-red-600 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 flex items-center gap-4 flex-wrap">
              <button
                onClick={onStartProject}
                className="bg-red-600 hover:bg-red-700 text-white font-extrabold text-sm px-8 py-4 rounded-full shadow-lg shadow-red-600/30 transition-all hover:scale-105 flex items-center gap-2 cursor-pointer"
              >
                <span>Apply for Agency White-Label Partner Pass</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <span className="text-xs font-extrabold text-emerald-800 bg-emerald-100 px-3.5 py-2 rounded-full border border-emerald-200">
                Avg 65% Net Agency Profit Margin
              </span>
            </div>
          </div>

          {/* INTERACTIVE AGENCY PROFIT CALCULATOR */}
          <div className="lg:col-span-5 bg-slate-950 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Calculator className="w-5 h-5 text-red-500" />
                <span className="font-extrabold text-sm font-heading">Agency Profit Estimator</span>
              </div>

              {/* Currency Selector */}
              <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800 text-[11px] font-bold">
                {(['USD', 'GBP', 'EUR', 'CAD'] as const).map(c => (
                  <button
                    key={c}
                    onClick={() => setCurrency(c)}
                    className={`px-2 py-1 rounded-lg transition-colors cursor-pointer ${
                      currency === c ? 'bg-red-600 text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Slider 1: Client Retainers Count */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-300">Active Retainer Clients:</span>
                <span className="text-red-400">{clientCount} Clients</span>
              </div>
              <input
                type="range"
                min={1}
                max={30}
                value={clientCount}
                onChange={(e) => setClientCount(Number(e.target.value))}
                className="w-full accent-red-600 cursor-pointer"
              />
            </div>

            {/* Slider 2: Average Client Charge */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-300">Monthly Price You Charge Client:</span>
                <span className="text-red-400">{currencySymbol}{clientMonthlyRetainer.toLocaleString()}/mo</span>
              </div>
              <input
                type="range"
                min={1000}
                max={10000}
                step={500}
                value={clientMonthlyRetainer}
                onChange={(e) => setClientMonthlyRetainer(Number(e.target.value))}
                className="w-full accent-red-600 cursor-pointer"
              />
            </div>

            {/* PROFIT SUMMARY OUTPUT BOX */}
            <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-3">
              <div className="flex justify-between text-xs font-semibold text-slate-400">
                <span>Total Monthly Agency Revenue:</span>
                <span className="text-white font-bold">{currencySymbol}{totalAgencyInboundRevenue.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-xs font-semibold text-slate-400">
                <span>Redpxls White-Label Execution Cost:</span>
                <span className="text-red-400 font-bold">-{currencySymbol}{totalRedpxlsCost.toLocaleString()}</span>
              </div>
              <div className="pt-3 border-t border-slate-800 flex justify-between items-center">
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">Net Agency Profit / Mo</div>
                  <div className="text-2xl font-black text-emerald-400 font-heading">
                    {currencySymbol}{netAgencyProfit.toLocaleString()}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">Net Margin</div>
                  <div className="text-lg font-black text-white bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-xl border border-emerald-500/30 inline-block">
                    {profitMarginPercent}%
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={onStartProject}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold text-xs py-3.5 rounded-2xl transition-all cursor-pointer shadow-md"
            >
              Start White-Labeling with Redpxls
            </button>
          </div>
        </div>
      </div>

      {/* WHITE LABEL FEATURES GRID */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-20">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 font-heading">
            Built specifically for high-margin agency reselling.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'Unbranded Deliverable Portal',
              desc: 'Share video drafts and web staging links with your agency domain logo without any Redpxls branding.',
              icon: ShieldCheck
            },
            {
              title: 'Dedicated Senior Creative Director',
              desc: 'Your single point of contact oversees quality control, brand voice alignment, and editor briefs.',
              icon: Users
            },
            {
              title: '24-Hour Express Turnaround',
              desc: 'Meet tight client pitch deadlines and campaign launches with reliable overnight turnaround.',
              icon: Clock
            }
          ].map((item, idx) => (
            <div key={idx} className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-xs space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center font-bold">
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-slate-900 font-heading">{item.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ SECTION */}
      <FaqSection onStartProject={onStartProject} />
    </div>
  );
};
