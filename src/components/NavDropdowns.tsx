"use client";

import React from 'react';
import { 
  Video, 
  Palette, 
  Globe, 
  TrendingUp, 
  Layers, 
  Zap, 
  Users, 
  Building2, 
  Award, 
  Calculator, 
  BookOpen, 
  Sparkles,
  HelpCircle,
  Smartphone,
  Clapperboard,
  Target,
  Code,
  Volume2,
  ShoppingBag,
  Home,
  HeartPulse,
  Gamepad2,
  ChevronRight
} from 'lucide-react';

export interface DropdownContentProps {
  type: 'about' | 'services' | 'work' | 'industries' | 'resources';
  onSelect: (item: string) => void;
}

export const NavDropdowns: React.FC<DropdownContentProps> = ({ type, onSelect }) => {
  if (type === 'services') {
    return (
      <div className="w-[620px] p-4 bg-white rounded-2xl shadow-xl border border-slate-100/90 grid grid-cols-2 gap-2 text-slate-800">
        
        {/* Niche Video Services */}
        <button
          onClick={() => onSelect('short-form-viral-reels')}
          className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors text-left group"
        >
          <div className="p-2 rounded-lg bg-red-50 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors">
            <Smartphone className="w-4 h-4" />
          </div>
          <div>
            <div className="font-bold text-xs text-slate-900 group-hover:text-red-600 transition-colors">Short-Form Viral Reels</div>
            <div className="text-[11px] text-slate-500 mt-0.5">9:16 vertical, Hormozi captions & hook SFX in 24h</div>
          </div>
        </button>

        <button
          onClick={() => onSelect('youtube-longform-documentaries')}
          className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors text-left group"
        >
          <div className="p-2 rounded-lg bg-red-50 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors">
            <Clapperboard className="w-4 h-4" />
          </div>
          <div>
            <div className="font-bold text-xs text-slate-900 group-hover:text-red-600 transition-colors">YouTube Widescreen Edits</div>
            <div className="text-[11px] text-slate-500 mt-0.5">Multi-cam, B-roll, story pacing & color grading</div>
          </div>
        </button>

        <button
          onClick={() => onSelect('dtc-ecommerce-video-ads')}
          className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors text-left group"
        >
          <div className="p-2 rounded-lg bg-rose-50 text-rose-600 group-hover:bg-rose-600 group-hover:text-white transition-colors">
            <Target className="w-4 h-4" />
          </div>
          <div>
            <div className="font-bold text-xs text-slate-900 group-hover:text-rose-600 transition-colors">DTC Performance Ads</div>
            <div className="text-[11px] text-slate-500 mt-0.5">3 hook variations, UGC edits & direct-response CTAs</div>
          </div>
        </button>

        <button
          onClick={() => onSelect('saas-b2b-product-demos')}
          className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors text-left group"
        >
          <div className="p-2 rounded-lg bg-red-50 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors">
            <Code className="w-4 h-4" />
          </div>
          <div>
            <div className="font-bold text-xs text-slate-900 group-hover:text-red-600 transition-colors">SaaS & Product Demos</div>
            <div className="text-[11px] text-slate-500 mt-0.5">Cursor tracking, feature zooms & UI overlays</div>
          </div>
        </button>

        <button
          onClick={() => onSelect('podcast-multicam-editing')}
          className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors text-left group"
        >
          <div className="p-2 rounded-lg bg-red-50 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors">
            <Volume2 className="w-4 h-4" />
          </div>
          <div>
            <div className="font-bold text-xs text-slate-900 group-hover:text-red-600 transition-colors">Podcast Multi-Cam Edits</div>
            <div className="text-[11px] text-slate-500 mt-0.5">1 podcast master &rarr; 15 vertical clips</div>
          </div>
        </button>

        <button
          onClick={() => onSelect('3d-motion-graphics-vfx')}
          className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors text-left group"
        >
          <div className="p-2 rounded-lg bg-amber-50 text-amber-600 group-hover:bg-amber-600 group-hover:text-white transition-colors">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <div className="font-bold text-xs text-slate-900 group-hover:text-amber-600 transition-colors">3D Motion & VFX</div>
            <div className="text-[11px] text-slate-500 mt-0.5">After Effects, logo stings & kinetic text</div>
          </div>
        </button>

        <button
          onClick={() => onSelect('high-ctr-youtube-thumbnails')}
          className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors text-left group"
        >
          <div className="p-2 rounded-lg bg-rose-50 text-rose-600 group-hover:bg-rose-600 group-hover:text-white transition-colors">
            <Palette className="w-4 h-4" />
          </div>
          <div>
            <div className="font-bold text-xs text-slate-900 group-hover:text-rose-600 transition-colors">High-CTR Thumbnails</div>
            <div className="text-[11px] text-slate-500 mt-0.5">3 A/B test variations in 12-24 hours</div>
          </div>
        </button>

        <button
          onClick={() => onSelect('Web & Apps')}
          className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors text-left group"
        >
          <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
            <Globe className="w-4 h-4" />
          </div>
          <div>
            <div className="font-bold text-xs text-slate-900 group-hover:text-emerald-600 transition-colors">Web & Mobile Apps</div>
            <div className="text-[11px] text-slate-500 mt-0.5">React, Next.js & Framer sites</div>
          </div>
        </button>

      </div>
    );
  }

  if (type === 'about') {
    return (
      <div className="w-[320px] p-3 bg-white rounded-2xl shadow-xl border border-slate-100 flex flex-col gap-1 text-slate-800">
        <button onClick={() => onSelect('About Us')} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 text-left">
          <Building2 className="w-4 h-4 text-slate-500" />
          <div>
            <div className="font-medium text-sm text-slate-900">About Redpxls</div>
            <div className="text-xs text-slate-500">US HQ & vetted global top 1% creators</div>
          </div>
        </button>

        <button onClick={() => onSelect('Blog')} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 text-left group">
          <BookOpen className="w-4 h-4 text-red-600 group-hover:scale-110 transition-transform" />
          <div>
            <div className="font-medium text-sm text-slate-900 group-hover:text-red-600 transition-colors">Blog & Creator Playbooks</div>
            <div className="text-xs text-slate-500">Viral content formulas & design tips</div>
          </div>
        </button>

        <button onClick={() => onSelect('Team')} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 text-left">
          <Users className="w-4 h-4 text-slate-500" />
          <div>
            <div className="font-medium text-sm text-slate-900">Our Team & Process</div>
            <div className="text-xs text-slate-500">Dedicated creative directors & editors</div>
          </div>
        </button>

         
      </div>
    );
  }

  if (type === 'work') {
    return (
      <div className="w-[380px] p-3 bg-white rounded-2xl shadow-xl border border-slate-100 flex flex-col gap-1">
        <button onClick={() => onSelect('Video Portfolio')} className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 text-left">
          <div className="flex items-center gap-3">
            <Video className="w-4 h-4 text-red-600" />
            <span className="font-medium text-sm text-slate-900">Video & Short-form Edits</span>
          </div>
          <span className="text-xs bg-red-50 text-red-600 px-2 py-0.5 rounded-full font-semibold">2,400+ Done</span>
        </button>

        <button onClick={() => onSelect('Web Case Studies')} className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 text-left">
          <div className="flex items-center gap-3">
            <Globe className="w-4 h-4 text-rose-600" />
            <span className="font-medium text-sm text-slate-900">Web & App Showcases</span>
          </div>
          <span className="text-xs bg-rose-50 text-rose-600 px-2 py-0.5 rounded-full font-semibold">High Converting</span>
        </button>

        <button onClick={() => onSelect('Design Gallery')} className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 text-left">
          <div className="flex items-center gap-3">
            <Layers className="w-4 h-4 text-red-600" />
            <span className="font-medium text-sm text-slate-900">Brand Systems & Graphics</span>
          </div>
          <span className="text-xs bg-red-50 text-red-600 px-2 py-0.5 rounded-full font-semibold">10k+ Assets</span>
        </button>
      </div>
    );
  }

  if (type === 'industries') {
    const industriesList = [
      { name: 'SaaS & Tech Startups', icon: Code },
      { name: 'E-Commerce & DTC Brands', icon: ShoppingBag },
      { name: 'YouTube & TikTok Creators', icon: Video },
      { name: 'Agencies & Media Houses', icon: Users },
      { name: 'Finance, Crypto & FinTech', icon: TrendingUp },
      { name: 'Real Estate & Luxury Property', icon: Home },
      { name: 'Health, Fitness & Wellness', icon: HeartPulse },
      { name: 'Education & Online Course Creators', icon: BookOpen },
      { name: 'Gaming, Esports & Entertainment', icon: Gamepad2 }
    ];

    return (
      <div className="w-[380px] p-3 bg-white rounded-2xl shadow-xl border border-slate-100 grid grid-cols-1 gap-1">
        {industriesList.map((ind) => {
          const IconComp = ind.icon;
          return (
            <button
              key={ind.name}
              onClick={() => onSelect(ind.name)}
              className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 text-left font-semibold text-xs text-slate-800 hover:text-red-600 transition-colors group"
            >
              <div className="p-1.5 rounded-lg bg-red-50 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors">
                <IconComp className="w-3.5 h-3.5" />
              </div>
              <span className="flex-1">{ind.name}</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-red-600 transition-colors" />
            </button>
          );
        })}
      </div>
    );
  }

  // resources
  return (
    <div className="w-[360px] p-3 bg-white rounded-2xl shadow-xl border border-slate-100 flex flex-col gap-1">
      {/* <button onClick={() => onSelect('Verified Client ROI & Case Studies')} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 text-left group">
        <Award className="w-4 h-4 text-emerald-600 group-hover:scale-110 transition-transform" />
        <div>
          <div className="font-bold text-sm text-slate-900 group-hover:text-emerald-600 transition-colors">Verified Case Studies & ROI</div>
          <div className="text-xs text-slate-500">Real client demo growth & case data</div>
        </div>
      </button> */}

     

      <button onClick={() => onSelect('Global Regions')} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 text-left group">
        <Globe className="w-4 h-4 text-red-600 group-hover:scale-110 transition-transform" />
        <div>
          <div className="font-bold text-sm text-slate-900 group-hover:text-red-600 transition-colors">US, UK, Canada & EU Coverage</div>
          <div className="text-xs text-slate-500">EST, PST, GMT & CET timezone SLAs</div>
        </div>
      </button>

      <button onClick={() => onSelect('White-Label Partner')} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 text-left group">
        <Users className="w-4 h-4 text-rose-600 group-hover:scale-110 transition-transform" />
        <div>
          <div className="font-bold text-sm text-slate-900 group-hover:text-rose-600 transition-colors">White-Label Agency Program</div>
          <div className="text-xs text-slate-500">Resell with 65%+ net margins & portal</div>
        </div>
      </button>

      <button onClick={() => onSelect('Compare Alternatives')} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 text-left group">
        <Calculator className="w-4 h-4 text-red-600 group-hover:scale-110 transition-transform" />
        <div>
          <div className="font-bold text-sm text-slate-900 group-hover:text-red-600 transition-colors">Why Redpxls vs In-House Hiring</div>
          <div className="text-xs text-slate-500">Save $80k+/year vs full-time staff</div>
        </div>
      </button>

      <button onClick={() => onSelect('Pricing Calculator')} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 text-left">
        <Calculator className="w-4 h-4 text-slate-600" />
        <div>
          <div className="font-medium text-sm text-slate-900">Instant Pricing Estimator</div>
          <div className="text-xs text-slate-500">Itemized quote in 2 minutes</div>
        </div>
      </button>

      <button onClick={() => onSelect('Blog')} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 text-left">
        <BookOpen className="w-4 h-4 text-emerald-600" />
        <div>
          <div className="font-medium text-sm text-slate-900">Creator & Brand Playbooks</div>
          <div className="text-xs text-slate-500">Viral content formulas & design tips</div>
        </div>
      </button>

      <button onClick={() => onSelect('FAQ')} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 text-left">
        <HelpCircle className="w-4 h-4 text-amber-600" />
        <div>
          <div className="font-medium text-sm text-slate-900">Frequently Asked Questions</div>
          <div className="text-xs text-slate-500">Turnaround, revisions & rights</div>
        </div>
      </button>
    </div>
  );
};
