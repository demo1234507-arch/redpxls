import type { Metadata } from "next";
import { CareersPartnersPageClient } from "@/components/PageWrappers";

export const metadata: Metadata = {
  title: "Partner & Affiliate Program",
  description:
    "Earn recurring revenue by referring SaaS companies, creators, and DTC brands to Redpxls on-demand creative services.",
  alternates: {
    canonical: "https://redpxls.com/partners",
  },
};

export default function PartnersRoute() {
  return <CareersPartnersPageClient initialTab="partners" />;
}
