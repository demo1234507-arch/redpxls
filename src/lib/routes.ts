const INDUSTRY_NAME_TO_SLUG: Record<string, string> = {
  "SaaS & Tech Startups": "saas-tech-startups",
  "E-Commerce & DTC Brands": "ecommerce-dtc-brands",
  "E-commerce & DTC Brands": "ecommerce-dtc-brands",
  "YouTube & TikTok Creators": "youtube-tiktok-creators",
  "Agencies & Media Houses": "agencies-marketing-partners",
  "Finance & FinTech": "finance-crypto-fintech",
  "Finance, Crypto & FinTech": "finance-crypto-fintech",
  "Real Estate & Luxury Property": "real-estate-luxury-property",
  "Health, Fitness & Wellness": "health-fitness-wellness",
  "Education & Online Course Creators": "education-online-courses",
  "Gaming, Esports & Entertainment": "gaming-esports-entertainment",
};

const NICHE_SERVICE_SLUGS = new Set([
  "short-form-viral-reels",
  "youtube-longform-documentaries",
  "dtc-ecommerce-video-ads",
  "saas-b2b-product-demos",
  "podcast-multicam-editing",
  "course-masterclass-editing",
  "corporate-keynotes-event-recap",
  "3d-motion-graphics-vfx",
  "high-ctr-youtube-thumbnails",
  "ai-avatar-dubbing-localization",
  "video-editing",
  "graphic-design",
  "web-development",
]);

export function getRouteForNavItem(item: string): string {
  if (item === "home" || item === "Home") {
    return "/";
  }

  if (NICHE_SERVICE_SLUGS.has(item)) {
    return `/services/${item}`;
  }

  if (
    item === "Video Editing" ||
    item === "Video Editing & Motion" ||
    item === "Video Portfolio"
  ) {
    return "/services/short-form-viral-reels";
  }

  if (
    item === "Design" ||
    item === "Graphic Design & Brand" ||
    item === "Design Gallery"
  ) {
    return "/services/graphic-design";
  }

  if (item === "Web & Apps" || item === "Web Case Studies") {
    return "/services/web-development";
  }

  if (item === "Growth Strategy") {
    return "/resources";
  }

  if (
    item === "Services" ||
    item === "services"
  ) {
    return "/services";
  }

  if (
    item === "Contact" ||
    item === "contact" ||
    item === "Contact Us" ||
    item === "Contact Sales & Team" ||
    item === "Contact Sales" ||
    item === "Get In Touch" ||
    item === "Support & Live Chat"
  ) {
    return "/contact";
  }

  if (
    item === "About" ||
    item === "about" ||
    item === "About Us" ||
    item === "Our Story" ||
    item === "Team" ||
    item === "Company"
  ) {
    return "/about";
  }

  if (
    item === "Blog" ||
    item === "blog" ||
    item === "Blog & Playbooks" ||
    item === "Blog & Creator Playbooks" ||
    item === "Creator Guides"
  ) {
    return "/blog";
  }

  if (item === "Terms" || item === "terms" || item === "Terms of Service") {
    return "/terms";
  }

  if (item === "Privacy" || item === "privacy" || item === "Privacy Policy") {
    return "/privacy";
  }

  if (
    item === "Global Regions" ||
    item === "global-regions" ||
    item === "US, UK, Canada & EU Coverage"
  ) {
    return "/global-regions";
  }

  if (
    item === "White-Label Partner" ||
    item === "white-label" ||
    item === "White-Label Agency Program"
  ) {
    return "/white-label";
  }

  if (
    item === "Compare Alternatives" ||
    item === "compare" ||
    item === "Why Redpxls vs In-House Hiring"
  ) {
    return "/compare-alternatives";
  }

  if (
    item === "Case Studies" ||
    item === "case-studies" ||
    item === "Verified Client ROI & Case Studies" ||
    item === "Client Results"
  ) {
    return "/case-studies";
  }

  if (
    item === "Free Tools" ||
    item === "free-tools" ||
    item === "Video ROI & Cost Calculators" ||
    item === "Calculators" ||
    item === "Free Calculators"
  ) {
    return "/free-tools";
  }

  if (
    item === "Trust & Security" ||
    item === "trust-security" ||
    item === "Security & Compliance" ||
    item === "Refund Policy" ||
    item === "WCAG Accessibility"
  ) {
    return "/trust-security";
  }

  if (item === "Careers" || item === "careers" || item === "Open Roles & Hiring") {
    return "/careers";
  }

  if (
    item === "Partners" ||
    item === "partners" ||
    item === "Affiliate & Partner Network"
  ) {
    return "/partners";
  }

  if (item === "Resources" || item === "Creator & Brand Guides") {
    return "/resources";
  }

  if (item === "FAQ" || item === "Frequently Asked Questions") {
    return "/faq";
  }

  if (item === "Work") {
    return "/#work-gallery";
  }

  if (item === "Industries") {
    return "/industries";
  }

  if (INDUSTRY_NAME_TO_SLUG[item]) {
    return `/industries/${INDUSTRY_NAME_TO_SLUG[item]}`;
  }

  return "/";
}
