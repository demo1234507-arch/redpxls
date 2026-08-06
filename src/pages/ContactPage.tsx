import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  Clock, 
  CheckCircle2, 
  Sparkles, 
  MessageSquare, 
  Calendar, 
  ShieldCheck, 
  Globe2, 
  Copy, 
  Check,
  ArrowRight,
  HelpCircle
} from 'lucide-react';
import submitLead from '../lib/submitLead';

interface ContactPageProps {
  onStartProject: () => void;
  onNavSelect: (page: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onStartProject, onNavSelect }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  
  // Form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>(['Video Editing']);
  const [budget, setBudget] = useState('$1k - $3k');
  const [message, setMessage] = useState('');

  const servicesOptions = [
    'Video Editing',
    'Motion Graphics',
    'Graphic Design',
    'Web & App UI',
    'Brand Identity',
    'Growth Strategy'
  ];

  const toggleService = (svc: string) => {
    if (selectedServices.includes(svc)) {
      if (selectedServices.length > 1) {
        setSelectedServices(selectedServices.filter(s => s !== svc));
      }
    } else {
      setSelectedServices([...selectedServices, svc]);
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('hello@redpxls.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await submitLead({

leadType:"contact",

source:"Website",

fullName,

email,

phone:"",

company,

services:selectedServices.join(", "),

budget,

contactPreference:"",

requirements:message,

turnaround:"",

pageUrl:window.location.href,

userAgent:navigator.userAgent,

ipAddress:""

});
    setFormSubmitted(true);
  };

