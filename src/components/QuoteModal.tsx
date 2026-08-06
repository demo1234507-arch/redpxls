import React, { useState, useEffect } from 'react';
import { X, Check, ArrowRight, Zap, Clock, ShieldCheck, Sparkles, Video, Palette, Globe, TrendingUp, HelpCircle, FileText, Send, User, Mail, Phone, MessageSquare, Compass, CheckCircle2, ChevronRight, Sliders } from 'lucide-react';
import submitLead from '../lib/submitLead';
interface QuoteModalProps {
  isOpen: boolean;
  initialEmail?: string;
  onClose: () => void;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({ isOpen, initialEmail = '', onClose }) => {
  // Modal View: 'selection' (2 options) | 'quote' (quote engine) | 'lead_form' (requirements discovery)
  const [activeView, setActiveView] = useState<'selection' | 'quote' | 'lead_form'>('selection');

  // Quote Engine state (I know my requirements)
  const [selectedServices, setSelectedServices] = useState<string[]>(['video_reels', 'thumbnails']);
  const [quoteBudget, setQuoteBudget] = useState('$1k - $3k');
  const [customRequirements, setCustomRequirements] = useState('');
  const [quoteSpeed, setQuoteSpeed] = useState<'rush_24h' | 'standard_48h'>('standard_48h');
  const [quoteName, setQuoteName] = useState('');
  const [email, setEmail] = useState(initialEmail || '');
  const [quotePhone, setQuotePhone] = useState('');
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);

