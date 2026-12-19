import type { Metadata } from "next";
import { TermsPageClient } from "@/components/PageWrappers";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service and client agreement details for Redpxls creative services.",
  alternates: {
    canonical: "https://redpxls.com/terms",
  },
};

export default function TermsRoute() {
  return <TermsPageClient />;
}