  return (
    <div className="min-h-screen py-10 sm:py-16 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* HEADER HERO */}
      <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-100 text-red-700 text-xs font-extrabold uppercase tracking-wider mb-4 border border-red-200/60 shadow-xs">
          <Sparkles className="w-3.5 h-3.5 fill-red-600" />
          <span>Get In Touch</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight leading-[1.15]">
          Let’s build something <span className="text-red-600">extraordinary</span> together.
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed font-medium">
          Have a project in mind, need custom monthly retainer terms, or want to speak with our lead producer? We reply within <span className="font-bold text-slate-900">2 business hours</span>.
        </p>
      </div>

      {/* MAIN TWO-COLUMN SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-16">
        
        {/* LEFT COLUMN: CONTACT CARDS & QUICK INFO */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Quick Direct Email Card */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-red-50 text-red-600 rounded-2xl">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Direct Email</div>
                  <div className="text-base font-bold text-slate-900">hello@redpxls.com</div>
                </div>
              </div>
              <button
                onClick={handleCopyEmail}
                className="p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 transition-colors flex items-center gap-1.5 text-xs font-bold"
                title="Copy email to clipboard"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span className="text-emerald-600">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Prefer direct email or sharing Google Drive/Dropbox raw footage links? Drop us a line anytime.
            </p>
          </div>

          {/* Book 15-Min Discovery Call Card */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white p-6 rounded-3xl shadow-xl space-y-4 relative overflow-hidden">
            <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-red-600/20 rounded-full blur-2xl"></div>
            
            <div className="flex items-center gap-3">
              <div className="p-3 bg-red-600 text-white rounded-2xl">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <span className="px-2 py-0.5 rounded-full bg-red-500/30 text-red-200 text-[10px] font-extrabold uppercase tracking-wider">
                  Instant Booking
                </span>
                <h3 className="text-lg font-bold">15-Min Discovery Call</h3>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed font-normal">
              Speak directly with our Creative Director to scope deliverables, review workflow integrations, or set up a dedicated Slack channel.
            </p>

            <button
              onClick={onStartProject}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold text-sm py-3 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Schedule Call / Custom Scope</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Guarantees & Response SLA */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-3">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Redpxls Service Commitments</h4>
            
            <div className="space-y-2.5">
              <div className="flex items-start gap-2.5 text-xs text-slate-700 font-medium">
                <Clock className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                <span><strong className="text-slate-900">12-Hour First Response:</strong> Messages during business hours receive priority triage within 120 mins.</span>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-slate-700 font-medium">
                <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span><strong className="text-slate-900">Strict Confidentiality:</strong> NDAs available upon request before raw asset transfer.</span>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-slate-700 font-medium">
                <CheckCircle2 className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                <span><strong className="text-slate-900">Dedicated Project Channel:</strong> Onboarding connects you directly to assigned editors and designers.</span>
              </div>
            </div>
          </div>

          {/* Studio Locations */}
          <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200/60 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900 uppercase tracking-wider">
              <Globe2 className="w-4 h-4 text-red-600" />
              <span>Global Remote Studios</span>
            </div>
            
          </div>

        </div>

        {/* RIGHT COLUMN: INTERACTIVE FORM */}
        <div className="lg:col-span-7">
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
            {!formSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h2 className="text-xl font-black text-slate-950">Send Us a Message</h2>
                  <p className="text-xs text-slate-500 mt-1">Fill in details about your project or inquiry below.</p>
                </div>

                {/* Name & Email Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Alex Rivera"
                      className="w-full px-4 py-3 rounded-2xl border border-slate-200 outline-none focus:ring-2 focus:ring-red-500 text-sm font-medium bg-slate-50/50 focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Work Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full px-4 py-3 rounded-2xl border border-slate-200 outline-none focus:ring-2 focus:ring-red-500 text-sm font-medium bg-slate-50/50 focus:bg-white transition-all"
                    />
                  </div>
                </div>

                {/* Company / Channel Name */}
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Company, Brand or Channel Name
                  </label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g. Acme Media / @AlexTech"
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 outline-none focus:ring-2 focus:ring-red-500 text-sm font-medium bg-slate-50/50 focus:bg-white transition-all"
                  />
                </div>

                {/* Services Needed */}
                <div>
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">
                    Services Needed
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {servicesOptions.map((svc) => {
                      const isSelected = selectedServices.includes(svc);
                      return (
                        <button
                          key={svc}
                          type="button"
                          onClick={() => toggleService(svc)}
                          className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                            isSelected
                              ? 'bg-red-600 text-white border-red-600 shadow-xs'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          {isSelected ? '✓ ' : '+ '}{svc}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Budget Range */}
                <div>
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">
                    Estimated Monthly or Project Budget
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {['< $1k', '$1k - $3k', '$3k - $5k', '$5k+'].map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setBudget(b)}
                        className={`py-2.5 px-2 text-xs font-bold rounded-xl border text-center transition-all cursor-pointer ${
                          budget === b
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Message Textarea */}
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    How can we help you? <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your project goals, deadlines, current bottlenecks, or reference channels..."
                    className="w-full p-4 rounded-2xl border border-slate-200 outline-none focus:ring-2 focus:ring-red-500 text-sm font-medium bg-slate-50/50 focus:bg-white transition-all"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-bold text-base py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                >
                  <Send className="w-5 h-5" />
                  <span>Send Message & Get Proposal</span>
                </button>

                <p className="text-[11px] text-center text-slate-400 font-medium">
                  🔒 We respect your privacy. No spam. You'll hear back directly from a team member.
                </p>
              </form>
            ) : (
              <div className="py-12 text-center space-y-5">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <h3 className="text-2xl font-black text-slate-950">Message Sent Successfully!</h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  Thank you <span className="font-bold text-slate-900">{fullName}</span>! We’ve received your inquiry and our team is already reviewing your details. Expect a reply at <span className="font-bold text-slate-900">{email}</span> within 2 hours.
                </p>

                <div className="p-4 bg-slate-50 rounded-2xl text-left max-w-md mx-auto border border-slate-200/80 space-y-1 text-xs">
                  <div className="font-bold text-slate-900 uppercase tracking-wider mb-1">Inquiry Summary:</div>
                  <div>• <span className="font-semibold text-slate-700">Services:</span> {selectedServices.join(', ')}</div>
                  <div>• <span className="font-semibold text-slate-700">Budget Range:</span> {budget}</div>
                  {company && <div>• <span className="font-semibold text-slate-700">Company/Brand:</span> {company}</div>}
                </div>

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    onClick={() => {
                      setFormSubmitted(false);
                      setMessage('');
                    }}
                    className="px-6 py-2.5 rounded-full border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors"
                  >
                    Send Another Message
                  </button>

                  <button
                    onClick={() => onNavSelect('home')}
                    className="px-6 py-2.5 rounded-full bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-colors"
                  >
                    Return to Homepage
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* QUICK FAQ SECTION FOR CONTACT PAGE */}
      <div className="mt-12 bg-white rounded-3xl p-8 border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-2 text-xs font-bold text-red-600 uppercase tracking-wider mb-2">
          <HelpCircle className="w-4 h-4" />
          <span>Frequently Asked Questions</span>
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-6">Common inquiries before getting started</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs leading-relaxed">
          <div className="space-y-1.5">
            <h4 className="font-bold text-slate-900 text-sm">How fast do projects start?</h4>
            <p className="text-slate-600">Once requirements are agreed upon, your dedicated editor or designer is assigned within 2 hours and starts immediately.</p>
          </div>

          <div className="space-y-1.5">
            <h4 className="font-bold text-slate-900 text-sm">Can we sign an NDA first?</h4>
            <p className="text-slate-600">Absolutely. You can attach or request an NDA before uploading any proprietary raw assets, unreleased footage, or brand files.</p>
          </div>

          <div className="space-y-1.5">
            <h4 className="font-bold text-slate-900 text-sm">Do you offer trial edits or samples?</h4>
            <p className="text-slate-600">Yes! We offer single deliverable test projects with 100% money-back satisfaction guarantees before committing to monthly retainers.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
