import type { Metadata } from "next";
import { HomeClient } from "@/components/HomeClient";

export const metadata: Metadata = {
  title:
    "Redpxls — Your Whole Creative Team, On Demand | 24h Video Editing & Design",
  description:
    "Scale your creative output with 24-hour video editing, graphic design, and web app development. Vetted top 1% global talent with flat-rate pricing.",
  keywords: [
    "Redpxls",
    "video editing service",
    "24 hour video editor",
    "b2b video editing",
    "graphic design agency",
    "web development agency",
    "creative subscription agency",
  ],
  alternates: {
    canonical: "https://redpxls.com/",
  },
  openGraph: {
    title:
      "Redpxls — Your Whole Creative Team, On Demand | 24h Video Editing & Design",
    description:
      "Scale your creative output with 24-hour video editing, graphic design, and web app development. Vetted top 1% global talent with flat-rate pricing.",
    url: "https://redpxls.com/",
    type: "website",
  },
};

export default function HomePage() {
  return <HomeClient />;
}
