"use client";

import React, { useState } from 'react';
import { ChevronDown, Search, Sparkles, HelpCircle, MessageSquare } from 'lucide-react';
import { FAQ_ITEMS, FaqItem } from '../data/seoData';

interface FaqSectionProps {
  onStartProject?: () => void;
  compact?: boolean;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onStartProject, compact = false }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [openId, setOpenId] = useState<string>('f1');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', 'Video Editing', 'Turnaround & Revisions', 'Pricing & Plans', 'SEO & AI Search', 'General'];

  const filteredFaqs = FAQ_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch =
      searchQuery.trim() === '' ||
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="faq" className={`w-full ${compact ? 'py-10' : 'py-20'} bg-white text-slate-900 border-t border-slate-100 relative overflow-hidden`}>
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-50 border border-red-100 text-red-600 font-bold text-xs uppercase tracking-widest mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Got Questions? We Have Answers</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 font-heading tracking-tight">
            Frequently Asked <span className="text-red-600">Questions</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
            Everything you need to know about our 24-hour turnaround, video editing process, pricing, GEO/SEO optimizations, and creative workflow.
          </p>

          {/* Search Bar */}
          <div className="relative max-w-md mx-auto mt-6">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search questions (e.g. turnaround, revisions, pricing)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-full text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-red-500/30 focus:border-red-500 transition-all shadow-xs"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                activeCategory === cat
                  ? 'bg-slate-900 text-white shadow-md scale-105'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`border rounded-2xl transition-all duration-200 ${
                    isOpen
                      ? 'bg-red-50/30 border-red-200 shadow-md ring-1 ring-red-500/10'
                      : 'bg-white border-slate-200 hover:border-slate-300 shadow-xs'
                  }`}
                >
                  <button
                    onClick={() => setOpenId(isOpen ? '' : faq.id)}
                    className="w-full text-left px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                  >
                    <span className="font-bold text-base sm:text-lg text-slate-900 font-heading">
                      {faq.question}
                    </span>
                    <div
                      className={`p-2 rounded-full transition-transform duration-200 shrink-0 ${
                        isOpen ? 'bg-red-600 text-white rotate-180' : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 pt-1 text-slate-600 text-sm sm:text-base leading-relaxed border-t border-red-100/60 animate-in fade-in duration-200">
                      <p>{faq.answer}</p>
                      <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-red-600 bg-red-100/60 px-2.5 py-1 rounded-md">
                        <Sparkles className="w-3 h-3" />
                        <span>Category: {faq.category}</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="text-center py-10 bg-slate-50 rounded-2xl border border-slate-200">
              <p className="text-slate-500 text-sm font-medium">No questions found matching "{searchQuery}".</p>
              <button
                onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
                className="mt-3 text-xs font-bold text-red-600 hover:underline"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>

        {/* Lead Capture Banner inside FAQ */}
        <div className="mt-12 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-bold font-heading">Have a specific question about your project?</h3>
            <p className="text-slate-400 text-xs sm:text-sm max-w-lg">
              Our US creative strategy team is online 24/7. Get a custom scope breakdown and instant quote.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            {onStartProject && (
              <button
                onClick={onStartProject}
                className="bg-red-600 hover:bg-red-700 text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-full shadow-lg transition-all hover:scale-105 flex items-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Ask Creative Strategist</span>
              </button>
            )}
          </div>
        </div>

      </div>
    </section>
  );
};
