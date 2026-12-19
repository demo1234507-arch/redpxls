import type { Metadata } from "next";
import { TrustSecurityPageClient } from "@/components/PageWrappers";

export const metadata: Metadata = {
  title: "Trust, Security, GDPR & Compliance",
  description:
    "Enterprise-grade NDA protection, GDPR compliance, WCAG accessibility standards, and full IP ownership guarantees at Redpxls.",
  alternates: {
    canonical: "https://redpxls.com/trust-security",
  },
};

export default function TrustSecurityRoute() {
  return <TrustSecurityPageClient />;
}
