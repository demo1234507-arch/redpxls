import type { Metadata } from "next";
import { CareersPartnersPageClient } from "@/components/PageWrappers";

export const metadata: Metadata = {
  title: "Careers & Open Roles | Join the Top 1% Creative Network",
  description:
    "Apply to join Redpxls as a vetted video editor, motion graphics designer, creative director, or full-stack web developer.",
  alternates: {
    canonical: "https://redpxls.com/careers",
  },
};

export default function CareersRoute() {
  return <CareersPartnersPageClient initialTab="careers" />;
}
