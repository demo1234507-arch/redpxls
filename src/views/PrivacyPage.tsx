"use client";

import React from 'react';
import { ShieldCheck, Lock, Eye, CheckCircle2, HelpCircle } from 'lucide-react';

interface PrivacyPageProps {
  onStartProject: () => void;
  onNavSelect: (page: string) => void;
}

export const PrivacyPage: React.FC<PrivacyPageProps> = ({ onStartProject, onNavSelect }) => {
  return (
    <div className="min-h-screen py-10 sm:py-16 px-4 sm:px-6 max-w-4xl mx-auto space-y-12">
      
      {/* HEADER */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-bold uppercase tracking-wider">
          <Lock className="w-3.5 h-3.5 text-emerald-600" />
          <span>Data Protection & Trust</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
          Privacy Policy
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 font-medium">
          Last Updated: August 1, 2026 • Redpxls Inc.
        </p>
      </div>

      {/* PRIVACY HIGHLIGHTS */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
        <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Our Privacy Commitments</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="p-3 rounded-2xl bg-emerald-50/60 border border-emerald-100/80 space-y-1">
            <strong className="text-slate-900 block font-bold">No Data Selling</strong>
            <span className="text-slate-600">We never sell, rent, or trade client email lists, project briefs, or uploaded assets.</span>
          </div>

          <div className="p-3 rounded-2xl bg-emerald-50/60 border border-emerald-100/80 space-y-1">
            <strong className="text-slate-900 block font-bold">End-to-End Encryption</strong>
            <span className="text-slate-600">All media asset transfers and portal communications are encrypted in transit via SSL/TLS.</span>
          </div>

          <div className="p-3 rounded-2xl bg-emerald-50/60 border border-emerald-100/80 space-y-1">
            <strong className="text-slate-900 block font-bold">GDPR & CCPA Compliant</strong>
            <span className="text-slate-600">You have full right-to-access, export, or permanently delete your account data at any time.</span>
          </div>
        </div>
      </div>

      {/* FULL LEGAL SECTIONS */}
      <div className="bg-white p-6 sm:p-10 rounded-3xl border border-slate-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-8 text-slate-800 text-sm leading-relaxed">
        
        <section className="space-y-3">
          <h2 className="text-lg font-black text-slate-950">1. Information We Collect</h2>
          <p className="text-slate-600">
            When you request a quote, register an account, or submit raw media assets to Redpxls, we collect personal and project information necessary to fulfill deliverables. This includes:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-slate-600 text-xs">
            <li><strong>Contact Details:</strong> Name, work email address, company or channel name, and telephone number.</li>
            <li><strong>Project Assets:</strong> Video footage, brand logos, Figma links, text scripts, and design guidelines provided via our client dashboard or cloud storage links.</li>
            <li><strong>Billing Data:</strong> Payment card details processed directly by our payment gateway (Stripe). Redpxls never stores full credit card numbers on local servers.</li>
          </ul>
        </section>

        <section className="space-y-3 pt-4 border-t border-slate-100">
          <h2 className="text-lg font-black text-slate-950">2. How We Use Your Information</h2>
          <p className="text-slate-600">
            We utilize collected data strictly to:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-slate-600 text-xs">
            <li>Assign and deliver video editing, design, and web development projects.</li>
            <li>Communicate project revisions, status updates, and invoice receipts.</li>
            <li>Improve our quote estimator engines and internal producer workflows.</li>
          </ul>
        </section>

        <section className="space-y-3 pt-4 border-t border-slate-100">
          <h2 className="text-lg font-black text-slate-950">3. Asset Storage & Data Retention</h2>
          <p className="text-slate-600">
            Uploaded raw assets and project project files are retained on secure cloud servers for 90 days following final deliverable approval to facilitate seamless future revisions or derivative asset requests. Upon request, we will permanently purge all stored raw assets immediately.
          </p>
        </section>

        <section className="space-y-3 pt-4 border-t border-slate-100">
          <h2 className="text-lg font-black text-slate-950">4. Cookies & Analytics</h2>
          <p className="text-slate-600">
            We use essential performance cookies to manage session authentication and remember your custom project calculator selections. You can disable non-essential cookies at any time via your browser settings.
          </p>
        </section>

        <section className="space-y-3 pt-4 border-t border-slate-100">
          <h2 className="text-lg font-black text-slate-950">5. Contact Us Regarding Privacy</h2>
          <p className="text-slate-600">
            To submit a data deletion request or query our security practices, contact our Privacy Officer at <strong className="text-slate-900">privacy@redpxls.com</strong>.
          </p>
        </section>

      </div>

      {/* QUICK CONTACT */}
      <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium">
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0" />
          <span className="text-slate-700">Need an enterprise NDA executed before sharing confidential raw footage?</span>
        </div>
        <button
          onClick={() => onNavSelect('Contact')}
          className="px-5 py-2.5 rounded-full bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition-colors"
        >
          Request Custom NDA
        </button>
      </div>

    </div>
  );
};
