import type { Metadata } from "next";
import { ResourcesPageClient } from "@/components/PageWrappers";

export const metadata: Metadata = {
  title: "Free Playbooks, Calculators & Growth Resources",
  description:
    "Calculate your video editing ROI, estimate custom project costs, and access the 2026 Generative Engine Optimization (GEO) Playbook.",
  keywords: [
    "GEO playbook",
    "video marketing ROI calculator",
    "viral video hook templates",
    "saas video editing case study",
    "redpxls resources",
  ],
  alternates: {
    canonical: "https://redpxls.com/resources",
  },
  openGraph: {
    title: "Free Playbooks, Calculators & Growth Resources | Redpxls",
    description:
      "Calculate your video editing ROI, estimate custom project costs, and access the 2026 Generative Engine Optimization (GEO) Playbook.",
    url: "https://redpxls.com/resources",
  },
};

export default function ResourcesRoute() {
  return <ResourcesPageClient />;
}
