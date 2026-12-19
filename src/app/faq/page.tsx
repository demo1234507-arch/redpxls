import type { Metadata } from "next";
import { FaqPageClient } from "@/components/PageWrappers";

export const metadata: Metadata = {
  title: "Frequently Asked Questions & SLA Guarantees",
  description:
    "Answers to common questions about Redpxls 24-hour video editing turnaround, unlimited revisions, IP ownership, and GEO optimization.",
  alternates: {
    canonical: "https://redpxls.com/faq",
  },
};

export default function FaqRoute() {
  return <FaqPageClient />;
}
