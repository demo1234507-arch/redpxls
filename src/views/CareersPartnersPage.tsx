"use client";

import React, { useState } from 'react';
import { 
  Briefcase, 
  Users, 
  Handshake, 
  Globe, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  DollarSign, 
  Award,
  Zap,
  HelpCircle
} from 'lucide-react';
import { FaqSection } from '../components/FaqSection';

interface CareersPartnersPageProps {
  initialTab?: 'careers' | 'partners';
  onStartProject: () => void;
  onNavSelect: (page: string) => void;
}

export const CareersPartnersPage: React.FC<CareersPartnersPageProps> = ({ 
  initialTab = 'careers',
  onStartProject, 
  onNavSelect 
}) => {
  const [activeTab, setActiveTab] = useState<'careers' | 'partners'>(initialTab);

  return (
    <div className="w-full bg-[#fdfaf8] text-slate-900 pt-8 pb-20 font-['Plus_Jakarta_Sans',sans-serif]">
      
      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-6">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <button onClick={() => onNavSelect('home')} className="hover:text-slate-900 transition-colors cursor-pointer">Home</button>
          <span>/</span>
          <span className="text-red-600 font-bold">{activeTab === 'careers' ? 'Careers & Open Roles' : 'Partner Network'}</span>
        </div>
      </div>

      {/* HERO SECTION */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="flex justify-center gap-2">
            <button
              onClick={() => setActiveTab('careers')}
              className={`px-5 py-2.5 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                activeTab === 'careers'
                  ? 'bg-red-600 text-white shadow-md shadow-red-600/30'
                  : 'bg-white text-slate-700 border border-slate-200'
              }`}
            >
              Careers at Redpxls
            </button>
            <button
              onClick={() => setActiveTab('partners')}
              className={`px-5 py-2.5 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                activeTab === 'partners'
                  ? 'bg-red-600 text-white shadow-md shadow-red-600/30'
                  : 'bg-white text-slate-700 border border-slate-200'
              }`}
            >
              Affiliate & Agency Partner Program
            </button>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black font-heading text-slate-950 tracking-tight leading-tight">
            {activeTab === 'careers'
              ? 'Join the Top 1% Global Creative Network.'
              : 'Grow Revenue with the Redpxls Partner Ecosystem.'}
          </h1>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-medium">
            {activeTab === 'careers'
              ? 'We are hiring senior video editors, After Effects motion designers, and Creative Directors across US, UK, Canada, and Europe.'
              : 'Earn 15% recurring commissions referring SaaS brands and agencies to Redpxls video subscription services.'}
          </p>
        </div>
      </div>

      {/* CAREERS PANEL */}
      {activeTab === 'careers' && (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 mb-20 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Senior Video Editor (Short-Form)', location: 'Remote (US/EST Hours)', type: 'Full-Time', salary: '$75k - $95k' },
              { title: 'After Effects Motion Designer', location: 'Remote (Global)', type: 'Full-Time', salary: '$80k - $105k' },
              { title: 'B2B Creative Director', location: 'Remote (NYC or London)', type: 'Full-Time', salary: '$110k - $140k' }
            ].map((role, idx) => (
              <div key={idx} className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-md space-y-4 hover:border-red-300 transition-all">
                <div className="space-y-1">
                  <span className="text-[10px] font-black text-red-600 uppercase tracking-wider">{role.type} • {role.location}</span>
                  <h3 className="font-extrabold text-base text-slate-950 font-heading">{role.title}</h3>
                </div>
                <div className="text-xs font-bold text-slate-700 bg-slate-50 p-2.5 rounded-xl text-center">
                  Target Comp: {role.salary}
                </div>
                <button
                  onClick={onStartProject}
                  className="w-full bg-slate-950 hover:bg-red-600 text-white text-xs font-bold py-3 rounded-xl transition-colors cursor-pointer"
                >
                  Apply for Role
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PARTNERS PANEL */}
      {activeTab === 'partners' && (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 mb-20">
          <div className="bg-slate-950 text-white rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-2xl space-y-6">
            <h2 className="text-2xl font-black font-heading text-white">Affiliate & Agency Partner Benefits</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
              <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-2">
                <div className="text-2xl font-black text-emerald-400 font-heading">15% Recurring</div>
                <div className="text-xs font-bold text-slate-200">Lifetime Revenue Share</div>
                <p className="text-[11px] text-slate-400">Earn up to $300/mo per active client subscription you refer to Redpxls.</p>
              </div>
              <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-2">
                <div className="text-2xl font-black text-red-400 font-heading">65% Agency Margin</div>
                <div className="text-xs font-bold text-slate-200">White-Label Reseller</div>
                <p className="text-[11px] text-slate-400">Rebrand Redpxls deliverables under your agency logo for maximum profit.</p>
              </div>
              <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-2">
                <div className="text-2xl font-black text-amber-400 font-heading">Dedicated Slack</div>
                <div className="text-xs font-bold text-slate-200">Priority Support</div>
                <p className="text-[11px] text-slate-400">Direct access to your assigned Creative Lead for fast turnaround client pitches.</p>
              </div>
            </div>

            <div className="pt-4 text-center">
              <button
                onClick={onStartProject}
                className="bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs px-8 py-4 rounded-full shadow-lg shadow-red-600/40 cursor-pointer"
              >
                Apply to Become a Redpxls Partner
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FAQ SECTION */}
      <FaqSection onStartProject={onStartProject} />
    </div>
  );
};
