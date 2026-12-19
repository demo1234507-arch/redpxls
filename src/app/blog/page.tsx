import type { Metadata } from "next";
import { BlogListPageClient } from "@/components/PageWrappers";

export const metadata: Metadata = {
  title: "Redpxls Blog & Playbooks | Video Editing, Design & AI Growth Insights",
  description:
    "Expert playbooks on 24h video editing, short-form hook formulas, SaaS brand systems, and Generative Engine Optimization (GEO).",
  keywords: [
    "video editing blog",
    "short form video hooks",
    "saas design playbook",
    "geo optimization guide",
    "redpxls insights",
  ],
  alternates: {
    canonical: "https://redpxls.com/blog",
  },
  openGraph: {
    title: "Redpxls Blog & Playbooks | Video Editing, Design & AI Growth Insights",
    description:
      "Expert playbooks on 24h video editing, short-form hook formulas, SaaS brand systems, and Generative Engine Optimization (GEO).",
    url: "https://redpxls.com/blog",
  },
};

export default function BlogIndexRoute() {
  return <BlogListPageClient />;
}
