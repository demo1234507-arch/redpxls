import type { Metadata } from "next";
import { ServicePageClient } from "@/components/PageWrappers";

export const metadata: Metadata = {
  title: "On-Demand Creative & Video Editing Services",
  description:
    "24-hour video editing, short-form viral reels, YouTube documentaries, DTC video ads, graphic design, and web development.",
  alternates: {
    canonical: "https://redpxls.com/services",
  },
};

export default function ServicesIndexRoute() {
  return <ServicePageClient serviceSlug="short-form-viral-reels" />;
}
