"use client";

import React, { useState } from 'react';
import { 
  CheckCircle2, 
  XCircle, 
  Calculator, 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  Sparkles, 
  Check, 
  Clock, 
  DollarSign, 
  HelpCircle,
  TrendingUp,
  Award
} from 'lucide-react';
import { FaqSection } from '../components/FaqSection';

interface CompareAlternativesPageProps {
  onStartProject: () => void;
  onNavSelect: (page: string) => void;
}

export const CompareAlternativesPage: React.FC<CompareAlternativesPageProps> = ({ 
  onStartProject, 
  onNavSelect 
}) => {
  const [currency, setCurrency] = useState<'USD' | 'GBP' | 'EUR' | 'CAD'>('USD');

  // Multi-currency values
  const inHouseSalary = currency === 'USD' ? 95000 : currency === 'GBP' ? 65000 : currency === 'EUR' ? 75000 : 110000;
  const inHouseTaxesAndBenefits = currency === 'USD' ? 25000 : currency === 'GBP' ? 15000 : currency === 'EUR' ? 20000 : 25000;
  const inHouseSoftwareLicenses = currency === 'USD' ? 3600 : currency === 'GBP' ? 2800 : currency === 'EUR' ? 3200 : 4500;
  const totalInHouseAnnual = inHouseSalary + inHouseTaxesAndBenefits + inHouseSoftwareLicenses;

  const redpxlsAnnualCost = currency === 'USD' ? 11940 : currency === 'GBP' ? 9540 : currency === 'EUR' ? 10740 : 15540;
  const netAnnualSavings = totalInHouseAnnual - redpxlsAnnualCost;

  const currencySymbol = currency === 'USD' ? '$' : currency === 'GBP' ? '£' : currency === 'EUR' ? '€' : 'C$';

  return (
    <div className="w-full bg-[#fdfaf8] text-slate-900 pt-8 pb-20 font-['Plus_Jakarta_Sans',sans-serif]">
      
      {/* Breadcrumb Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-6">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <button onClick={() => onNavSelect('home')} className="hover:text-slate-900 transition-colors cursor-pointer">Home</button>
          <span>/</span>
          <span className="text-slate-600">Comparison</span>
          <span>/</span>
          <span className="text-red-600 font-bold">Why Redpxls vs Alternatives</span>
        </div>
      </div>

      {/* HERO SECTION */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-16">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-100 border border-red-200 text-red-700 font-extrabold text-xs uppercase tracking-wider">
            <Calculator className="w-3.5 h-3.5 text-red-600" />
            <span>ROI & Cost Comparison Engine</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-black font-heading text-slate-950 tracking-tight leading-tight">
            Stop Overpaying for Video Editing & Creative Assets.
          </h1>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto font-medium">
            Compare Redpxls against full-time in-house hiring, unreliable freelancer marketplaces, and legacy $10k/mo agency retainers.
          </p>
        </div>
      </div>

      {/* INTERACTIVE IN-HOUSE VS REDPXLS ROI SAVINGS CALCULATOR */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-20">
        <div className="bg-slate-950 text-white rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-2xl">
          
          <div className="flex items-center justify-between flex-wrap gap-4 pb-6 border-b border-slate-800 mb-8">
            <div>
              <h2 className="text-xl sm:text-2xl font-black font-heading text-white">
                In-House Hiring vs Redpxls Annual Cost Comparison
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Real financial breakdown including taxes, benefits, software licenses, and onboarding delays.
              </p>
            </div>

            {/* Currency Selector */}
            <div className="flex items-center gap-1 bg-slate-900 p-1.5 rounded-2xl border border-slate-800 text-xs font-extrabold">
              {(['USD', 'GBP', 'EUR', 'CAD'] as const).map(c => (
                <button
                  key={c}
                  onClick={() => setCurrency(c)}
                  className={`px-3 py-1.5 rounded-xl transition-colors cursor-pointer ${
                    currency === c ? 'bg-red-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            
            {/* Left: In-House Cost Breakdown */}
            <div className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between text-xs font-bold text-red-400 uppercase tracking-wider">
                <span>In-House Full-Time Video Editor</span>
                <span>Annual Expense</span>
              </div>

              <div className="space-y-2.5 pt-2 text-xs">
                <div className="flex justify-between text-slate-300">
                  <span>Base Annual Salary:</span>
                  <span className="font-bold text-white">{currencySymbol}{inHouseSalary.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Payroll Taxes, Health & Benefits (25%):</span>
                  <span className="font-bold text-white">{currencySymbol}{inHouseTaxesAndBenefits.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Adobe CC, Frame.io & Stock Licenses:</span>
                  <span className="font-bold text-white">{currencySymbol}{inHouseSoftwareLicenses.toLocaleString()}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex justify-between items-center">
                <span className="text-xs font-bold text-slate-400">Total In-House Cost / Year:</span>
                <span className="text-xl font-black text-red-400 font-heading">
                  {currencySymbol}{totalInHouseAnnual.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Right: Redpxls Retainer Cost & Total Net Savings */}
            <div className="bg-gradient-to-br from-red-950/80 to-slate-900 rounded-2xl p-6 border border-red-800/80 space-y-4 relative overflow-hidden">
              <div className="flex items-center justify-between text-xs font-bold text-emerald-400 uppercase tracking-wider">
                <span>Redpxls Unlimited Retainer</span>
                <span>Annual Investment</span>
              </div>

              <div className="space-y-2.5 pt-2 text-xs">
                <div className="flex justify-between text-slate-300">
                  <span>Annual Subscription Cost:</span>
                  <span className="font-bold text-white">{currencySymbol}{redpxlsAnnualCost.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Taxes, Benefits & Software Overhead:</span>
                  <span className="font-bold text-emerald-400">$0 (Included)</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Turnaround SLA & Unlimited Revisions:</span>
                  <span className="font-bold text-emerald-400">24-Hour Express SLA</span>
                </div>
              </div>

              <div className="pt-4 border-t border-red-800/80 flex justify-between items-center">
                <div>
                  <div className="text-[11px] uppercase text-slate-400 font-bold">Your Net Annual Savings</div>
                  <div className="text-2xl font-black text-emerald-400 font-heading">
                    {currencySymbol}{netAnnualSavings.toLocaleString()}
                  </div>
                </div>

                <button
                  onClick={onStartProject}
                  className="bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold px-5 py-3 rounded-xl shadow-lg shadow-red-600/40 transition-all cursor-pointer"
                >
                  Save {currencySymbol}{Math.round(netAnnualSavings / 1000)}k/Year Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* HEAD-TO-HEAD FEATURE COMPARISON TABLE */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-20">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 font-heading">
            Head-to-head model comparison.
          </h2>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl overflow-hidden overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="bg-slate-950 text-white text-xs font-bold font-heading uppercase tracking-wider">
                <th className="p-4 sm:p-5">Feature & Capability</th>
                <th className="p-4 sm:p-5 bg-red-600 text-white text-center">Redpxls</th>
                <th className="p-4 sm:p-5 text-center text-slate-300">In-House Hire</th>
                <th className="p-4 sm:p-5 text-center text-slate-300">Freelancer</th>
                <th className="p-4 sm:p-5 text-center text-slate-300">Legacy Agency</th>
              </tr>
            </thead>
            <tbody className="text-xs divide-y divide-slate-100 font-medium">
              {[
                { feature: 'Turnaround Speed', red: '24 Hours', hire: '3 - 5 Days', free: 'Unpredictable', agency: '2 - 3 Weeks' },
                { feature: 'Monthly Investment', red: `${currencySymbol}995 - ${currencySymbol}1,995/mo`, hire: `${currencySymbol}8,000+/mo`, free: 'Pay per video', agency: `${currencySymbol}10,000+/mo` },
                { feature: 'Dedicated Creative Director', red: 'Yes (Included)', hire: 'No (You manage)', free: 'No', agency: 'Yes (High fee)' },
                { feature: 'Unlimited Revisions', red: 'Yes', hire: 'Limited capacity', free: 'Extra charge per edit', agency: 'Scope change fees' },
                { feature: 'Software & Asset Licensing', red: 'Included (100%)', hire: 'You pay ($3k+/yr)', free: 'You buy stock', agency: 'Included' },
                { feature: 'Scalability / Pause Anytime', red: 'Instant 1-Click', hire: '3-Month severance', free: 'Find new person', agency: '6-Month contract' }
              ].map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 font-bold text-slate-900">{row.feature}</td>
                  <td className="p-4 text-center font-black text-red-600 bg-red-50/50">{row.red}</td>
                  <td className="p-4 text-center text-slate-600">{row.hire}</td>
                  <td className="p-4 text-center text-slate-600">{row.free}</td>
                  <td className="p-4 text-center text-slate-600">{row.agency}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* FAQ SECTION */}
      <FaqSection onStartProject={onStartProject} />
    </div>
  );
};
