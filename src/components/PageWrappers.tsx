"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useSiteContext } from "./SiteContext";
import { ServicePage } from "@/views/ServicePage";
import { IndustryPage } from "@/views/IndustryPage";
import { BlogListPage } from "@/views/BlogListPage";
import { BlogDetailPage } from "@/views/BlogDetailPage";
import { AboutPage } from "@/views/AboutPage";
import { ResourcesPage } from "@/views/ResourcesPage";
import { TermsPage } from "@/views/TermsPage";
import { PrivacyPage } from "@/views/PrivacyPage";
import { GlobalRegionsPage } from "@/views/GlobalRegionsPage";
import { AgencyWhiteLabelPage } from "@/views/AgencyWhiteLabelPage";
import { CompareAlternativesPage } from "@/views/CompareAlternativesPage";
import { CaseStudiesPage } from "@/views/CaseStudiesPage";
import { FreeToolsPage } from "@/views/FreeToolsPage";
import { TrustSecurityPage } from "@/views/TrustSecurityPage";
import { CareersPartnersPage } from "@/views/CareersPartnersPage";
import { NotFoundPage } from "@/views/NotFoundPage";
import { FaqSection } from "./FaqSection";
import type { BlogPost } from "@/data/blogData";

export function ServicePageClient({ serviceSlug }: { serviceSlug: string }) {
  const { openQuote, navigateTo } = useSiteContext();
  return (
    <ServicePage
      serviceSlug={serviceSlug}
      onStartProject={() => openQuote()}
      onNavSelect={navigateTo}
    />
  );
}

export function IndustryPageClient({ industryName }: { industryName: string }) {
  const { openQuote, navigateTo } = useSiteContext();
  return (
    <IndustryPage
      industryName={industryName}
      onStartProject={() => openQuote()}
      onNavSelect={navigateTo}
    />
  );
}

export function BlogListPageClient() {
  const { openQuote } = useSiteContext();
  const router = useRouter();
  return (
    <BlogListPage
      onSelectArticle={(post: BlogPost) => router.push(`/blog/${post.slug}`)}
      onStartProject={() => openQuote()}
    />
  );
}

export function BlogDetailPageClient({ article }: { article: BlogPost }) {
  const { openQuote } = useSiteContext();
  const router = useRouter();
  return (
    <BlogDetailPage
      article={article}
      onBack={() => router.push("/blog")}
      onSelectArticle={(post: BlogPost) => router.push(`/blog/${post.slug}`)}
      onStartProject={() => openQuote()}
    />
  );
}

export function AboutPageClient() {
  const { openQuote, navigateTo } = useSiteContext();
  return (
    <AboutPage
      onStartProject={() => openQuote()}
      onNavSelect={navigateTo}
    />
  );
}

export function ResourcesPageClient() {
  const { openQuote, navigateTo } = useSiteContext();
  return (
    <ResourcesPage
      onStartProject={() => openQuote()}
      onNavSelect={navigateTo}
    />
  );
}

export function TermsPageClient() {
  const { openQuote, navigateTo } = useSiteContext();
  return (
    <TermsPage
      onStartProject={() => openQuote()}
      onNavSelect={navigateTo}
    />
  );
}

export function PrivacyPageClient() {
  const { openQuote, navigateTo } = useSiteContext();
  return (
    <PrivacyPage
      onStartProject={() => openQuote()}
      onNavSelect={navigateTo}
    />
  );
}

export function GlobalRegionsPageClient() {
  const { openQuote, navigateTo } = useSiteContext();
  return (
    <GlobalRegionsPage
      onStartProject={() => openQuote()}
      onNavSelect={navigateTo}
    />
  );
}

export function AgencyWhiteLabelPageClient() {
  const { openQuote, navigateTo } = useSiteContext();
  return (
    <AgencyWhiteLabelPage
      onStartProject={() => openQuote()}
      onNavSelect={navigateTo}
    />
  );
}

export function CompareAlternativesPageClient() {
  const { openQuote, navigateTo } = useSiteContext();
  return (
    <CompareAlternativesPage
      onStartProject={() => openQuote()}
      onNavSelect={navigateTo}
    />
  );
}

export function CaseStudiesPageClient() {
  const { openQuote, navigateTo } = useSiteContext();
  return (
    <CaseStudiesPage
      onStartProject={() => openQuote()}
      onNavSelect={navigateTo}
    />
  );
}

export function FreeToolsPageClient() {
  const { openQuote, navigateTo } = useSiteContext();
  return (
    <FreeToolsPage
      onStartProject={() => openQuote()}
      onNavSelect={navigateTo}
    />
  );
}

export function TrustSecurityPageClient() {
  const { openQuote, navigateTo } = useSiteContext();
  return (
    <TrustSecurityPage
      onStartProject={() => openQuote()}
      onNavSelect={navigateTo}
    />
  );
}

export function CareersPartnersPageClient({
  initialTab,
}: {
  initialTab: "careers" | "partners";
}) {
  const { openQuote, navigateTo } = useSiteContext();
  return (
    <CareersPartnersPage
      initialTab={initialTab}
      onStartProject={() => openQuote()}
      onNavSelect={navigateTo}
    />
  );
}

export function FaqPageClient() {
  const { openQuote } = useSiteContext();
  return (
    <div className="py-8">
      <FaqSection onStartProject={() => openQuote()} />
    </div>
  );
}

export function NotFoundPageClient() {
  const { navigateTo } = useSiteContext();
  return <NotFoundPage onNavSelect={navigateTo} />;
}
