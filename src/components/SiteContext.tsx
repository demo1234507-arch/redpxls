"use client";

import React, { createContext, useContext } from "react";

export interface SiteContextValue {
  openQuote: (email?: string) => void;
  openLogin: () => void;
  showToast: (msg: string) => void;
  navigateTo: (item: string) => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export const SiteProvider = SiteContext.Provider;

export function useSiteContext(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error("useSiteContext must be used inside SiteShell");
  }
  return ctx;
}
