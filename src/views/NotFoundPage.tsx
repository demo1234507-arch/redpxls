"use client";

import React from 'react';
import { ArrowLeft, Home, Search, RefreshCw } from 'lucide-react';

interface NotFoundPageProps {
  onNavSelect: (page: string) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavSelect }) => {
  return (
    <div className="w-full min-h-[70vh] bg-[#fdfaf8] flex items-center justify-center py-20 px-4 font-['Plus_Jakarta_Sans',sans-serif]">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-slate-200/90 shadow-2xl text-center space-y-6">
        <div className="w-16 h-16 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center mx-auto text-2xl font-black font-heading">
          404
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-black text-slate-950 font-heading">Page Not Found</h1>
          <p className="text-xs text-slate-600 leading-relaxed">
            The page you are looking for might have been moved, renamed, or is temporarily unavailable.
          </p>
        </div>

        <div className="pt-2 flex flex-col gap-2">
          <button
            onClick={() => onNavSelect('home')}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs py-3.5 rounded-2xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>Return to Homepage</span>
          </button>

          <button
            onClick={() => onNavSelect('services')}
            className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs py-3 rounded-2xl transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Search className="w-4 h-4" />
            <span>Explore On-Demand Services</span>
          </button>
        </div>
      </div>
    </div>
  );
};
