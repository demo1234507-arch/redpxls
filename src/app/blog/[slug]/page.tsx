import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogDetailPageClient } from "@/components/PageWrappers";
import { blogPosts } from "@/data/blogData";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) {
    return { title: "Article Not Found" };
  }

  const canonical = `https://redpxls.com/blog/${post.slug}`;
  return {
    title: `${post.title} | Redpxls Insights`,
    description: post.excerpt,
    keywords: [...post.tags, "video editing tips", "creative growth", "Redpxls blog"],
    alternates: {
      canonical,
    },
    openGraph: {
      title: `${post.title} | Redpxls Insights`,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      url: canonical,
      images: [{ url: post.coverImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage],
    },
  };
}

export default async function BlogDetailRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) {
    notFound();
  }

  const canonical = `https://redpxls.com/blog/${post.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${canonical}#article`,
        headline: post.title,
        description: post.excerpt,
        datePublished: post.date,
        dateModified: post.date,
        image: post.coverImage,
        url: canonical,
        author: {
          "@type": "Person",
          name: post.author.name,
          jobTitle: post.author.role,
        },
        publisher: { "@id": "https://redpxls.com/#organization" },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": canonical,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonical}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://redpxls.com/" },
          { "@type": "ListItem", position: 2, name: "Blog", item: "https://redpxls.com/blog" },
          { "@type": "ListItem", position: 3, name: post.title, item: canonical },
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
      <BlogDetailPageClient article={post} />
    </>
  );
}
