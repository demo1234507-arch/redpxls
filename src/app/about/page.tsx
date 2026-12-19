import type { Metadata } from "next";
import { AboutPageClient } from "@/components/PageWrappers";

export const metadata: Metadata = {
  title: "About Redpxls | Our Story & Vetted Global Creative Network",
  description:
    "Learn how Redpxls empowers world-class brands with on-demand 24-hour video editing, motion graphics, graphic design, and web development.",
  keywords: [
    "about redpxls",
    "creative subscription agency team",
    "global video editors",
    "dedicated creative director",
  ],
  alternates: {
    canonical: "https://redpxls.com/about",
  },
  openGraph: {
    title: "About Redpxls | Our Story & Vetted Global Creative Network",
    description:
      "Learn how Redpxls empowers world-class brands with on-demand 24-hour video editing, motion graphics, graphic design, and web development.",
    url: "https://redpxls.com/about",
  },
};

export default function AboutRoute() {
  return <AboutPageClient />;
}
