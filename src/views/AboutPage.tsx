"use client";

import React from 'react';
import { 
  Sparkles, 
  Award, 
  Users, 
  ShieldCheck, 
  Clock, 
  Zap, 
  CheckCircle2, 
  ArrowRight, 
  HeartHandshake, 
  Target, 
  Globe2, 
  Star,
  Video,
  Palette,
  Globe,
  TrendingUp
} from 'lucide-react';

interface AboutPageProps {
  onStartProject: () => void;
  onNavSelect: (page: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onStartProject, onNavSelect }) => {
  const stats = [
    { label: 'Deliverables Completed', value: '10,000+', change: '24-hour average turnaround' },
    { label: 'Client Satisfaction Rating', value: '4.9/5.0', change: 'Based on 4,500+ reviews' },
    { label: 'Vetted Global Creators', value: 'Top 1%', change: 'Selected from 15,000+ applicants' },
    { label: 'Active Monthly Retainers', value: '500+', change: 'Creators, SaaS & VC startups' },
  ];

  const team = [
    {
      name: 'Alex Sterling',
      role: 'Co-Founder & Chief Creative Officer',
      bio: 'Ex-YouTube Lead Producer & Motion Director with 10+ years crafting viral campaigns for Fortune 500 tech brands.',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
    },
    {
      name: 'Sophia Chen',
      role: 'Head of Video & Motion Design',
      bio: 'Emmy-nominated editor specializing in fast-paced short-form hooks, 3D motion graphics, and audio mixing.',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&auto=format&fit=crop&q=80',
    },

  ];

  const coreValues = [
    {
      icon: Zap,
      title: 'Speed Without Compromise',
      desc: 'First cut deliverables in 24 hours without sacrificing pixel perfection, color fidelity, or narrative pacing.',
    },
    {
      icon: ShieldCheck,
      title: 'Top 1% Vetted Talent',
      desc: 'We do not outsource to unvetted freelancers. Every Redpxls creator undergoes a rigorous 5-stage creative audit.',
    },
    {
      icon: HeartHandshake,
      title: 'Frictionless Collaboration',
      desc: 'No messy email chains. Manage footage, request revisions, and approve deliverables in one streamlined client portal.',
    },
    {
      icon: Target,
      title: 'Results-Obsessed Creative',
      desc: 'We edit and design for conversion, engagement retention, and brand authority—not just visual aesthetics.',
    },
  ];

  return (
    <div className="min-h-screen py-10 sm:py-16 px-4 sm:px-6 max-w-7xl mx-auto space-y-16 sm:space-y-24">
      
      {/* HERO SECTION */}
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-100 text-red-700 text-xs font-extrabold uppercase tracking-wider mb-4 border border-red-200/60 shadow-xs">
          <Sparkles className="w-3.5 h-3.5 fill-red-600" />
          <span>About Redpxls</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight leading-[1.15]">
          Your whole creative team, <span className="text-red-600">on demand</span>.
        </h1>
        <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed font-medium">
          Redpxls was built to solve a simple problem: traditional creative agencies are slow and expensive, while hiring in-house takes months. We give ambitious creators, SaaS brands, and agencies instant access to world-class editors, designers, and growth strategists.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={onStartProject}
            className="bg-red-600 hover:bg-red-700 text-white font-bold text-sm px-7 py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] cursor-pointer flex items-center gap-2"
          >
            <span>Start Your Project</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => onNavSelect('Blog')}
            className="bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm px-6 py-3.5 rounded-full border border-slate-200 transition-all cursor-pointer"
          >
            Explore Creator Guides
          </button>
        </div>
      </div>

      {/* STATS HIGHLIGHT GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, idx) => (
          <div key={idx} className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] text-center space-y-2">
            <div className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">{s.value}</div>
            <div className="text-sm font-bold text-red-600">{s.label}</div>
            <div className="text-xs text-slate-500 font-medium pt-1">{s.change}</div>
          </div>
        ))}
      </div>

      {/* OUR STORY / MISSION BLOCK */}
      <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white p-8 sm:p-14 rounded-3xl shadow-2xl relative overflow-hidden border border-slate-800">
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/15 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/20 text-red-300 text-xs font-extrabold uppercase tracking-wider">
              <Globe2 className="w-3.5 h-3.5" />
              <span>Our Story & Mission</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
              Reimagining content production for the fast-paced internet economy.
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Founded in San Francisco in 2023, Redpxls began as a specialized short-form video studio for top tech founders and YouTubers. As demand surged, we expanded our capabilities into complete brand identity, high-converting React & Webflow landing pages, and viral scriptwriting.
            </p>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Today, our remote-first creative directors and senior editors operate across Americas, EMEA, and APAC time zones, providing 24/7 continuous turnaround so your content pipeline never halts.
            </p>
          </div>

          <div className="lg:col-span-5 bg-white/5 border border-white/10 p-6 rounded-2xl space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-red-400" />
              <span>The Redpxls Guarantee</span>
            </h3>
            <ul className="space-y-3 text-xs text-slate-300">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span><strong>100% Satisfaction SLA:</strong> Unlimited revisions until your video, graphic, or website is pixel-perfect.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span><strong>24-Hour Turnaround:</strong> Short-form edits and daily graphics delivered in 24 hours or less.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span><strong>Full Commercial IP Rights:</strong> You own 100% of all source files, raw renders, and design tokens.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* CORE VALUES */}
      <div className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950">Principles That Drive Us</h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2">How we maintain top-tier creative quality at unmatched speed.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {coreValues.map((val, idx) => {
            const Icon = val.icon;
            return (
              <div key={idx} className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-3">
                <div className="w-10 h-10 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-base text-slate-900">{val.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{val.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* MEET THE TEAM */}
      <div className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 text-red-600 text-xs font-bold uppercase tracking-wider mb-2">
            <Users className="w-3.5 h-3.5" />
            <span>Creative Leadership</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950">Meet the Minds Behind Redpxls</h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2">Senior producers and architects overseeing your project deliverables.</p>
        </div>

        {/* <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {team.map((member, idx) => (
            <div key={idx} className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-3 group hover:border-red-200 transition-all">
              <img
                src={member.avatar}
                alt={member.name}
                className="w-full h-48 object-cover rounded-2xl group-hover:scale-[1.02] transition-transform duration-300"
              />
              <div>
                <h3 className="font-bold text-base text-slate-950 group-hover:text-red-600 transition-colors">{member.name}</h3>
                <div className="text-xs font-semibold text-red-600 mt-0.5">{member.role}</div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">{member.bio}</p>
            </div>
          ))}
        </div> */}
      </div>

      {/* BOTTOM CALL TO ACTION */}
      <div className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200/80 shadow-xl text-center max-w-4xl mx-auto space-y-6">
        <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto">
          <Sparkles className="w-6 h-6 fill-red-600" />
        </div>
        <h2 className="text-2xl sm:text-4xl font-black text-slate-950">
          Ready to scale your content & design pipeline?
        </h2>
        <p className="text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
          Get itemized pricing in 2 minutes or speak with our creative director to get started today.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={onStartProject}
            className="bg-red-600 hover:bg-red-700 text-white font-bold text-sm px-8 py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] cursor-pointer"
          >
            Start Your Project Now
          </button>
          <button
            onClick={() => onNavSelect('Contact')}
            className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm px-8 py-3.5 rounded-full transition-all cursor-pointer"
          >
            Contact Sales Team
          </button>
        </div>
      </div>

    </div>
  );
};
