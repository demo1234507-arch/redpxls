import type { Metadata } from "next";
import { IndustryPageClient } from "@/components/PageWrappers";

export const metadata: Metadata = {
  title: "Industries We Serve | SaaS, E-Commerce, Creators & Agencies",
  description:
    "Tailored 24-hour video editing, motion graphics, and web app development engineered for SaaS, DTC e-commerce, creators, FinTech, and agencies.",
  alternates: {
    canonical: "https://redpxls.com/industries",
  },
};

export default function IndustriesIndexRoute() {
  return <IndustryPageClient industryName="SaaS & Tech Startups" />;
}
