"use client";

import React from "react";
import { Hero } from "./Hero";
import { LogoTicker } from "./LogoTicker";
import { IntroVideoSection } from "./IntroVideoSection";
import { WorkGallery } from "./WorkGallery";
import { FaqSection } from "./FaqSection";
import { useSiteContext } from "./SiteContext";

export function HomeClient() {
  const { openQuote } = useSiteContext();

  return (
    <>
      <Hero onStartNow={(email) => openQuote(email)} />
      <LogoTicker />
      <IntroVideoSection onStartProject={() => openQuote()} />
      <div id="work-gallery">
        <WorkGallery onStartProject={() => openQuote()} />
      </div>
      <FaqSection onStartProject={() => openQuote()} />
    </>
  );
}
