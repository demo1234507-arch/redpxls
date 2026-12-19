"use client";

import React, { useState } from 'react';
import { X, ArrowRight, CheckCircle2 } from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      onClose();
      setSubmitted(false);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 w-full max-w-md p-6 relative overflow-hidden">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6 pt-2">
          <h3 className="text-2xl font-bold text-slate-900 font-heading">Welcome Back</h3>
          <p className="text-xs text-slate-500 mt-1">Log in to your Redpxls Client Portal</p>
        </div>

        {submitted ? (
          <div className="py-8 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto animate-bounce" />
            <div className="text-lg font-bold text-slate-900">Magic Link Sent!</div>
            <div className="text-xs text-slate-500">Check your inbox ({email}) to access your active projects.</div>
          </div>
        ) : (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5">Work Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-red-500 text-sm font-medium"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold text-sm py-3.5 rounded-full flex items-center justify-center gap-2 shadow-md transition-all"
            >
              <span>Continue with Email Magic Link</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="relative my-4 text-center">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200"></div></div>
              <span className="relative bg-white px-3 text-[11px] font-semibold text-slate-400 uppercase">Or continue with</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setSubmitted(true)}
                className="p-2.5 rounded-xl border border-slate-200 hover:border-slate-300 font-semibold text-xs text-slate-700 flex items-center justify-center gap-2"
              >
                <span>Google</span>
              </button>
              <button
                type="button"
                onClick={() => setSubmitted(true)}
                className="p-2.5 rounded-xl border border-slate-200 hover:border-slate-300 font-semibold text-xs text-slate-700 flex items-center justify-center gap-2"
              >
                <span>SSO / Enterprise</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
