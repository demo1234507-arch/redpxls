"use client";

import React, { useState } from 'react';
import { 
  Briefcase, 
  TrendingUp, 
  Clock, 
  CheckCircle2, 
  ArrowRight, 
  Star, 
  Award, 
  Play, 
  Quote, 
  ChevronRight,
  Filter,
  DollarSign
} from 'lucide-react';
import { FaqSection } from '../components/FaqSection';

interface CaseStudyItem {
  id: string;
  slug: string;
  title: string;
  clientName: string;
  industry: string;
  badge: string;
  heroStat: string;
  statLabel: string;
  youtubeId: string;
  thumbnailUrl: string;
  problem: string;
  solution: string;
  timeline: string;
  deliverables: string[];
  techStack: string[];
  metrics: {
    label: string;
    value: string;
  }[];
  testimonial: {
    quote: string;
    author: string;
    role: string;
  };
}

export const CASE_STUDIES_LIST: CaseStudyItem[] = [
  {
    id: 'cs-nexus-growth',
    slug: 'nexus-saas-demo-boost',
    title: 'How Nexus SaaS Boosted Demo Bookings by 310% in 30 Days',
    clientName: 'Nexus Media HQ (Austin, TX)',
    industry: 'SaaS & B2B Tech',
    badge: '310% Demo Growth',
    heroStat: '310%',
    statLabel: 'Increase in Qualified Demo Bookings',
    youtubeId: '2Vv-BfVoq4g',
    thumbnailUrl: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=800&auto=format&fit=crop&q=80',
    problem: 'Nexus Media was spending $45k/month on LinkedIn ads with poor video conversion rates and a bloated 3-week in-house edit cycle.',
    solution: 'Redpxls deployed 24-hour video editing and motion graphics, producing 12 high-converting product demo variations and kinetic short-form reels.',
    timeline: '14 Days Onboarding & Execution',
    deliverables: ['12 VSL Ad Variations', '24 Short-Form LinkedIn Clips', 'Animated 3D Product Interface Overlays', 'SRT Subtitle Packages'],
    techStack: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Figma'],
    metrics: [
      { label: 'Demo Conversion Rate', value: '1.4% → 4.8%' },
      { label: 'Customer Acquisition Cost (CAC)', value: '-54% Reduction' },
      { label: 'Ad Watch Time', value: '42 Seconds Avg' }
    ],
    testimonial: {
      quote: 'Redpxls delivered edits before our morning standup every single day. Our cost per lead dropped by over half within two weeks.',
      author: 'Marcus Vance',
      role: 'VP of Growth, Nexus Media'
    }
  },
  {
    id: 'cs-aura-real-estate',
    slug: 'aura-luxury-real-estate-tours',
    title: 'Aura Real Estate Cut Days-On-Market by 65% with Cinematic Tours',
    clientName: 'Aura Luxury Group (Vancouver, BC)',
    industry: 'Real Estate & DTC',
    badge: '65% Faster Sales',
    heroStat: '14 Days',
    statLabel: 'Average Days-On-Market (Down from 42)',
    youtubeId: 'LXb3EKWsInQ',
    thumbnailUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&auto=format&fit=crop&q=80',
    problem: 'Luxury listing property videos were taking local freelancers 2 weeks to turn around, missing crucial weekend open house windows.',
    solution: 'Redpxls established a 24-hour turnaround pipeline for 4K property walkthroughs, drone color grading, and Instagram Reel teasers.',
    timeline: '24 Hours Per Property Tour',
    deliverables: ['Full 4K Widescreen Listing Video', '3 Vertical Instagram Reels', 'High-CTR YouTube Thumbnail', 'Subtitled Agent Intro'],
    techStack: ['DaVinci Resolve', 'Logic Pro Audio', 'Lightroom'],
    metrics: [
      { label: 'Avg Days on Market', value: '14 Days' },
      { label: 'Instagram Reel Views', value: '1.2M Combined' },
      { label: 'Agent Inbound Leads', value: '+240%' }
    ],
    testimonial: {
      quote: 'Our agents upload raw drone footage at night and wake up to a cinematic masterpiece ready for MLS and Instagram.',
      author: 'Brandon Hayes',
      role: 'Principal Broker, Aura Real Estate'
    }
  },
  {
    id: 'cs-vanguard-agency',
    slug: 'vanguard-agency-white-label-scale',
    title: 'Vanguard Agency Scaled from 4 to 18 Retainer Clients at 62% Margin',
    clientName: 'Vanguard Media Group (London, UK)',
    industry: 'Agencies',
    badge: '62% Profit Margin',
    heroStat: '18 Clients',
    statLabel: 'Scaled Without UK Full-Time Payroll Risk',
    youtubeId: '2Vv-BfVoq4g',
    thumbnailUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=80',
    problem: 'Vanguard UK couldn’t find reliable local editors within budget, forcing the founders to edit client videos until 2 AM every night.',
    solution: 'White-labeled Redpxls under the Vanguard brand with unbranded Frame.io review portals and dedicated Creative Lead oversight.',
    timeline: 'Ongoing Monthly Retainer Partner',
    deliverables: ['White-Labeled Client Reviews', 'Short-Form TikTok & Reels', 'Corporate Keynotes', 'Podcast Multi-Cam Cuts'],
    techStack: ['Premiere Pro', 'Frame.io', 'After Effects', 'Slack'],
    metrics: [
      { label: 'Net Profit Margin', value: '62%' },
      { label: 'Agency Retainer Value', value: '£4,500 / mo avg' },
      { label: 'Founder Hours Saved', value: '35 Hours / week' }
    ],
    testimonial: {
      quote: 'Redpxls allowed us to 4.5x our monthly recurring agency revenue without hiring a single full-time UK editor.',
      author: 'Elena Rostova',
      role: 'Agency Founder, Vanguard UK'
    }
  }
];

