import type { Metadata } from "next";
import { AgencyWhiteLabelPageClient } from "@/components/PageWrappers";

export const metadata: Metadata = {
  title: "White-Label Agency Partner Program",
  description:
    "Scale your agency margins with Redpxls white-label video editing, graphic design, and web development. 65%+ net margins, NDA protection, and 24-hour SLAs.",
  alternates: {
    canonical: "https://redpxls.com/white-label",
  },
  openGraph: {
    title: "White-Label Agency Partner Program | Redpxls",
    description:
      "Scale your agency margins with Redpxls white-label video editing, graphic design, and web development.",
    url: "https://redpxls.com/white-label",
  },
};

export default function WhiteLabelRoute() {
  return <AgencyWhiteLabelPageClient />;
}
