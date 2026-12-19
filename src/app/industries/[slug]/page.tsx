import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IndustryPageClient } from "@/components/PageWrappers";
import { INDUSTRIES_SERVED } from "@/data/industriesData";

export function generateStaticParams() {
  return INDUSTRIES_SERVED.map((ind) => ({ slug: ind.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = INDUSTRIES_SERVED.find((i) => i.slug === slug);
  if (!industry) {
    return { title: "Industry Not Found" };
  }

  const canonical = `https://redpxls.com/industries/${industry.slug}`;
  return {
    title: `${industry.name} Creative & Video Editing Solutions`,
    description: `Tailored video editing, motion graphics, and web app development engineered specifically for ${industry.name}. High ROI creative fulfillment.`,
    keywords: [
      industry.name,
      "b2b video editing",
      "saas creative agency",
      "ecommerce video editor",
      "creator video editor",
    ],
    alternates: {
      canonical,
    },
    openGraph: {
      title: `${industry.name} Creative & Video Editing Solutions | Redpxls`,
      description: industry.heroSub,
      url: canonical,
    },
  };
}

export default async function IndustryDetailRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = INDUSTRIES_SERVED.find((i) => i.slug === slug);
  if (!industry) {
    notFound();
  }

  const canonical = `https://redpxls.com/industries/${industry.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `${canonical}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://redpxls.com/" },
          { "@type": "ListItem", position: 2, name: "Industries", item: "https://redpxls.com/industries" },
          { "@type": "ListItem", position: 3, name: industry.name, item: canonical },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <IndustryPageClient industryName={industry.name} />
    </>
  );
}
