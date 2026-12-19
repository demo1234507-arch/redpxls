"use client";

import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  Eye, 
  FileText, 
  CheckCircle2, 
  Users, 
  Award, 
  Building2, 
  Scale, 
  HelpCircle,
  Clock
} from 'lucide-react';
import { FaqSection } from '../components/FaqSection';

interface TrustSecurityPageProps {
  onStartProject: () => void;
  onNavSelect: (page: string) => void;
}

export const TrustSecurityPage: React.FC<TrustSecurityPageProps> = ({ 
  onStartProject, 
  onNavSelect 
}) => {
  const [activeTab, setActiveTab] = useState<'security' | 'accessibility' | 'refund' | 'team'>('security');

  return (
    <div className="w-full bg-[#fdfaf8] text-slate-900 pt-8 pb-20 font-['Plus_Jakarta_Sans',sans-serif]">
      
      {/* Breadcrumb Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-6">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <button onClick={() => onNavSelect('home')} className="hover:text-slate-900 transition-colors cursor-pointer">Home</button>
          <span>/</span>
          <span className="text-red-600 font-bold">Trust, GDPR Security & Leadership</span>
        </div>
      </div>

      {/* HERO SECTION */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-100 border border-red-200 text-red-700 font-extrabold text-xs uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-red-600" />
            <span>Enterprise Security, GDPR & WCAG 2.1 Compliance</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-black font-heading text-slate-950 tracking-tight leading-tight">
            Security, Compliance & Leadership Built for Peace of Mind.
          </h1>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-medium">
            Redpxls maintains strict data encryption, GDPR/CCPA privacy standards, 100% commercial rights transfer, and full WCAG AA accessibility.
          </p>
        </div>
      </div>

      {/* TABS HEADER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-12">
        <div className="flex items-center justify-center gap-2 flex-wrap">
          {[
            { id: 'security', label: 'GDPR / CCPA & Security', icon: Lock },
            { id: 'accessibility', label: 'WCAG 2.1 Accessibility', icon: Eye },
            { id: 'refund', label: 'Money-Back SLA Guarantee', icon: Scale },
            { id: 'team', label: 'Leadership & Creative Team', icon: Users }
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

      {/* TABS CONTENT CONTAINER */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 mb-20">
        
        {/* TAB 1: SECURITY & GDPR */}
        {activeTab === 'security' && (
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-xl space-y-6">
            <h2 className="text-2xl font-black font-heading text-slate-950">Data Security & IP Rights Transfer</h2>
            <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <h3 className="font-extrabold text-slate-900 flex items-center gap-2">
                  <Lock className="w-4 h-4 text-red-600" />
                  <span>256-Bit SSL Asset Encryption</span>
                </h3>
                <p>All video footage, audio recordings, and brand guidelines uploaded to Redpxls are stored in AES-256 encrypted SOC-2 compliant Google Cloud buckets.</p>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <h3 className="font-extrabold text-slate-900 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>100% Commercial Copyright Ownership</span>
                </h3>
                <p>Upon final project approval, 100% of all intellectual property, master renders, project files, and raw exports belong exclusively to your company under standard W-9 / W-8BEN agreements.</p>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <h3 className="font-extrabold text-slate-900 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-red-600" />
                  <span>GDPR & CCPA Compliant Data Processing</span>
                </h3>
                <p>You maintain full control to request automated zero-footprint data erasure of your media files at any time.</p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: ACCESSIBILITY */}
        {activeTab === 'accessibility' && (
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-xl space-y-6">
            <h2 className="text-2xl font-black font-heading text-slate-950">Accessibility Commitment (WCAG 2.1 AA)</h2>
            <p className="text-xs text-slate-600">Redpxls designs for all users. Our web portals, video player captions, and user controls comply with WCAG 2.1 AA standards.</p>
            <ul className="space-y-2 text-xs font-medium text-slate-700">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> ARIA keyboard-navigable video players and modals</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> High color contrast ratios (4.5:1 minimum on all body typography)</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Standard SRT / VTT closed captions generated for all video deliverables</li>
            </ul>
          </div>
        )}

        {/* TAB 3: REFUND & SLA GUARANTEE */}
        {activeTab === 'refund' && (
          <div className="bg-slate-950 text-white rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-2xl space-y-6">
            <h2 className="text-2xl font-black font-heading text-white">14-Day Risk-Free Satisfaction Guarantee</h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              If we don't deliver your first draft within your specified SLA or if you aren't thrilled with the quality after your initial revision round, we will refund 100% of your retainer payment instantly. No questions asked.
            </p>
            <div className="p-4 bg-slate-900 rounded-2xl border border-slate-800 text-xs text-red-400 font-bold">
              ✓ Guaranteed 24-Hour Draft Delivery or Your Money Back
            </div>
          </div>
        )}

        {/* TAB 4: TEAM & LEADERSHIP */}
        {activeTab === 'team' && (
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-xl space-y-6">
            <h2 className="text-2xl font-black font-heading text-slate-950">Redpxls Senior Leadership</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-red-600 text-white text-xl font-black flex items-center justify-center shrink-0">
                  RP
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-slate-900">Julian Vance</h4>
                  <p className="text-xs text-red-600 font-bold">Founder & Chief Creative Officer</p>
                  <p className="text-[11px] text-slate-500 mt-1">Ex-Hollywood colorist and motion director for Fortune 500 brands.</p>
                </div>
              </div>

              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-slate-900 text-white text-xl font-black flex items-center justify-center shrink-0">
                  SL
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-slate-900">Sarah Lin</h4>
                  <p className="text-xs text-red-600 font-bold">VP of Client Operations</p>
                  <p className="text-[11px] text-slate-500 mt-1">10+ years managing high-volume creative operations for US tech agencies.</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* FAQ SECTION */}
      <FaqSection onStartProject={onStartProject} />
    </div>
  );
};
