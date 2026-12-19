"use client";

import React, { useState } from 'react';
import { 
  BookOpen, 
  Download, 
  Calculator, 
  Sparkles, 
  FileText, 
  TrendingUp, 
  CheckCircle2, 
  Lock, 
  ArrowRight,
  Search,
  MessageSquare
} from 'lucide-react';
import { RESOURCES_DATA, ResourceItem } from '../data/seoData';
import { downloadSitemapFile, getSitemapUrls } from '../utils/sitemapGenerator';

interface ResourcesPageProps {
  onStartProject: () => void;
  onNavSelect: (page: string) => void;
}

export const ResourcesPage: React.FC<ResourcesPageProps> = ({ onStartProject, onNavSelect }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [leadModalResource, setLeadModalResource] = useState<ResourceItem | null>(null);
  const [prospectEmail, setProspectEmail] = useState('');
  const [prospectName, setProspectName] = useState('');
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // ROI Calculator State
  const [monthlyVideoVolume, setMonthlyVideoVolume] = useState(12);
  const [currentAgencyRate, setCurrentAgencyRate] = useState(450); // per video
  const calculatedRedpxlsCost = monthlyVideoVolume * 175; // Redpxls flat cost
  const calculatedCurrentCost = monthlyVideoVolume * currentAgencyRate;
  const annualSavings = Math.max(0, (calculatedCurrentCost - calculatedRedpxlsCost) * 12);

  const categories = ['All', 'Playbook', 'ROI Calculator', 'Template', 'Case Study'];

  const filteredResources = RESOURCES_DATA.filter((r) => {
    const matchesCategory = selectedCategory === 'All' || r.category === selectedCategory;
    const matchesSearch =
      searchQuery === '' ||
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prospectEmail) return;
    setDownloadSuccess(true);
    setTimeout(() => {
      setDownloadSuccess(false);
      setLeadModalResource(null);
      setProspectEmail('');
      setProspectName('');
    }, 2800);
  };

  return (
    <div className="w-full bg-[#fff8f8] text-slate-900 pt-8 pb-20 font-['Plus_Jakarta_Sans',sans-serif]">
      
      {/* Breadcrumb */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-6">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <button onClick={() => onNavSelect('home')} className="hover:text-slate-900">Home</button>
          <span>/</span>
          <span className="text-red-600 font-bold">Resources & Inbound Lead Playbooks</span>
        </div>
      </div>

      {/* HERO SECTION */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-4 mb-14">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-100 border border-red-200 text-red-600 font-extrabold text-xs uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Growth Guides & Inbound Playbooks</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-950 font-heading tracking-tight leading-tight">
          SEO, GEO & Video Growth <span className="text-red-600">Resources</span>
        </h1>
        <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Free playbooks, viral hook swipe files, and B2B video ROI calculators to help your brand rank higher on Google & AI search engines while capturing high-intent leads.
        </p>

        {/* Search */}
        <div className="relative max-w-md mx-auto pt-2">
          <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search guides, calculators, & case studies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-full text-sm font-medium text-slate-900 placeholder:text-slate-400 shadow-xs focus:outline-none focus:ring-2 focus:ring-red-500/30"
          />
        </div>
      </div>

      {/* INTERACTIVE B2B VIDEO ROI CALCULATOR */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 mb-16">
        <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white rounded-3xl p-6 sm:p-10 shadow-2xl border border-slate-800">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 rounded-xl bg-red-600 text-white">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black font-heading">B2B Video Marketing ROI & Cost Estimator</h2>
              <p className="text-xs sm:text-sm text-slate-400">See how much you save switching to Redpxls 24h video editing retainer</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 pt-6 border-t border-slate-800">
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-xs font-bold text-slate-300 mb-2">
                  <span>Monthly Videos / Shorts Needed</span>
                  <span className="text-red-400 font-extrabold text-sm">{monthlyVideoVolume} videos/mo</span>
                </div>
                <input
                  type="range"
                  min="4"
                  max="60"
                  step="2"
                  value={monthlyVideoVolume}
                  onChange={(e) => setMonthlyVideoVolume(Number(e.target.value))}
                  className="w-full accent-red-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold text-slate-300 mb-2">
                  <span>Current Cost per Video (Freelancer / In-house)</span>
                  <span className="text-red-400 font-extrabold text-sm">${currentAgencyRate} / edit</span>
                </div>
                <input
                  type="range"
                  min="200"
                  max="1200"
                  step="50"
                  value={currentAgencyRate}
                  onChange={(e) => setCurrentAgencyRate(Number(e.target.value))}
                  className="w-full accent-red-600 cursor-pointer"
                />
              </div>

              <div className="bg-slate-900/80 rounded-2xl p-4 border border-slate-800 text-xs text-slate-400 space-y-1">
                <div className="flex justify-between">
                  <span>Current Estimated Annual Spend:</span>
                  <span className="text-white font-bold">${(calculatedCurrentCost * 12).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Redpxls Estimated Annual Spend:</span>
                  <span className="text-red-400 font-bold">${(calculatedRedpxlsCost * 12).toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="bg-red-950/40 border border-red-800/60 rounded-2xl p-6 flex flex-col justify-between text-center md:text-left space-y-4">
              <div>
                <span className="text-xs font-bold text-red-400 uppercase tracking-wider">Projected Annual Savings</span>
                <div className="text-4xl sm:text-5xl font-black text-white font-heading mt-1">
                  ${annualSavings.toLocaleString()}
                </div>
                <p className="text-xs text-red-200 mt-2 leading-relaxed">
                  Plus guaranteed 24-hour turnaround, unlimited revisions, and dedicated US creative director oversight.
                </p>
              </div>

              <button
                onClick={onStartProject}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3.5 rounded-full shadow-lg transition-all hover:scale-[1.02] text-xs sm:text-sm flex items-center justify-center gap-2"
              >
                <span>Claim Your Custom Pricing Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* RESOURCE ITEMS GRID */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        
        {/* Category Pills */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-slate-900 text-white shadow-md scale-105'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredResources.map((res) => (
            <div
              key={res.id}
              className="bg-white border border-slate-200/90 rounded-3xl p-7 shadow-sm hover:shadow-xl hover:border-red-300 transition-all duration-200 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-red-600 bg-red-50 border border-red-100 px-3 py-1 rounded-full uppercase tracking-wider">
                    {res.category}
                  </span>
                  <span className="text-xs text-slate-400 font-medium">{res.readTime}</span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 font-heading leading-snug">
                  {res.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {res.description}
                </p>

                <div className="bg-slate-50 rounded-xl p-3 text-xs text-slate-500 italic border border-slate-100">
                  "{res.contentSnippet}"
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-400 font-medium">{res.downloadCount}</span>
                <button
                  onClick={() => setLeadModalResource(res)}
                  className="bg-slate-900 hover:bg-red-600 text-white font-bold text-xs px-5 py-2.5 rounded-full transition-colors flex items-center gap-2"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Get Free Access</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* DYNAMIC SITEMAP & AI INDEXING STATUS CARD */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 mt-16 mb-8">
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold text-xs">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>SEO & AI Crawler Indexing Active</span>
              </div>
              <h3 className="text-xl font-extrabold text-slate-900 font-heading">
                Dynamic Sitemap & Search Index Generator
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Our dynamic sitemap engine automatically indexes {getSitemapUrls().length} high-intent URLs across core pages, 24h service offerings, industry verticals, and AI growth playbooks to guarantee top-tier crawling by Google, ChatGPT, Gemini, and Perplexity.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href="/sitemap.xml"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs px-5 py-3 rounded-2xl text-center transition-colors"
              >
                View Live sitemap.xml
              </a>
              <button
                onClick={() => downloadSitemapFile('https://redpxls.com')}
                className="bg-red-600 hover:bg-red-700 text-white font-bold text-xs px-5 py-3 rounded-2xl flex items-center justify-center gap-2 shadow-md transition-all"
              >
                <Download className="w-4 h-4" />
                <span>Download Fresh sitemap.xml</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* LEAD CAPTURE DOWNLOAD MODAL */}
      {leadModalResource && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-100 relative">
            <button
              onClick={() => setLeadModalResource(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-900 text-lg font-bold p-1"
            >
              ✕
            </button>

            {downloadSuccess ? (
              <div className="text-center py-8 space-y-3 animate-in zoom-in duration-200">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-extrabold text-slate-900 font-heading">Resource Unlocked!</h3>
                <p className="text-xs text-slate-600">
                  We sent <strong>{leadModalResource.title}</strong> directly to {prospectEmail}. Check your inbox!
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="text-center space-y-1">
                  <div className="inline-flex p-2.5 rounded-2xl bg-red-50 text-red-600 mb-1">
                    <FileText className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-900 font-heading">
                    Instant Access: {leadModalResource.title}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Enter your work email to receive this free inbound lead playbook & template pack.
                  </p>
                </div>

                <form onSubmit={handleLeadSubmit} className="space-y-3 pt-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Morgan"
                      value={prospectName}
                      onChange={(e) => setProspectName(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:border-red-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Work Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="alex@company.com"
                      value={prospectEmail}
                      onChange={(e) => setProspectEmail(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:border-red-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-xl shadow-lg transition-all text-xs flex items-center justify-center gap-2 mt-2"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Playbook Now</span>
                  </button>

                  <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-400 pt-1">
                    <Lock className="w-3 h-3" />
                    <span>100% Free. Zero spam. Unsubscribe anytime.</span>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
