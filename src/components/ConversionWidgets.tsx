"use client";

import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  X, 
  Send, 
  Check, 
  PhoneCall, 
  ShieldCheck, 
  MessageSquare, 
  Video, 
  ArrowRight,
  FileCheck,
  Star
} from 'lucide-react';
import { trackEvent } from '../utils/analytics';

interface ConversionWidgetsProps {
  onStartProject: () => void;
}

export const ConversionWidgets: React.FC<ConversionWidgetsProps> = ({ onStartProject }) => {
  const [showExitModal, setShowExitModal] = useState<boolean>(false);
  const [exitDismissed, setExitDismissed] = useState<boolean>(false);
  const [showAuditModal, setShowAuditModal] = useState<boolean>(false);
  
  // Free Audit Multi-Step Form State
  const [auditStep, setAuditStep] = useState<number>(1);
  const [auditChannel, setAuditChannel] = useState<string>('YouTube');
  const [auditUrl, setAuditUrl] = useState<string>('');
  const [auditEmail, setAuditEmail] = useState<string>('');
  const [auditSubmitted, setAuditSubmitted] = useState<boolean>(false);

  // Trigger Exit Intent on mouse leaving top window threshold
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 10 && !exitDismissed && !showExitModal) {
        setShowExitModal(true);
        trackEvent('exit_intent_modal_triggered');
      }
    };
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [exitDismissed, showExitModal]);

  const handleAuditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuditSubmitted(true);
    trackEvent('free_video_audit_requested', { channel: auditChannel, email: auditEmail });
  };

  return (
    <>
      {/* FLOATING QUICK CONTACT / AUDIT ACTION BUTTON (BOTTOM RIGHT) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2 pointer-events-auto">
        <button
          onClick={() => {
            setShowAuditModal(true);
            trackEvent('floating_audit_clicked');
          }}
          className="bg-slate-950 hover:bg-slate-900 text-white border border-slate-800 p-3.5 rounded-full shadow-2xl flex items-center gap-2.5 transition-all hover:scale-105 cursor-pointer group"
          title="Get Free 2-Min Video Strategy Audit"
        >
          <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-black font-heading hidden sm:inline">Get Free Video Audit</span>
          <Sparkles className="w-4 h-4 text-amber-400 group-hover:rotate-12 transition-transform" />
        </button>
      </div>

      {/* FREE AUDIT MULTI-STEP MODAL */}
      {showAuditModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 border border-slate-200 shadow-2xl relative space-y-6">
            <button
              onClick={() => setShowAuditModal(false)}
              className="absolute top-4 right-4 bg-slate-100 hover:bg-slate-200 text-slate-700 w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs cursor-pointer"
            >
              ✕
            </button>

            {!auditSubmitted ? (
              <form onSubmit={handleAuditSubmit} className="space-y-5">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-red-600 bg-red-50 px-3 py-1 rounded-full border border-red-100">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Free 24-Hour Video & Channel Audit</span>
                  </div>
                  <h3 className="text-xl font-black font-heading text-slate-950">Claim Your Free Video Audit ($300 Value)</h3>
                  <p className="text-xs text-slate-600">Our Senior Creative Director will review your channel/ads and send a 2-minute video breakdown of hook improvements.</p>
                </div>

                {auditStep === 1 ? (
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-extrabold text-slate-700">Select Platform / Channel Type:</label>
                      <div className="grid grid-cols-3 gap-2">
                        {['YouTube', 'Instagram Reels', 'TikTok / Meta Ads'].map((ch) => (
                          <button
                            key={ch}
                            type="button"
                            onClick={() => setAuditChannel(ch)}
                            className={`p-2.5 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                              auditChannel === ch
                                ? 'bg-red-600 text-white border-red-600 shadow-sm'
                                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            {ch}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-extrabold text-slate-700">Channel or Ad Link URL:</label>
                      <input
                        type="url"
                        required
                        placeholder="https://youtube.com/@yourchannel or instagram.com/..."
                        value={auditUrl}
                        onChange={(e) => setAuditUrl(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-medium focus:outline-hidden focus:border-red-600"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => setAuditStep(2)}
                      disabled={!auditUrl}
                      className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white text-xs font-extrabold py-3.5 rounded-xl cursor-pointer transition-all"
                    >
                      Next: Where Should We Send Your Video Audit? →
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-extrabold text-slate-700">Your Business Email Address:</label>
                      <input
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={auditEmail}
                        onChange={(e) => setAuditEmail(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-medium focus:outline-hidden focus:border-red-600"
                      />
                    </div>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setAuditStep(1)}
                        className="w-1/3 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold py-3.5 rounded-xl cursor-pointer"
                      >
                        ← Back
                      </button>
                      <button
                        type="submit"
                        className="w-2/3 bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold py-3.5 rounded-xl cursor-pointer shadow-md"
                      >
                        Send Me My Free Video Audit
                      </button>
                    </div>
                  </div>
                )}
              </form>
            ) : (
              <div className="text-center py-6 space-y-4">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-xl font-bold">
                  ✓
                </div>
                <h3 className="text-xl font-black font-heading text-slate-950">Audit Request Received!</h3>
                <p className="text-xs text-slate-600">Our Creative Director is analyzing your channel ({auditChannel}). Check <strong>{auditEmail}</strong> within 24 hours for your breakdown video.</p>
                <button
                  onClick={() => {
                    setShowAuditModal(false);
                    setAuditSubmitted(false);
                  }}
                  className="bg-slate-950 text-white text-xs font-bold px-6 py-2.5 rounded-full cursor-pointer"
                >
                  Close Window
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* EXIT INTENT POPUP */}
      {showExitModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-950 text-white rounded-3xl max-w-md w-full p-8 border border-slate-800 shadow-2xl relative space-y-5 text-center">
            <button
              onClick={() => {
                setShowExitModal(false);
                setExitDismissed(true);
              }}
              className="absolute top-4 right-4 bg-slate-900 text-slate-400 hover:text-white w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold cursor-pointer"
            >
              ✕
            </button>

            <div className="w-12 h-12 rounded-2xl bg-red-600/20 text-red-500 border border-red-500/30 flex items-center justify-center mx-auto text-xl">
              ⚡
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-black font-heading text-white">Before You Leave!</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Get 20% off your first month or request a custom 24-hour test edit with zero commitment.
              </p>
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={() => {
                  setShowExitModal(false);
                  setExitDismissed(true);
                  onStartProject();
                }}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs py-3.5 rounded-2xl shadow-lg shadow-red-600/40 cursor-pointer"
              >
                Claim 20% Discount / Request Test Edit
              </button>

              <button
                onClick={() => {
                  setShowExitModal(false);
                  setExitDismissed(true);
                }}
                className="text-[11px] text-slate-500 hover:text-slate-300 transition-colors pt-1 cursor-pointer"
              >
                No thanks, I'll pay full price later
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
