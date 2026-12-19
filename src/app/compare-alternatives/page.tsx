import type { Metadata } from "next";
import { CompareAlternativesPageClient } from "@/components/PageWrappers";

export const metadata: Metadata = {
  title: "Why Redpxls vs In-House Hiring & Freelancers",
  description:
    "Compare Redpxls on-demand creative teams against hiring in-house editors, freelancers, and traditional agencies. Save $80k+/year with 24-hour turnaround.",
  alternates: {
    canonical: "https://redpxls.com/compare-alternatives",
  },
  openGraph: {
    title: "Why Redpxls vs In-House Hiring & Freelancers | Redpxls",
    description:
      "Compare Redpxls on-demand creative teams against hiring in-house editors, freelancers, and traditional agencies.",
    url: "https://redpxls.com/compare-alternatives",
  },
};

export default function CompareAlternativesRoute() {
  return <CompareAlternativesPageClient />;
}
