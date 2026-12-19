"use client";

import React from 'react';
import { ShieldCheck, FileText, CheckCircle2, Lock, ArrowRight, HelpCircle } from 'lucide-react';

interface TermsPageProps {
  onStartProject: () => void;
  onNavSelect: (page: string) => void;
}

export const TermsPage: React.FC<TermsPageProps> = ({ onStartProject, onNavSelect }) => {
  return (
    <div className="min-h-screen py-10 sm:py-16 px-4 sm:px-6 max-w-4xl mx-auto space-y-12">
      
      {/* HEADER */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-bold uppercase tracking-wider">
          <FileText className="w-3.5 h-3.5 text-red-600" />
          <span>Legal Agreement</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
          Terms of Service
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 font-medium">
          Last Updated: August 1, 2026 • Redpxls Inc.
        </p>
      </div>

      {/* QUICK SUMMARY CARD */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
        <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Terms Summary at a Glance</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-slate-50 border border-slate-100">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
            <div>
              <strong className="text-slate-900 block font-bold">100% IP Ownership</strong>
              <span className="text-slate-600">You retain full commercial copyright to all approved video edits, designs, code, and source files.</span>
            </div>
          </div>

          <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-slate-50 border border-slate-100">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
            <div>
              <strong className="text-slate-900 block font-bold">Unlimited Revisions</strong>
              <span className="text-slate-600">Revisions are processed within 24 hours under active retainer or single project scopes.</span>
            </div>
          </div>

          <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-slate-50 border border-slate-100">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
            <div>
              <strong className="text-slate-900 block font-bold">Strict Confidentiality</strong>
              <span className="text-slate-600">Raw media files and unreleased product assets are protected by enterprise-grade NDAs.</span>
            </div>
          </div>

          <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-slate-50 border border-slate-100">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
            <div>
              <strong className="text-slate-900 block font-bold">Cancel Anytime</strong>
              <span className="text-slate-600">Monthly retainers can be paused or canceled before the next billing cycle with zero penalty.</span>
            </div>
          </div>
        </div>
      </div>

      {/* FULL LEGAL SECTIONS */}
      <div className="bg-white p-6 sm:p-10 rounded-3xl border border-slate-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-8 text-slate-800 text-sm leading-relaxed">
        
        <section className="space-y-3">
          <h2 className="text-lg font-black text-slate-950">1. Services & Scope</h2>
          <p className="text-slate-600">
            Redpxls Inc. ("Redpxls", "we", "us", "our") provides on-demand creative services including video editing, motion graphics, brand design, web and mobile app development, and growth strategy. By submitting a project brief, subscribing to a retainer, or utilizing our client portal, you ("Client") agree to be bound by these Terms of Service.
          </p>
        </section>

        <section className="space-y-3 pt-4 border-t border-slate-100">
          <h2 className="text-lg font-black text-slate-950">2. Intellectual Property & Deliverables</h2>
          <p className="text-slate-600">
            Upon final payment receipt for the applicable deliverable or retainer cycle, Redpxls hereby assigns to the Client all right, title, and interest, including all copyright and intellectual property rights, in and to the final approved deliverables (video renders, graphics, vector assets, and web code).
          </p>
          <p className="text-slate-600">
            Client represents and warrants that all raw assets, fonts, music, footage, or logos provided to Redpxls do not infringe upon third-party copyrights or trademarks.
          </p>
        </section>

        <section className="space-y-3 pt-4 border-t border-slate-100">
          <h2 className="text-lg font-black text-slate-950">3. Turnaround SLA & Revisions</h2>
          <p className="text-slate-600">
            Standard turnaround time for short-form video edits and daily graphic design assets is 24 business hours from brief confirmation. Web development and complex motion design scopes adhere to custom milestones communicated via the client dashboard.
          </p>
          <p className="text-slate-600">
            Clients receive unlimited revisions within the original scope bounds. Scope expansions (e.g. requesting a completely new script or redesigning an approved concept) will be itemized separately.
          </p>
        </section>

        <section className="space-y-3 pt-4 border-t border-slate-100">
          <h2 className="text-lg font-black text-slate-950">4. Payments, Billing & Cancellation</h2>
          <p className="text-slate-600">
            Payments are processed securely via Stripe. Monthly retainer plans automatically renew unless canceled at least 3 business days prior to the billing cycle start. All single-project quotes are subject to a 100% money-back satisfaction guarantee prior to final asset download.
          </p>
        </section>

        <section className="space-y-3 pt-4 border-t border-slate-100">
          <h2 className="text-lg font-black text-slate-950">5. Confidentiality & Non-Disclosure</h2>
          <p className="text-slate-600">
            Redpxls treats all client files, footage, strategy documents, and raw assets as strictly confidential. We will not share or display unreleased campaign materials without explicit written consent.
          </p>
        </section>

        <section className="space-y-3 pt-4 border-t border-slate-100">
          <h2 className="text-lg font-black text-slate-950">6. Limitation of Liability</h2>
          <p className="text-slate-600">
            In no event shall Redpxls Inc. be liable for indirect, incidental, or consequential damages arising from service usage. Our maximum cumulative liability shall not exceed the total fees paid by Client during the preceding three-month period.
          </p>
        </section>

      </div>

      {/* NEED CLARIFICATION */}
      <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium">
        <div className="flex items-center gap-3">
          <HelpCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
          <span className="text-slate-700">Have questions regarding our legal or commercial terms?</span>
        </div>
        <button
          onClick={() => onNavSelect('Contact')}
          className="px-5 py-2.5 rounded-full bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition-colors"
        >
          Contact Legal Team
        </button>
      </div>

    </div>
  );
};
