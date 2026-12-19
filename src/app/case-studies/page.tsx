import type { Metadata } from "next";
import { CaseStudiesPageClient } from "@/components/PageWrappers";

export const metadata: Metadata = {
  title: "Verified Client Case Studies & ROI",
  description:
    "Explore verified client results, ROAS lifts, organic subscriber growth, and conversion case studies delivered by Redpxls.",
  alternates: {
    canonical: "https://redpxls.com/case-studies",
  },
  openGraph: {
    title: "Verified Client Case Studies & ROI | Redpxls",
    description:
      "Explore verified client results, ROAS lifts, organic subscriber growth, and conversion case studies delivered by Redpxls.",
    url: "https://redpxls.com/case-studies",
  },
};

export default function CaseStudiesRoute() {
  return <CaseStudiesPageClient />;
}
