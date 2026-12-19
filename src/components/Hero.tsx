"use client";

import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { AnimatedWaveLines } from './AnimatedWaveLines';

interface HeroProps {
  onStartNow: (email: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onStartNow }) => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      onStartNow('hello@creator.com');
      return;
    }
    setSubmitted(true);
    setTimeout(() => {
      onStartNow(email);
      setSubmitted(false);
    }, 400);
  };

  return (
    <section className="relative min-h-[80vh] flex flex-col justify-center items-center pt-4 pb-16 sm:pt-8 sm:pb-24 px-4 bg-transparent">
      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col items-center text-center mt-2 sm:mt-6">
        
        {/* CONNECTED CREATOR BADGE PILL */}
        <div className="flex items-center justify-center w-full max-w-xl mx-auto mb-8 sm:mb-12">
          
          {/* Left Horizontal Line with End Dot */}
          <div className="hidden sm:flex items-center flex-1">
            <div className="w-2.5 h-2.5 rounded-full bg-white border border-slate-300 shadow-xs"></div>
            <div className="h-[1.5px] w-full bg-gradient-to-r from-white via-slate-300/80 to-slate-200"></div>
          </div>

          {/* Center Badge Pill */}
          <div className="bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-[0_4px_20px_rgba(0,0,0,0.04)] rounded-full px-4 sm:px-6 py-2.5 flex items-center gap-3 sm:gap-4 mx-2">
            <span className="text-xs sm:text-sm font-semibold text-slate-800 tracking-tight whitespace-nowrap">
              Loved by <span className="text-red-600 font-bold">1,000+</span> creators
            </span>

            {/* Overlapping Creator Avatars */}
            <div className="flex items-center -space-x-2.5 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
                alt="Creator 1"
                referrerPolicy="no-referrer"
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-white object-cover shadow-xs"
              />
              <img
                src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80"
                alt="Creator 2"
                referrerPolicy="no-referrer"
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-white object-cover shadow-xs"
              />
              <img
                src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=120&q=80"
                alt="Creator 3"
                referrerPolicy="no-referrer"
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-white object-cover shadow-xs"
              />
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80"
                alt="Creator 4"
                referrerPolicy="no-referrer"
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-white object-cover shadow-xs"
              />
            </div>
          </div>

          {/* Right Horizontal Line with End Dot */}
          <div className="hidden sm:flex items-center flex-1">
            <div className="h-[1.5px] w-full bg-gradient-to-l from-white via-slate-300/80 to-slate-200"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-white border border-slate-300 shadow-xs"></div>
          </div>

        </div>

        {/* MAIN HEADLINE */}
        <h1 className="font-heading font-black text-4xl sm:text-6xl md:text-7xl lg:text-[80px] tracking-tight text-slate-950 leading-[1.06] max-w-5xl mx-auto">
          Your whole creative team, <br className="hidden sm:block" />
          <span className="inline-block">on demand.</span>
        </h1>

        {/* SUBHEADLINE */}
        <p className="text-slate-600 font-medium text-base sm:text-xl lg:text-2xl max-w-3xl mx-auto mt-6 sm:mt-8 leading-relaxed sm:leading-snug">
          Video editing and creative growth strategy for creators , brands , companies -<br className="hidden sm:block" />
          <span className="text-slate-700 font-semibold">10,000+ projects delivered, first cut in 24 hours.</span>
        </p>

        

      </div>
    </section>
  );
};
