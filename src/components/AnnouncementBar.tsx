"use client";

import React, { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';

interface AnnouncementBarProps {
  onStartClick: () => void;
}

export const AnnouncementBar: React.FC<AnnouncementBarProps> = ({ onStartClick }) => {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="bg-white/90 backdrop-blur-sm border-b border-slate-200/80 text-slate-800 text-xs sm:text-sm py-2.5 px-4 sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Spacer for centering */}
        <div className="w-6 hidden sm:block"></div>

        {/* Center message */}
        <div className="flex items-center justify-center gap-1.5 sm:gap-2 mx-auto font-medium tracking-tight text-slate-700 flex-wrap text-center">
          <span>Free quote in 24 hours</span>
          <span className="text-slate-300">•</span>
          <span>No commitment</span>
          <span className="text-slate-300">•</span>
          {/* <span>600+ five-star reviews</span> */}
          <button
            onClick={onStartClick}
            className="inline-flex items-center gap-1 font-semibold text-red-600 hover:text-red-700 hover:underline ml-1 sm:ml-2 group transition-all"
          >
            <span>Start</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        {/* Close Button */}
        <button
          onClick={() => setVisible(false)}
          className="text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100 transition-colors"
          aria-label="Dismiss announcement"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
