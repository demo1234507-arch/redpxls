import type { Metadata } from "next";
import { ContactPage } from "@/views/ContactPage";

export const metadata: Metadata = {
  title: "Contact Redpxls | Get an Instant Custom Quote in 2 Minutes",
  description:
    "Get in touch with the Redpxls team. Book a 15-minute intro call or estimate your video editing and design project instantly.",
  keywords: [
    "contact redpxls",
    "book creative team call",
    "video editing quote",
    "design agency estimate",
  ],
  alternates: {
    canonical: "https://redpxls.com/contact",
  },
  openGraph: {
    title: "Contact Redpxls | Get an Instant Custom Quote in 2 Minutes",
    description:
      "Get in touch with the Redpxls team. Book a 15-minute intro call or estimate your video editing and design project instantly.",
    url: "https://redpxls.com/contact",
  },
};

export default function ContactRoute() {
  return <ContactPage />;
}
