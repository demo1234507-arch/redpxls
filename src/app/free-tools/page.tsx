import type { Metadata } from "next";
import { FreeToolsPageClient } from "@/components/PageWrappers";

export const metadata: Metadata = {
  title: "Free Video ROI & Creative Cost Calculators",
  description:
    "Interactive video editing ROI calculator, in-house vs agency savings estimator, and creative production timeline planner.",
  alternates: {
    canonical: "https://redpxls.com/free-tools",
  },
  openGraph: {
    title: "Free Video ROI & Creative Cost Calculators | Redpxls",
    description:
      "Interactive video editing ROI calculator and creative production cost estimator.",
    url: "https://redpxls.com/free-tools",
  },
};

export default function FreeToolsRoute() {
  return <FreeToolsPageClient />;
}