interface CaseStudiesPageProps {
  onStartProject: () => void;
  onNavSelect: (page: string) => void;
}

export const CaseStudiesPage: React.FC<CaseStudiesPageProps> = ({ 
  onStartProject, 
  onNavSelect 
}) => {
  const [selectedIndustry, setSelectedIndustry] = useState<string>('All');
  const [activeStudy, setActiveStudy] = useState<CaseStudyItem | null>(null);

  const filteredStudies = selectedIndustry === 'All'
    ? CASE_STUDIES_LIST
    : CASE_STUDIES_LIST.filter(cs => cs.industry.includes(selectedIndustry));

  return (
    <div className="w-full bg-[#fdfaf8] text-slate-900 pt-8 pb-20 font-['Plus_Jakarta_Sans',sans-serif]">
      
      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-6">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <button onClick={() => onNavSelect('home')} className="hover:text-slate-900 transition-colors cursor-pointer">Home</button>
          <span>/</span>
          <span className="text-red-600 font-bold">Case Studies & Verified Results</span>
        </div>
      </div>

      {/* HERO SECTION */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-100 border border-red-200 text-red-700 font-extrabold text-xs uppercase tracking-wider">
            <Award className="w-3.5 h-3.5 text-red-600" />
            <span>Proven Client Results & ROI Data</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-black font-heading text-slate-950 tracking-tight leading-tight">
            Real Growth Stories Powered by 24-Hour Video Execution.
          </h1>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-medium">
            Discover how tech startups, high-margin agencies, and e-commerce leaders leverage Redpxls to cut cost-per-lead and scale revenue.
          </p>
        </div>
      </div>

      {/* INDUSTRY FILTER BUTTONS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-12">
        <div className="flex items-center justify-center gap-2 flex-wrap">
          {['All', 'SaaS & B2B Tech', 'Real Estate & DTC', 'Agencies'].map((ind) => (
            <button
              key={ind}
              onClick={() => setSelectedIndustry(ind)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                selectedIndustry === ind
                  ? 'bg-red-600 text-white shadow-md shadow-red-600/30'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {ind}
            </button>
          ))}
        </div>
      </div>

      {/* CASE STUDIES CARDS GRID */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredStudies.map((cs) => (
            <div
              key={cs.id}
              onClick={() => setActiveStudy(cs)}
              className="bg-white rounded-3xl border border-slate-200/90 shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col justify-between group cursor-pointer"
            >
              <div>
                <div className="relative h-48 overflow-hidden bg-slate-950">
                  <img
                    src={cs.thumbnailUrl}
                    alt={cs.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 bg-red-600 text-white text-[11px] font-black px-3 py-1 rounded-full shadow-md">
                    {cs.badge}
                  </div>
                  <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/20 transition-colors flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-white/90 text-red-600 flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </div>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div className="text-xs font-extrabold text-red-600 uppercase tracking-wider">{cs.industry}</div>
                  <h3 className="font-extrabold text-lg text-slate-950 font-heading leading-snug group-hover:text-red-600 transition-colors">
                    {cs.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                    {cs.problem}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-slate-100 mt-4 space-y-3">
                <div className="bg-slate-50 p-3 rounded-2xl flex items-center justify-between">
                  <div>
                    <div className="text-[10px] text-slate-500 font-bold uppercase">{cs.statLabel}</div>
                    <div className="text-xl font-black text-slate-900 font-heading">{cs.heroStat}</div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-red-600 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* DETAIL MODAL IF A CASE STUDY IS CLICKED */}
      {activeStudy && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-10 border border-slate-200 shadow-2xl relative space-y-6">
            <button
              onClick={() => setActiveStudy(null)}
              className="absolute top-4 right-4 bg-slate-100 hover:bg-slate-200 text-slate-700 w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm cursor-pointer"
            >
              ✕
            </button>

            <div className="space-y-2">
              <span className="text-xs font-extrabold text-red-600 uppercase tracking-wider">{activeStudy.industry}</span>
              <h2 className="text-2xl sm:text-3xl font-black font-heading text-slate-950">{activeStudy.title}</h2>
              <div className="text-xs text-slate-500 font-semibold">{activeStudy.clientName} • {activeStudy.timeline}</div>
            </div>

            {/* Metrics Row */}
            <div className="grid grid-cols-3 gap-3 bg-slate-950 text-white p-4 rounded-2xl">
              {activeStudy.metrics.map((m, i) => (
                <div key={i} className="text-center">
                  <div className="text-lg font-black text-red-400 font-heading">{m.value}</div>
                  <div className="text-[10px] text-slate-400">{m.label}</div>
                </div>
              ))}
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <div>
                <h4 className="font-extrabold text-slate-950 uppercase tracking-wider text-xs mb-1">The Challenge</h4>
                <p>{activeStudy.problem}</p>
              </div>
              <div>
                <h4 className="font-extrabold text-slate-950 uppercase tracking-wider text-xs mb-1">The Solution</h4>
                <p>{activeStudy.solution}</p>
              </div>
            </div>

            <div className="bg-red-50 p-5 rounded-2xl border border-red-100 space-y-2">
              <Quote className="w-5 h-5 text-red-600" />
              <p className="text-xs sm:text-sm text-slate-800 italic font-medium">"{activeStudy.testimonial.quote}"</p>
              <div className="text-xs font-bold text-slate-900">— {activeStudy.testimonial.author}, {activeStudy.testimonial.role}</div>
            </div>

            <div className="pt-2 flex items-center justify-between">
              <button
                onClick={() => {
                  setActiveStudy(null);
                  onStartProject();
                }}
                className="bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs px-6 py-3.5 rounded-full shadow-md cursor-pointer"
              >
                Get Similar Results for Your Brand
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
