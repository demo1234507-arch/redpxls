"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Menu, X } from 'lucide-react';
import { NavDropdowns } from './NavDropdowns';

interface NavbarProps {
  onStartProject: () => void;
  onLoginClick: () => void;
  onNavSelect: (section: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onStartProject,
  onLoginClick,
  onNavSelect
}) => {
  const [activeMenu, setActiveMenu] = useState<
    'about' | 'services' | 'work' | 'industries' | 'resources' | null
  >(null);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleDropdownSelect = (item: string) => {
    setActiveMenu(null);
    onNavSelect(item);
  };

  const handleContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setActiveMenu(null);
    setMobileMenuOpen(false);
    onNavSelect('Contact');
  };

  return (
    <div className="w-full pt-4 sm:pt-6 px-4 sm:px-6 relative z-40">
      <div className="max-w-[1240px] mx-auto bg-white/95 backdrop-blur-md rounded-full border border-slate-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] px-5 sm:px-7 py-3 flex items-center justify-between">

        {/* BRAND */}
        <Link
          href="/"
          onClick={() => setActiveMenu(null)}
          className="flex items-center group cursor-pointer select-none"
        >
          <span className="font-heading font-black text-xl sm:text-2xl tracking-tight text-slate-950 font-extrabold hover:text-red-600 transition-colors">
            Red<span className="text-red-600">pxls</span>
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">

          {/* ABOUT */}
          <div
            className="relative"
            onMouseEnter={() => setActiveMenu('about')}
            onMouseLeave={() => setActiveMenu(null)}
          >
            <button
              onClick={() => handleDropdownSelect('About Us')}
              className="px-3.5 py-2 text-sm font-semibold text-slate-700 hover:text-slate-950 flex items-center gap-1 transition-colors rounded-full hover:bg-slate-50"
            >
              About
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {activeMenu === 'about' && (
              <div className="absolute top-full left-0 pt-2 animate-in fade-in slide-in-from-top-1 duration-150">
                <NavDropdowns type="about" onSelect={handleDropdownSelect} />
              </div>
            )}
          </div>

          {/* SERVICES */}
          <div
            className="relative"
            onMouseEnter={() => setActiveMenu('services')}
            onMouseLeave={() => setActiveMenu(null)}
          >
            <button
              className="px-3.5 py-2 text-sm font-semibold text-slate-700 hover:text-slate-950 flex items-center gap-1 transition-colors rounded-full hover:bg-slate-50"
            >
              Services
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {activeMenu === 'services' && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 animate-in fade-in slide-in-from-top-1 duration-150">
                <NavDropdowns type="services" onSelect={handleDropdownSelect} />
              </div>
            )}
          </div>

          {/* INDUSTRIES */}
          <div
            className="relative"
            onMouseEnter={() => setActiveMenu('industries')}
            onMouseLeave={() => setActiveMenu(null)}
          >
            <button
              className="px-3.5 py-2 text-sm font-semibold text-slate-700 hover:text-slate-950 flex items-center gap-1 transition-colors rounded-full hover:bg-slate-50"
            >
              Industries
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {activeMenu === 'industries' && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 animate-in fade-in slide-in-from-top-1 duration-150">
                <NavDropdowns type="industries" onSelect={handleDropdownSelect} />
              </div>
            )}
          </div>

          {/* RESOURCES */}
          <div
            className="relative"
            onMouseEnter={() => setActiveMenu('resources')}
            onMouseLeave={() => setActiveMenu(null)}
          >
            <button
              className="px-3.5 py-2 text-sm font-semibold text-slate-700 hover:text-slate-950 flex items-center gap-1 transition-colors rounded-full hover:bg-slate-50"
            >
              Resources
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {activeMenu === 'resources' && (
              <div className="absolute top-full right-0 pt-2 animate-in fade-in slide-in-from-top-1 duration-150">
                <NavDropdowns type="resources" onSelect={handleDropdownSelect} />
              </div>
            )}
          </div>

          {/* CONTACT */}
          <Link
            href="/contact"
            onClick={() => {
              setActiveMenu(null);
              setMobileMenuOpen(false);
            }}
            className="px-3.5 py-2 text-sm font-semibold text-slate-700 hover:text-slate-950 transition-colors rounded-full hover:bg-slate-50"
          >
            Contact
          </Link>
        </nav>

        {/* DESKTOP CTA */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={onStartProject}
            className="bg-red-600 hover:bg-red-700 text-white font-bold text-sm px-5 py-2.5 rounded-full shadow-[0_4px_14px_rgba(225,29,72,0.35)] hover:shadow-[0_6px_20px_rgba(225,29,72,0.45)] transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            Start Your Project
          </button>
        </div>

        {/* MOBILE CONTROLS */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={onStartProject}
            className="bg-red-600 text-white font-bold text-xs px-3.5 py-2 rounded-full shadow-sm"
          >
            Start
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-full text-slate-700 hover:bg-slate-100"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen
              ? <X className="w-5 h-5" />
              : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* MOBILE NAVIGATION */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-3 bg-white rounded-3xl p-5 shadow-2xl border border-slate-100 flex flex-col gap-3 animate-in fade-in duration-200">
          <div className="flex flex-col gap-1 font-semibold text-slate-800">

            <button
              onClick={() => {
                onNavSelect('Services');
                setMobileMenuOpen(false);
              }}
              className="p-3 text-left hover:bg-slate-50 rounded-xl"
            >
              Services
            </button>

            <button
              onClick={() => {
                onNavSelect('Work');
                setMobileMenuOpen(false);
              }}
              className="p-3 text-left hover:bg-slate-50 rounded-xl"
            >
              Work & Portfolio
            </button>

            <button
              onClick={() => {
                onNavSelect('About Us');
                setMobileMenuOpen(false);
              }}
              className="p-3 text-left hover:bg-slate-50 rounded-xl"
            >
              About Us
            </button>

            <button
              onClick={() => {
                onNavSelect('Blog');
                setMobileMenuOpen(false);
              }}
              className="p-3 text-left hover:bg-slate-50 rounded-xl text-red-600 font-bold"
            >
              Blog & Playbooks
            </button>

            <button
              onClick={() => {
                onNavSelect('Industries');
                setMobileMenuOpen(false);
              }}
              className="p-3 text-left hover:bg-slate-50 rounded-xl"
            >
              Industries
            </button>

            <button
              onClick={() => {
                onNavSelect('Resources');
                setMobileMenuOpen(false);
              }}
              className="p-3 text-left hover:bg-slate-50 rounded-xl"
            >
              Pricing & FAQ
            </button>

            <Link
              href="/contact"
              onClick={() => {
                setActiveMenu(null);
                setMobileMenuOpen(false);
              }}
              className="p-3 text-left hover:bg-slate-50 rounded-xl"
            >
              Contact
            </Link>
          </div>

          <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
            <button
              onClick={() => {
                onStartProject();
                setMobileMenuOpen(false);
              }}
              className="w-full bg-red-600 text-white font-bold py-3 rounded-full text-center"
            >
              Start Your Project
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
