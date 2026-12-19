import type { Metadata } from "next";
import { GlobalRegionsPageClient } from "@/components/PageWrappers";

export const metadata: Metadata = {
  title: "US, UK, Canada & EU Coverage | Global Creative Hub",
  description:
    "24-hour creative production across EST, PST, GMT, and CET timezones. Dedicated creative directors and vetted top 1% editors serving North America and Europe.",
  alternates: {
    canonical: "https://redpxls.com/global-regions",
  },
  openGraph: {
    title: "US, UK, Canada & EU Coverage | Global Creative Hub | Redpxls",
    description:
      "24-hour creative production across EST, PST, GMT, and CET timezones.",
    url: "https://redpxls.com/global-regions",
  },
};

export default function GlobalRegionsRoute() {
  return <GlobalRegionsPageClient />;
}
