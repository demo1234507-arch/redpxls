"use client";

import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onStartProject: () => void;
  onNavSelect: (item: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onStartProject, onNavSelect }) => {
  return (
    <footer className="bg-slate-950 text-white pt-16 pb-12 px-4 border-t border-slate-900">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center">
              <span className="font-heading font-black text-2xl tracking-tight text-white font-extrabold">
                Red<span className="text-red-500">pxls</span>
              </span>
            </div>

            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              Your whole creative team, on demand. Video editing, graphic design, web & app design, and viral growth strategy.
            </p>

            <button
              onClick={onStartProject}
              className="bg-red-600 hover:bg-red-700 text-white font-bold text-xs px-5 py-2.5 rounded-full inline-flex items-center gap-2"
            >
              <span>Start Your Project</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Nav Links */}
          <div>
            <div className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-4">Services</div>
            <ul className="space-y-2 text-xs text-slate-400 font-medium">
              <li><button onClick={() => onNavSelect('Video Editing')} className="hover:text-white">Video Editing & Reels</button></li>
              <li><button onClick={() => onNavSelect('Design')} className="hover:text-white">Graphic Design & Brand</button></li>
              <li><button onClick={() => onNavSelect('Web & Apps')} className="hover:text-white">Web & Mobile Apps</button></li>
              <li><button onClick={() => onNavSelect('Growth Strategy')} className="hover:text-white">Growth & Scriptwriting</button></li>
            </ul>
          </div>

          <div>
            <div className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-4">Company</div>
            <ul className="space-y-2 text-xs text-slate-400 font-medium">
              <li><button onClick={() => onNavSelect('About Us')} className="hover:text-white cursor-pointer">About Us</button></li>
              <li><button onClick={() => onNavSelect('Blog')} className="hover:text-white cursor-pointer text-red-400">Blog & Playbooks</button></li>
              <li><button onClick={() => onNavSelect('Case Studies')} className="hover:text-white cursor-pointer text-emerald-400 font-bold">Client Case Studies & ROI</button></li>
              <li><button onClick={() => onNavSelect('Careers')} className="hover:text-white cursor-pointer">Careers & Roles</button></li>
              <li><button onClick={() => onNavSelect('Partners')} className="hover:text-white cursor-pointer">Partner & Affiliate Program</button></li>
              <li><button onClick={() => onNavSelect('Trust & Security')} className="hover:text-white cursor-pointer">GDPR & Security</button></li>
              <li><button onClick={() => onNavSelect('Contact')} className="hover:text-white cursor-pointer">Contact Sales</button></li>
            </ul>
          </div>

          <div>
            <div className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-4">Resources</div>
            <ul className="space-y-2 text-xs text-slate-400 font-medium">
              <li><button onClick={() => onNavSelect('Free Tools')} className="hover:text-white cursor-pointer text-amber-400 font-bold">Free Video ROI Calculators</button></li>
              <li><button onClick={() => onNavSelect('Global Regions')} className="hover:text-white cursor-pointer text-red-400 font-bold">🇺🇸 🇬🇧 🇨🇦 🇪🇺 Global Hub</button></li>
              <li><button onClick={() => onNavSelect('White-Label Partner')} className="hover:text-white cursor-pointer text-rose-300 font-semibold">White-Label Partner Program</button></li>
              <li><button onClick={() => onNavSelect('Compare Alternatives')} className="hover:text-white cursor-pointer">Why Redpxls vs In-House</button></li>
              <li><button onClick={() => onNavSelect('FAQ')} className="hover:text-white cursor-pointer">FAQ & Guarantees</button></li>
              <li><button onClick={() => onNavSelect('Login')} className="hover:text-white cursor-pointer">Client Portal Login</button></li>
            </ul>
          </div>

        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-medium">
          <div>© {new Date().getFullYear()} Redpxls Inc. All rights reserved. • US Headquarters</div>
          <div className="flex flex-wrap items-center gap-6">
            <button onClick={() => onNavSelect('Privacy Policy')} className="hover:text-slate-300 cursor-pointer">Privacy Policy</button>
            <button onClick={() => onNavSelect('Terms of Service')} className="hover:text-slate-300 cursor-pointer">Terms of Service</button>
            <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer" className="hover:text-slate-300">Sitemap XML</a>
            <a href="/llms.txt" target="_blank" rel="noopener noreferrer" className="hover:text-slate-300 text-red-400 font-semibold">AI / LLM Index</a>
            <a href="/robots.txt" target="_blank" rel="noopener noreferrer" className="hover:text-slate-300">Robots.txt</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
