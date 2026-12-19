"use client";

import React, { useState } from 'react';
import { 
  Film, 
  Sparkles, 
  CheckCircle2, 
  Zap, 
  ArrowRight,
  Youtube,
  Settings
} from 'lucide-react';

interface IntroVideoSectionProps {
  onStartProject: () => void;
}

export const IntroVideoSection: React.FC<IntroVideoSectionProps> = ({ onStartProject }) => {
  const [youtubeId, setYoutubeId] = useState('LXb3EKWsInQ');
  const [inputUrl, setInputUrl] = useState('');
  const [isEditingUrl, setIsEditingUrl] = useState(false);

  // Helper function to extract YouTube ID from URL or return the raw string
  const extractYoutubeId = (urlOrId: string) => {
    const trimmed = urlOrId.trim();
    if (!trimmed) return 'LXb3EKWsInQ';
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = trimmed.match(regExp);
    return (match && match[2].length === 11) ? match[2] : trimmed;
  };

  const handleApplyUrl = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputUrl.trim()) {
      const extracted = extractYoutubeId(inputUrl);
      setYoutubeId(extracted);
      setIsEditingUrl(false);
      setInputUrl('');
    }
  };

  return (
    <section className="py-12 sm:py-20 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* SECTION HEADER */}
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-100 text-red-700 text-xs font-extrabold uppercase tracking-wider mb-3 border border-red-200/60 shadow-xs">
          <Film className="w-3.5 h-3.5 text-red-600" />
          <span>Showreel & Video Overview</span>
        </div>
        
        <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight leading-[1.15]">
          Watch how we bring your <span className="text-red-600">brand vision</span> to life.
        </h2>
        <p className="mt-3 text-sm sm:text-base text-slate-600 font-medium max-w-2xl mx-auto leading-relaxed">
          Take a look at our editing workflow, motion design hooks, high-CTR thumbnail craft, and client results in this embedded YouTube showreel.
        </p>
      </div>

      {/* EMBEDDED YOUTUBE VIDEO CONTAINER */}
      <div className="relative max-w-5xl mx-auto">
        {/* Glow backdrop behind player */}
        <div className="absolute -inset-4 bg-gradient-to-r from-red-600/20 via-pink-600/10 to-red-600/20 rounded-[2.5rem] blur-2xl opacity-75 pointer-events-none"></div>

        {/* Player Frame Wrapper */}
        <div className="relative bg-slate-950 rounded-3xl overflow-hidden shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)] border border-slate-800/80 group">
          
          {/* WATERMARK / BRAND BADGE AT TOP RIGHT */}
        

          {/* YouTube iframe embed */}
          <div className="relative aspect-video w-full bg-slate-950">
            <iframe
              src={`https://www.youtube.com/embed/QLlwhJO99Aw?si=jVo9s4qkPj_FSgjI&amp;controls=0`}
              title="REDPXLS Featured Agency Showreel"
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>

        {/* BOTTOM HIGHLIGHTS & CTA BAR */}
        <div className="mt-6 bg-white rounded-2xl p-4 sm:p-6 border border-slate-200/80 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-red-50 text-red-600 rounded-xl">
                <Zap className="w-4 h-4" />
              </div>
              <div>
                <div className="font-extrabold text-slate-900">24-Hour First Cut</div>
                <div className="text-slate-500 text-[11px]">Rapid turnaround on short-form reels</div>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div>
                <div className="font-extrabold text-slate-900">4K Color & Sound</div>
                <div className="text-slate-500 text-[11px]">Pro color grading & audio mastering</div>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-red-50 text-red-600 rounded-xl">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <div className="font-extrabold text-slate-900">Hook & Motion Design</div>
                <div className="text-slate-500 text-[11px]">Custom 2D/3D graphics & kinetic text</div>
              </div>
            </div>
          </div>

          <button
            onClick={onStartProject}
            className="w-full md:w-auto bg-slate-950 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-xl flex items-center justify-center gap-2 shadow-md transition-all hover:scale-[1.02] cursor-pointer whitespace-nowrap"
          >
            <span>Get Started With Your Video</span>
            <ArrowRight className="w-4 h-4 text-red-500" />
          </button>
        </div>
      </div>
    </section>
  );
};
