import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin/"],
      },
      {
        userAgent: [
          "GPTBot",
          "ChatGPT-User",
          "PerplexityBot",
          "ClaudeBot",
          "Anthropic-ai",
          "Google-Extended",
          "Googlebot",
          "Bingbot",
          "Bytespider",
        ],
        allow: "/",
      },
    ],
    sitemap: "https://redpxls.com/sitemap.xml",
  };
}
