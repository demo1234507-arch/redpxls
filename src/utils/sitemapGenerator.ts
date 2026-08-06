import { NICHE_VIDEO_SERVICES } from '../data/nicheServicesData';
import { INDUSTRIES_SERVED } from '../data/industriesData';
import { blogPosts } from '../data/blogData';
import { REGIONAL_INBOUND_HUBS } from '../data/regionalInboundData';

const DEFAULT_BASE_URL = 'https://redpxls.com';

export function getSitemapUrls(customBaseUrl?: string): string[] {
  const baseUrl = (customBaseUrl || DEFAULT_BASE_URL).replace(/\/$/, '');
  const staticRoutes = [
    '',
    '/about',
    '/services',
    '/work',
    '/case-studies',
    '/industries',
    '/pricing',
    '/free-tools',
    '/guides',
    '/blog',
    '/faq',
    '/contact',
    '/careers',
    '/partners',
    '/white-label',
    '/compare-alternatives',
    '/regions',
    '/trust-security',
    '/terms',
    '/privacy',
  ];

  const serviceRoutes = NICHE_VIDEO_SERVICES.map((s) => `/services/${s.slug}`);
  const industryRoutes = INDUSTRIES_SERVED.map((i) => `/industries/${i.slug}`);
  const blogRoutes = blogPosts.map((b) => `/blog/${b.slug}`);
  const regionalRoutes = REGIONAL_INBOUND_HUBS.map((r) => `/regions/${r.code.toLowerCase()}`);

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...industryRoutes,
    ...blogRoutes,
    ...regionalRoutes,
  ].map((route) => `${baseUrl}${route}`);
}

export function generateXmlSitemap(customBaseUrl?: string): string {
  const currentDate = new Date().toISOString().split('T')[0];

  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n`;
  xml += `        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"\n`;
  xml += `        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9\n`;
  xml += `        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">\n\n`;

  const urls = getSitemapUrls(customBaseUrl);
  const baseUrl = (customBaseUrl || DEFAULT_BASE_URL).replace(/\/$/, '');

  urls.forEach((url) => {
    const isHome = url === baseUrl || url === `${baseUrl}/`;
    const isMainService = url.includes('/services/');
    const isBlog = url.includes('/blog/');

    xml += `  <url>\n`;
    xml += `    <loc>${url}</loc>\n`;
    xml += `    <lastmod>${currentDate}</lastmod>\n`;
    xml += `    <changefreq>${isHome ? 'daily' : isMainService ? 'weekly' : isBlog ? 'monthly' : 'weekly'}</changefreq>\n`;
    xml += `    <priority>${isHome ? '1.0' : isMainService ? '0.9' : '0.8'}</priority>\n`;
    xml += `  </url>\n`;
  });

  xml += `</urlset>`;
  return xml;
}

export function downloadSitemapFile(customBaseUrl?: string): void {
  const xmlContent = generateXmlSitemap(customBaseUrl);
  const blob = new Blob([xmlContent], { type: 'text/xml;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'sitemap.xml');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
