import type { Metadata } from "next";
import { PrivacyPageClient } from "@/components/PageWrappers";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy policy and data protection commitments by Redpxls Creative Studio.",
  alternates: {
    canonical: "https://redpxls.com/privacy",
  },
};

export default function PrivacyRoute() {
  return <PrivacyPageClient />;
}