  // Lead Form state
  const [leadName, setLeadName] = useState('');
  const [leadEmail, setLeadEmail] = useState(initialEmail || '');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadCompany, setLeadCompany] = useState('');
  const [leadDetails, setLeadDetails] = useState('');
  const [leadBudget, setLeadBudget] = useState('$1k - $3k / mo');
  const [leadContactPref, setLeadContactPref] = useState<'email' | 'whatsapp' | 'call'>('email');
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      // Always start on selection screen when opened
      setActiveView('selection');
      setQuoteSubmitted(false);
      setLeadSubmitted(false);
      if (initialEmail) {
        setEmail(initialEmail);
        setLeadEmail(initialEmail);
      }
    }
  }, [isOpen, initialEmail]);

  if (!isOpen) return null;

  const servicesList = [
    { id: 'video_reels', name: 'Short-Form Video (Reels/TikTok/Shorts)', icon: Video },
    { id: 'youtube_edit', name: 'Long-Form YouTube / Podcast Edit', icon: Video },
    { id: 'thumbnails', name: 'High-CTR Thumbnails & Social Graphics', icon: Palette },
    { id: 'brand_design', name: 'Complete Brand Identity & Guidelines', icon: Palette },
    { id: 'web_design', name: 'High-Converting Web & Landing Page', icon: Globe },
    { id: 'app_ui', name: 'Mobile App UI/UX & Web Prototype', icon: Globe },
    { id: 'growth_strategy', name: 'Hook Strategy & Viral Scriptwriting', icon: TrendingUp },
  ];

  const toggleService = (id: string) => {
    if (selectedServices.includes(id)) {
      if (selectedServices.length > 1) {
        setSelectedServices(selectedServices.filter(s => s !== id));
      }
    } else {
      setSelectedServices([...selectedServices, id]);
    }
  };

  const handleSubmitQuote = async (e: React.FormEvent) => {
    e.preventDefault();
    await submitLead({

leadType:"quote",

source:"Website",

fullName:quoteName,

email:email,

phone:quotePhone,

company:"",

services:selectedServices.join(", "),

budget:quoteBudget,

contactPreference:"",

requirements:customRequirements,

turnaround:quoteSpeed,

pageUrl:window.location.href,

userAgent:navigator.userAgent,

ipAddress:""

});
    setQuoteSubmitted(true);
  };

  const handleSubmitLeadForm =  async (e: React.FormEvent) => {
    e.preventDefault();
    await submitLead({

leadType:"discovery",

source:"Website",

fullName:leadName,

email:leadEmail,

phone:leadPhone,

company:leadCompany,

services:"",

budget:leadBudget,

contactPreference:leadContactPref,

requirements:leadDetails,

turnaround:"",

pageUrl:window.location.href,

userAgent:navigator.userAgent,

ipAddress:""

});
    setLeadSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 w-full max-w-2xl overflow-hidden relative max-h-[92vh] flex flex-col">
        
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
          <div className="flex items-center gap-3">
            {activeView !== 'selection' && !quoteSubmitted && !leadSubmitted && (
              <button
                onClick={() => setActiveView('selection')}
                className="text-xs font-bold text-slate-500 hover:text-slate-900 bg-white border border-slate-200 px-3 py-1.5 rounded-full transition-all shadow-xs flex items-center gap-1"
              >
                ← Back
              </button>
            )}
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-red-100 text-red-700 text-[11px] font-extrabold uppercase tracking-wider">
                  {activeView === 'selection' && 'Start Your Project'}
                  {activeView === 'quote' && 'Exact Quote Engine'}
                  {activeView === 'lead_form' && 'Requirements Discovery'}
                </span>
                <span className="text-xs text-slate-500 hidden sm:inline">• Redpxls Creative Studio</span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-1 font-heading">
                {activeView === 'selection' && 'How would you like to get started?'}
                {activeView === 'quote' && (quoteSubmitted ? '🎉 Your Itemized Quote is Ready!' : 'Customize Your Creative Team Package')}
                {activeView === 'lead_form' && (leadSubmitted ? '🎉 Discovery Request Submitted!' : 'Help Us Figure Out Your Requirements')}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-200/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1">

          {/* ==================== VIEW 1: SELECTION SCREEN ==================== */}
          {activeView === 'selection' && (
            <div className="space-y-6 py-2">
              <div className="text-center max-w-md mx-auto space-y-1.5">
                <p className="text-sm text-slate-600 font-medium">
                  Select the option that best matches your project status right now:
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4">
                
                {/* OPTION 1: I KNOW MY REQUIREMENTS */}
                <button
                  onClick={() => setActiveView('quote')}
                  className="group relative p-5 sm:p-6 rounded-2xl border-2 border-slate-200 hover:border-red-600 bg-gradient-to-br from-white to-slate-50/50 hover:bg-red-50/30 transition-all duration-300 text-left shadow-xs hover:shadow-xl hover:scale-[1.01] flex items-start gap-4 cursor-pointer"
                >
                  <div className="p-3.5 rounded-2xl bg-red-100 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors duration-300 flex-shrink-0">
                    <Sliders className="w-6 h-6" />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-base sm:text-lg font-black text-slate-900 group-hover:text-red-600 transition-colors">
                        1. I know my requirements
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase tracking-wider">
                        Custom Package
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed font-medium">
                      Select your required deliverables, budget range, turnaround speed, and custom specifications.
                    </p>
                    <div className="mt-3 flex items-center text-xs font-bold text-red-600 group-hover:translate-x-1 transition-transform">
                      <span>Select Deliverables & Budget</span>
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </div>
                  </div>
                </button>

                {/* OPTION 2: NEED TO FIGURE OUT MY REQUIREMENT */}
                <button
                  onClick={() => setActiveView('lead_form')}
                  className="group relative p-5 sm:p-6 rounded-2xl border-2 border-slate-200 hover:border-slate-900 bg-gradient-to-br from-white to-slate-50/50 hover:bg-slate-900/5 transition-all duration-300 text-left shadow-xs hover:shadow-xl hover:scale-[1.01] flex items-start gap-4 cursor-pointer"
                >
                  <div className="p-3.5 rounded-2xl bg-slate-100 text-slate-800 group-hover:bg-slate-900 group-hover:text-white transition-colors duration-300 flex-shrink-0">
                    <Compass className="w-6 h-6" />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-base sm:text-lg font-black text-slate-900 group-hover:text-slate-900 transition-colors">
                        2. Need to figure out my requirements
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[10px] font-bold uppercase tracking-wider">
                        Free Consultation
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed font-medium">
                      Not sure about exact deliverables, budget, or strategy? Fill in your brand goals and our creative director will guide you step-by-step.
                    </p>
                    <div className="mt-3 flex items-center text-xs font-bold text-slate-900 group-hover:translate-x-1 transition-transform">
                      <span>Submit Details for Free Guidance</span>
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </div>
                  </div>
                </button>

              </div>

              <div className="pt-2 text-center text-xs text-slate-500 flex items-center justify-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>No commitment required • Free consultation & transparent pricing</span>
              </div>
            </div>
          )}

          {/* ==================== VIEW 2: I KNOW MY REQUIREMENTS ==================== */}
          {activeView === 'quote' && (
            <div>
              {!quoteSubmitted ? (
                <form onSubmit={handleSubmitQuote} className="space-y-5">
                  <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80">
                    <p className="text-xs text-slate-600 font-medium">
                      Select your required deliverables, choose your target budget range, and add any specific guidelines below.
                    </p>
                  </div>

                  {/* 1. Multi-Select Deliverables */}
                  <div>
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">
                      Select Deliverables Needed <span className="text-red-500">*</span>
                    </label>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {servicesList.map((service) => {
                        const Icon = service.icon;
                        const isSelected = selectedServices.includes(service.id);
                        return (
                          <button
                            key={service.id}
                            type="button"
                            onClick={() => toggleService(service.id)}
                            className={`p-3 rounded-2xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                              isSelected
                                ? 'border-red-600 bg-red-50/70 ring-2 ring-red-600/20 shadow-xs'
                                : 'border-slate-200 hover:border-slate-300 bg-white'
                            }`}
                          >
                            <div className="flex items-center gap-2.5">
                              <div className={`p-2 rounded-xl ${isSelected ? 'bg-red-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
                                <Icon className="w-4 h-4" />
                              </div>
                              <div>
                                <div className="text-xs font-bold text-slate-900">{service.name}</div>
                              </div>
                            </div>

                            <div className={`w-5 h-5 rounded-md flex-shrink-0 flex items-center justify-center transition-colors ${isSelected ? 'bg-red-600 text-white' : 'border border-slate-300'}`}>
                              {isSelected && <Check className="w-3.5 h-3.5" />}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 2. Budget Range Selector Buttons */}
                  <div>
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">
                      Budget Range <span className="text-red-500">*</span>
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                      {['< $1k', '$1k - $3k', '$3k - $5k', '$5k - $10k', '$10k+'].map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setQuoteBudget(b)}
                          className={`py-2.5 px-2 text-xs font-bold rounded-xl border transition-all text-center cursor-pointer ${
                            quoteBudget === b
                              ? 'border-red-600 bg-red-600 text-white shadow-xs font-black'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 3. Input Box for Other Requirements */}
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">
                      Other Custom Requirements or Specific Notes
                    </label>
                    <textarea
                      value={customRequirements}
                      onChange={(e) => setCustomRequirements(e.target.value)}
                      rows={2}
                      placeholder="Specify any additional deliverables, preferred tools/software, style references, aspect ratios, or custom needs..."
                      className="w-full p-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-red-500 text-sm font-medium"
                    />
                  </div>

                  {/* 4. Contact Info */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">
                        Your Full Name
                      </label>
                      <input
                        type="text"
                        value={quoteName}
                        onChange={(e) => setQuoteName(e.target.value)}
                        placeholder="e.g. Sarah Jenkins"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-red-500 text-sm font-medium"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">
                        Work Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="sarah@company.com"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-red-500 text-sm font-medium"
                        required
                      />
                    </div>
                  </div>

                  <div className="pt-2 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setActiveView('selection')}
                      className="text-xs font-bold text-slate-500 hover:text-slate-800"
                    >
                      ← Back to Options
                    </button>

                    <button
                      type="submit"
                      className="bg-red-600 hover:bg-red-700 text-white font-bold text-sm px-8 py-3 rounded-full flex items-center gap-2 shadow-lg transition-all hover:scale-[1.02] cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Submit Requirements & Get Proposal</span>
                    </button>
                  </div>
                </form>
              ) : (
                <div className="text-center py-8 space-y-4">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <Check className="w-8 h-8" />
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900">Requirements Received!</h3>
                  
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    Thank you {quoteName ? <span className="font-bold text-slate-900">{quoteName}</span> : ''}! Our creative director is reviewing your deliverables and budget. We will send a tailored proposal to <span className="font-bold text-slate-900">{email}</span> within 2 hours.
                  </p>

                  <div className="p-4 bg-red-50 rounded-2xl max-w-md mx-auto text-left space-y-1.5 border border-red-100">
                    <div className="text-xs font-bold text-red-900 uppercase tracking-wider">Submitted Details:</div>
                    <div className="text-xs text-red-800">• <span className="font-bold">Services ({selectedServices.length}):</span> {servicesList.filter(s => selectedServices.includes(s.id)).map(s => s.name).join(', ')}</div>
                    <div className="text-xs text-red-800">• <span className="font-bold">Budget Range:</span> {quoteBudget}</div>
                    {customRequirements && (
                      <div className="text-xs text-red-800 pt-1 border-t border-red-200/60">• <span className="font-bold">Notes:</span> "{customRequirements}"</div>
                    )}
                  </div>

                  <button
                    onClick={onClose}
                    className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm px-8 py-3 rounded-full mt-4 cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ==================== VIEW 3: LEAD DISCOVERY FORM ==================== */}
          {activeView === 'lead_form' && (
            <div>
              {!leadSubmitted ? (
                <form onSubmit={handleSubmitLeadForm} className="space-y-4">
                  <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80 mb-4">
                    <p className="text-xs text-slate-600 font-medium">
                      💡 Tell us a bit about your brand or ideas. Our creative directors will analyze your brand and send you a custom strategy & package proposal within 2 hours.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">
                        Your Full Name <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                        <input
                          type="text"
                          value={leadName}
                          onChange={(e) => setLeadName(e.target.value)}
                          placeholder="e.g. Alex Morgan"
                          className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-slate-900 text-sm font-medium"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">
                        Work Email <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                        <input
                          type="email"
                          value={leadEmail}
                          onChange={(e) => setLeadEmail(e.target.value)}
                          placeholder="alex@company.com"
                          className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-slate-900 text-sm font-medium"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">
                        Phone / WhatsApp Number
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                        <input
                          type="tel"
                          value={leadPhone}
                          onChange={(e) => setLeadPhone(e.target.value)}
                          placeholder="+1 (555) 000-1234"
                          className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-slate-900 text-sm font-medium"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">
                        Website or Social Handle
                      </label>
                      <input
                        type="text"
                        value={leadCompany}
                        onChange={(e) => setLeadCompany(e.target.value)}
                        placeholder="e.g. company.com or @youtube"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-slate-900 text-sm font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">
                      What are your goals or what do you need help figuring out? <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      value={leadDetails}
                      onChange={(e) => setLeadDetails(e.target.value)}
                      rows={3}
                      placeholder="e.g. We want to publish 20 YouTube Shorts per month, refresh our brand graphics, and redesign our web landing page. We're unsure about the exact deliverables and team setup needed..."
                      className="w-full p-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-slate-900 text-sm font-medium"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Target Monthly Budget Range
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {['< $1k / mo', '$1k - $3k / mo', '$3k - $10k / mo', '$10k+ / mo'].map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setLeadBudget(b)}
                          className={`py-2 px-2.5 text-xs font-bold rounded-xl border transition-all text-center ${
                            leadBudget === b
                              ? 'border-slate-900 bg-slate-900 text-white shadow-xs'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setActiveView('selection')}
                      className="text-xs font-bold text-slate-500 hover:text-slate-900"
                    >
                      ← Back to Options
                    </button>

                    <button
                      type="submit"
                      className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm px-8 py-3 rounded-full flex items-center gap-2 shadow-lg transition-all hover:scale-[1.02]"
                    >
                      <Send className="w-4 h-4" />
                      <span>Submit Details for Free Consultation</span>
                    </button>
                  </div>
                </form>
              ) : (
                <div className="text-center py-8 space-y-4">
                  <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900">Discovery Request Received!</h3>
                  
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    Thank you, <span className="font-bold text-slate-900">{leadName || 'there'}</span>! Our senior creative director is reviewing your goals and will send a custom package recommendation to <span className="font-bold text-slate-900">{leadEmail}</span> within 2 hours.
                  </p>

                  <div className="p-4 bg-slate-100 rounded-2xl max-w-sm mx-auto text-left space-y-1">
                    <div className="text-xs font-bold text-slate-900">Submitted Summary:</div>
                    <div className="text-xs text-slate-700">• Email: {leadEmail}</div>
                    {leadPhone && <div className="text-xs text-slate-700">• Phone: {leadPhone}</div>}
                    <div className="text-xs text-slate-700">• Budget: {leadBudget}</div>
                  </div>

                  <button
                    onClick={onClose}
                    className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm px-8 py-3 rounded-full mt-4"
                  >
                    Close Window
                  </button>
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

