import { NICHE_VIDEO_SERVICES } from "@/data/nicheServicesData";
import { INDUSTRIES_SERVED } from "@/data/industriesData";
import { blogPosts } from "@/data/blogData";

export interface SitemapEntry {
  loc: string;
  lastmod: string;
  changefreq: string;
  priority: string;
}

export function getSitemapUrls(baseUrl = "https://redpxls.com"): SitemapEntry[] {
  const today = new Date().toISOString().split("T")[0];

  const staticPaths = [
    { path: "/", changefreq: "daily", priority: "1.0" },
    { path: "/about", changefreq: "weekly", priority: "0.8" },
    { path: "/services", changefreq: "weekly", priority: "0.9" },
    { path: "/industries", changefreq: "weekly", priority: "0.85" },
    { path: "/case-studies", changefreq: "weekly", priority: "0.9" },
    { path: "/free-tools", changefreq: "weekly", priority: "0.85" },
    { path: "/resources", changefreq: "weekly", priority: "0.85" },
    { path: "/global-regions", changefreq: "weekly", priority: "0.85" },
    { path: "/white-label", changefreq: "weekly", priority: "0.85" },
    { path: "/compare-alternatives", changefreq: "weekly", priority: "0.85" },
    { path: "/blog", changefreq: "daily", priority: "0.85" },
    { path: "/careers", changefreq: "weekly", priority: "0.7" },
    { path: "/partners", changefreq: "weekly", priority: "0.75" },
    { path: "/trust-security", changefreq: "monthly", priority: "0.7" },
    { path: "/faq", changefreq: "monthly", priority: "0.75" },
    { path: "/contact", changefreq: "monthly", priority: "0.8" },
    { path: "/privacy", changefreq: "yearly", priority: "0.5" },
    { path: "/terms", changefreq: "yearly", priority: "0.5" },
  ];

  const serviceSlugs = [
    ...NICHE_VIDEO_SERVICES.map((s) => s.slug),
    "video-editing",
    "graphic-design",
    "web-development",
  ];

  return [
    ...staticPaths.map((r) => ({
      loc: `${baseUrl}${r.path}`,
      lastmod: today,
      changefreq: r.changefreq,
      priority: r.priority,
    })),
    ...serviceSlugs.map((slug) => ({
      loc: `${baseUrl}/services/${slug}`,
      lastmod: today,
      changefreq: "weekly",
      priority: "0.9",
    })),
    ...INDUSTRIES_SERVED.map((ind) => ({
      loc: `${baseUrl}/industries/${ind.slug}`,
      lastmod: today,
      changefreq: "weekly",
      priority: "0.85",
    })),
    ...blogPosts.map((post) => ({
      loc: `${baseUrl}/blog/${post.slug}`,
      lastmod: today,
      changefreq: "monthly",
      priority: "0.8",
    })),
  ];
}

export function downloadSitemapFile(baseUrl = "https://redpxls.com") {
  const entries = getSitemapUrls(baseUrl);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries
    .map(
      (e) =>
        `  <url>\n    <loc>${e.loc}</loc>\n    <lastmod>${e.lastmod}</lastmod>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`
    )
    .join("\n")}\n</urlset>`;

  const blob = new Blob([xml], { type: "application/xml" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "sitemap.xml";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
