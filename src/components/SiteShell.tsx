"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnnouncementBar } from "./AnnouncementBar";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { QuoteModal } from "./QuoteModal";
import { LoginModal } from "./LoginModal";
import { RedCursorTrail } from "./RedCursorTrail";
import { AnimatedWaveLines } from "./AnimatedWaveLines";
import { SiteProvider } from "./SiteContext";
import { getRouteForNavItem } from "@/lib/routes";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined" && !window.location.hash) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [pathname]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  }, []);

  const openQuote = useCallback((email?: string) => {
    if (email !== undefined) {
      setUserEmail(email);
    }
    setIsQuoteOpen(true);
  }, []);

  const openLogin = useCallback(() => {
    setIsLoginOpen(true);
  }, []);

  const navigateTo = useCallback(
    (item: string) => {
      if (item === "Login") {
        setIsLoginOpen(true);
        return;
      }

      if (item === "Pricing Calculator" || item === "Start Your Project") {
        setIsQuoteOpen(true);
        return;
      }

      const target = getRouteForNavItem(item);

      if (target === "/#work-gallery") {
        if (pathname === "/") {
          const el = document.getElementById("work-gallery");
          if (el) {
            el.scrollIntoView({ behavior: "smooth" });
            return;
          }
        }
        router.push("/#work-gallery");
        return;
      }

      router.push(target);
    },
    [pathname, router]
  );

  return (
    <SiteProvider value={{ openQuote, openLogin, showToast, navigateTo }}>
      <div className="min-h-screen bg-[#fef8f8] text-slate-900 flex flex-col font-['Overpass',sans-serif] selection:bg-red-600 selection:text-white relative overflow-x-hidden">
        {/* Red Cursor Trail Effect */}
        <RedCursorTrail />

        {/* Full-Bleed Top Background on Home */}
        {pathname === "/" && (
          <div className="absolute top-0 left-0 right-0 w-full h-[950px] pointer-events-none overflow-hidden z-0">
            <AnimatedWaveLines />
          </div>
        )}

        {/* Toast Notification */}
        {toastMessage && (
          <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white text-xs font-bold px-4 py-3 rounded-2xl shadow-2xl border border-slate-800 animate-in fade-in slide-in-from-bottom-2 duration-200">
            ✨ {toastMessage}
          </div>
        )}

        {/* Announcement Bar */}
        <div className="relative z-20">
          <AnnouncementBar onStartClick={() => openQuote()} />
        </div>

        {/* Navbar */}
        <div className="relative z-30">
          <Navbar
            onStartProject={() => openQuote()}
            onLoginClick={openLogin}
            onNavSelect={navigateTo}
          />
        </div>

        {/* Main Route Content */}
        <main className="flex-1 relative z-10">{children}</main>

        {/* Footer */}
        <Footer onStartProject={() => openQuote()} onNavSelect={navigateTo} />

        {/* Quote Modal */}
        <QuoteModal
          isOpen={isQuoteOpen}
          initialEmail={userEmail}
          onClose={() => setIsQuoteOpen(false)}
        />

        {/* Login Modal */}
        <LoginModal
          isOpen={isLoginOpen}
          onClose={() => setIsLoginOpen(false)}
        />
      </div>
    </SiteProvider>
  );
}
