import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicePageClient } from "@/components/PageWrappers";
import { NICHE_VIDEO_SERVICES } from "@/data/nicheServicesData";
import { SERVICES_DATA, FAQ_ITEMS } from "@/data/seoData";

const EXTRA_SLUGS = ["video-editing", "graphic-design", "web-development"];

export function generateStaticParams() {
  const nicheSlugs = NICHE_VIDEO_SERVICES.map((s) => ({ slug: s.slug }));
  const extra = EXTRA_SLUGS.filter(
    (slug) => !NICHE_VIDEO_SERVICES.some((s) => s.slug === slug)
  ).map((slug) => ({ slug }));
  return [...nicheSlugs, ...extra];
}

function resolveServiceMeta(slug: string) {
  const niche = NICHE_VIDEO_SERVICES.find((s) => s.slug === slug);
  if (niche) {
    return {
      title: niche.title,
      description: niche.fullDesc || niche.shortDesc,
      keywords: [niche.title, "Redpxls", "24 hour video editing", "on-demand creative"],
      canonical: `https://redpxls.com/services/${niche.slug}`,
      ogImage:
        "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=1200&auto=format&fit=crop&q=80",
      deliverables: niche.featuresList.map((d) => ({
        title: d.title,
        description: d.desc,
      })),
    };
  }

  const core = SERVICES_DATA[slug];
  if (core) {
    return {
      title: core.metaTitle,
      description: core.metaDescription,
      keywords: core.keywords,
      canonical: `https://redpxls.com/services/${core.slug}`,
      ogImage: core.badge.includes("Video")
        ? "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=1200&auto=format&fit=crop&q=80"
        : "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=1200&auto=format&fit=crop&q=80",
      deliverables: core.whatsIncluded.map((w) => ({
        title: w.title,
        description: w.description,
      })),
    };
  }

  return null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const info = resolveServiceMeta(slug);
  if (!info) {
    return { title: "Service Not Found" };
  }

  return {
    title: info.title,
    description: info.description,
    keywords: info.keywords,
    alternates: {
      canonical: info.canonical,
    },
    openGraph: {
      title: `${info.title} | Redpxls`,
      description: info.description,
      url: info.canonical,
      images: [{ url: info.ogImage, width: 1200, height: 630 }],
    },
  };
}

export default async function ServiceDetailRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const info = resolveServiceMeta(slug);
  if (!info) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${info.canonical}#service`,
        name: info.title,
        serviceType: info.title,
        provider: { "@id": "https://redpxls.com/#organization" },
        description: info.description,
        url: info.canonical,
        areaServed: "Global",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${info.title} Deliverables`,
          itemListElement: info.deliverables.map((item, idx) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: item.title,
              description: item.description,
            },
            position: idx + 1,
          })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${info.canonical}#faq`,
        mainEntity: FAQ_ITEMS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${info.canonical}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://redpxls.com/" },
          { "@type": "ListItem", position: 2, name: "Services", item: "https://redpxls.com/services" },
          { "@type": "ListItem", position: 3, name: info.title, item: info.canonical },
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
      <ServicePageClient serviceSlug={slug} />
    </>
  );
}
