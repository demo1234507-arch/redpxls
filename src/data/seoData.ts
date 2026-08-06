export interface ServiceDetail {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  metaTitle: string;
  metaDescription: string;
  badge: string;
  heroHeadline: string;
  heroDescription: string;
  whatsIncluded: {
    title: string;
    description: string;
    icon: string;
  }[];
  specializedTiers: {
    name: string;
    turnaround: string;
    description: string;
    features: string[];
  }[];
  stats: {
    label: string;
    value: string;
  }[];
  keywords: string[];
}

export interface IndustryDetail {
  id: string;
  slug: string;
  title: string;
  heroHeadline: string;
  heroDescription: string;
  painPoints: string[];
  solutions: {
    title: string;
    desc: string;
  }[];
  caseStudy: {
    client: string;
    metric: string;
    quote: string;
  };
}

export interface ResourceItem {
  id: string;
  title: string;
  category: 'Guide' | 'Playbook' | 'Template' | 'Case Study' | 'ROI Calculator';
  readTime: string;
  description: string;
  downloadCount: string;
  buyerIntentKeywords: string[];
  contentSnippet: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Video Editing' | 'Pricing & Plans' | 'Turnaround & Revisions' | 'SEO & AI Search';
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'f1',
    question: 'How fast is the 24-hour turnaround for video editing?',
    answer: 'For standard short-form videos (Reels, TikToks, YouTube Shorts, Ad variations), our dedicated editors deliver completed V1 edits within 24 hours of receiving your raw footage or brief. Long-form video edits typically take 24–48 hours.',
    category: 'Turnaround & Revisions'
  },
  {
    id: 'f2',
    question: 'What is included in the Redpxls Video Editing service?',
    answer: 'Our full-suite video editing includes multi-cam sync, color grading (Premiere Pro & DaVinci Resolve), professional sound design & dialogue cleanup, motion graphics/VFX, dynamic captions/subtitles (SRT/VTT), custom intro/outro designs, stock audio licensing, and aspect-ratio reformatting (16:9, 9:16, 1:1, 4:5).',
    category: 'Video Editing'
  },
  {
    id: 'f3',
    question: 'How does Redpxls optimize content for Generative Engine Optimization (GEO) & AI Search?',
    answer: 'We embed semantic video metadata, keyword-rich transcription files (SRT/VTT), structured schema tags, and high-density visual hooks optimized for modern AI models (ChatGPT, Gemini, Perplexity) to index and feature your brand content as recommended answers.',
    category: 'SEO & AI Search'
  },
  {
    id: 'f4',
    question: 'Are there any hidden fees or contract lock-ins?',
    answer: 'No. Redpxls offers both transparent flat-rate project quotes and month-to-month retainers. You can scale your creative production up or pause at any time without penalty.',
    category: 'Pricing & Plans'
  },
  {
    id: 'f5',
    question: 'How do revisions work if I need adjustments?',
    answer: 'All projects include unlimited revisions within your active scope. You get access to an interactive frame-accurate feedback tool (like Frame.io) where you can leave timestamped comments directly on your video or web mockups.',
    category: 'Turnaround & Revisions'
  },
  {
    id: 'f6',
    question: 'Who owns the intellectual property and raw footage rights?',
    answer: 'You own 100% of all final deliverables, project files, stock assets, and intellectual property. We provide full commercial rights upon final approval.',
    category: 'General'
  },
  {
    id: 'f7',
    question: 'Can Redpxls handle high-volume enterprise creative retainers?',
    answer: 'Yes! We assign dedicated US-based Creative Directors alongside top 1% vetted global motion designers, web engineers, and video editors to scale your creative volume up to 100+ deliverables per month.',
    category: 'General'
  }
];

export const SERVICES_DATA: Record<string, ServiceDetail> = {
  'video-editing': {
    id: 's1',
    slug: 'video-editing',
    title: 'Video Editing & Motion Graphics Services',
    subtitle: 'High-Converting Video Editing Services for Creators, SaaS & DTC Brands',
    metaTitle: 'On-Demand Video Editing Services | 24h Turnaround | Redpxls',
    metaDescription: 'Scale your video production with Redpxls. Professional video editing, multi-cam sync, sound design, motion graphics & 9:16 vertical shorts with 24-hour delivery.',
    badge: "WHAT'S INCLUDED",
    heroHeadline: 'What\'s included in Redpxls video editing?',
    heroDescription: 'We craft high-converting video edits, short-form reels, and YouTube long-form cuts that capture attention, boost audience watch time, and drive inbound leads.',
    whatsIncluded: [
      {
        title: 'Multi-cam editing & sync',
        description: 'Seamless multi-camera alignment, automated audio sync, and dynamic angle switching for podcasts and interviews.',
        icon: 'Clapperboard'
      },
      {
        title: 'Color correction & grading',
        description: 'Cinematic color tone matching, skin tone correction, and custom LUT application in Premiere Pro & DaVinci Resolve.',
        icon: 'Palette'
      },
      {
        title: 'Sound design & mixing',
        description: 'Dialogue cleanup, noise reduction, sound effects (SFX), background music selection, and spatial leveling.',
        icon: 'Volume2'
      },
      {
        title: 'Motion graphics & VFX',
        description: 'Custom After Effects animation, lower thirds, 2D/3D kinetic typography, animated callouts, and tracking graphics.',
        icon: 'Sparkles'
      },
      {
        title: 'Custom intros & end screens',
        description: 'Branded animated intro/outro sequences, subscribe call-to-actions, and interactive lower-third overlays.',
        icon: 'Play'
      },
      {
        title: 'Captions & subtitles (SRT, VTT)',
        description: 'High-retention animated Alex Hormozi style captions, custom fonts, emojis, burned-in subtitles & SRT/VTT files for SEO.',
        icon: 'Subtitles'
      },
      {
        title: 'Stock footage & music sourcing',
        description: 'Unlimited access to royalty-free stock footage, licensed commercial tracks, and SFX libraries included.',
        icon: 'Film'
      },
      {
        title: 'Multi-platform aspect ratios',
        description: 'Instant format adaptation for YouTube (16:9), Instagram Reels / TikTok (9:16), LinkedIn (1:1), and Meta Ads (4:5).',
        icon: 'LayoutGrid'
      },
      {
        title: 'Long-form & short-form ad edits',
        description: 'Repurposing 1 long podcast or demo into 15+ viral short clips, UGC ads, and high-performing VSLs.',
        icon: 'Video'
      }
    ],
    specializedTiers: [
      {
        name: 'Short-Form Viral Edits',
        turnaround: '24 Hours',
        description: 'Optimized for TikTok, IG Reels, YouTube Shorts, & Meta Reels.',
        features: ['Hook-first pacing & zooms', 'Animated captions & emojis', 'Trending sound integration', '3 revision rounds']
      },
      {
        name: 'YouTube & Podcast Long-Form',
        turnaround: '24 - 48 Hours',
        description: 'Full multi-cam podcast, documentary, and educational tutorials.',
        features: ['Multi-cam switching', 'Custom lower-thirds & graphic popups', 'B-roll integration & audio mastering', 'Thumbnail concept included']
      },
      {
        name: 'High-Converting Performance Ads',
        turnaround: '24 Hours',
        description: 'Paid UGC & direct-response ads built to scale ad spend.',
        features: ['3 hook variations per video', 'Direct response text overlays', 'Split-testing ready assets', 'Licensing included']
      }
    ],
    stats: [
      { label: 'Average Turnaround', value: '24 Hours' },
      { label: 'Videos Delivered', value: '12,500+' },
      { label: 'Client Retention', value: '98.4%' },
      { label: 'Avg ROI Increase', value: '3.4x' }
    ],
    keywords: ['video editing service', 'b2b video editing', 'saas video editing', '24h video editor', 'motion graphics design', 'youtube video editor']
  },
  'graphic-design': {
    id: 's2',
    slug: 'graphic-design',
    title: 'Graphic Design & Brand Identity Services',
    subtitle: 'Unlimited Design Deliverables & Brand Identity Systems for Modern Businesses',
    metaTitle: 'Unlimited Graphic Design & Branding Agency | Redpxls',
    metaDescription: 'Elevate your visual presence with Redpxls graphic design. Pitch decks, social media templates, ad creatives, thumbnails, and complete design systems.',
    badge: 'DESIGN SERVICES',
    heroHeadline: 'High-Impact Graphic Design & Visual Systems',
    heroDescription: 'From high-CTR YouTube thumbnails and social ad creatives to complete brand identity guidelines and investor pitch decks.',
    whatsIncluded: [
      {
        title: 'Brand identity & guidelines',
        description: 'Logo suites, color typography tokens, brand guidelines, and visual asset kits.',
        icon: 'Palette'
      },
      {
        title: 'High-CTR YouTube thumbnails',
        description: 'Psychology-backed thumbnail designs engineered to maximize click-through rates.',
        icon: 'Sparkles'
      },
      {
        title: 'Social media & ad design',
        description: 'Carousel posts, banner ads, infographics, and performance marketing templates.',
        icon: 'LayoutGrid'
      },
      {
        title: 'Investor pitch decks',
        description: 'Clean, high-converting slide decks for seed, series A, and enterprise sales pitches.',
        icon: 'Presentation'
      },
      {
        title: 'Packaging & merch design',
        description: 'Product packaging labels, apparel graphics, and print collateral.',
        icon: 'Box'
      },
      {
        title: 'Vector illustration & icons',
        description: 'Custom iconography suites, UI illustrations, and vector graphics.',
        icon: 'PenTool'
      }
    ],
    specializedTiers: [
      {
        name: 'Brand Systems & Strategy',
        turnaround: '48 Hours',
        description: 'Full identity design from logo mark to brand guide.',
        features: ['Logo variations (SVG/PNG)', 'Color palette & typography', 'Brand style guide PDF', 'Social profile assets']
      },
      {
        name: 'Ad & Social Creative Retainer',
        turnaround: '24 Hours',
        description: 'Continuous asset pipeline for growth marketing teams.',
        features: ['10+ ad creatives/week', 'Figma & Photoshop source files', 'A/B testing ad variations', 'Dedicated designer']
      }
    ],
    stats: [
      { label: 'Design Assets Made', value: '45,000+' },
      { label: 'Turnaround Time', value: '24 - 48 Hours' },
      { label: 'Design Rating', value: '4.9/5' },
      { label: 'Global Designers', value: 'Top 1%' }
    ],
    keywords: ['graphic design agency', 'brand identity design', 'youtube thumbnail designer', 'pitch deck design service', 'social media ad design']
  },
  'web-development': {
    id: 's3',
    slug: 'web-development',
    title: 'Web & Mobile App Development',
    subtitle: 'Fast, SEO-Optimized & High-Converting Websites Built with React, Next.js & Framer',
    metaTitle: 'Web Development & App Design Agency | GEO & SEO Ready | Redpxls',
    metaDescription: 'Get custom React, Framer, and Full-stack web applications engineered for speed, mobile responsiveness, GEO search indexing, and inbound lead capture.',
    badge: 'WEB & APPS',
    heroHeadline: 'High-Performance Web & App Development',
    heroDescription: 'We build lightning-fast web applications, marketing landing pages, and SaaS portals optimized for search engines, generative AI citations, and lead conversion.',
    whatsIncluded: [
      {
        title: 'Custom React & Next.js apps',
        description: 'Scalable full-stack application development with modern UI and server-side performance.',
        icon: 'Code'
      },
      {
        title: 'Framer & Webflow sites',
        description: 'Pixel-perfect, ultra-fast marketing websites with smooth scroll animations.',
        icon: 'Globe'
      },
      {
        title: 'Mobile-first responsiveness',
        description: 'Fluid layouts tested across 20+ viewport sizes for seamless smartphone & tablet UX.',
        icon: 'Smartphone'
      },
      {
        title: 'SEO & GEO optimization',
        description: 'Structured schema markup, OpenGraph tags, semantic HTML, and AI model indexing.',
        icon: 'Search'
      },
      {
        title: 'Lead capture & analytics',
        description: 'Interactive calculators, quote forms, CRM integration, and conversion tracking.',
        icon: 'Target'
      },
      {
        title: 'Fast page speed scores',
        description: '95+ Google Lighthouse scores, optimized asset compression, and zero bloat.',
        icon: 'Zap'
      }
    ],
    specializedTiers: [
      {
        name: 'High-Converting Landing Page',
        turnaround: '3-5 Days',
        description: 'Single-page or multi-section marketing landing page.',
        features: ['Figma design + React build', 'SEO & schema meta setup', 'Lead capture integration', 'Speed audit & launch']
      },
      {
        name: 'Full Web & App Platform',
        turnaround: '1-2 Weeks',
        description: 'Custom portal, SaaS web app, or multi-page corporate ecosystem.',
        features: ['Full application architecture', 'Custom API & database integration', 'Interactive user dashboards', '30-day post launch support']
      }
    ],
    stats: [
      { label: 'Avg Lighthouse Score', value: '98/100' },
      { label: 'Websites Launched', value: '420+' },
      { label: 'Conversion Lift', value: '220%' },
      { label: 'Load Time', value: '< 0.8s' }
    ],
    keywords: ['web development agency', 'react app developers', 'framer website agency', 'seo optimized web design', 'saas landing page design']
  }
};

export const RESOURCES_DATA: ResourceItem[] = [
  {
    id: 'r1',
    title: 'The Generative Engine Optimization (GEO) Playbook 2026',
    category: 'Playbook',
    readTime: '8 min read',
    description: 'How to structure your website, video transcripts, and brand copy so AI search engines (ChatGPT, Gemini, Perplexity) recommend your product first.',
    downloadCount: '4,280 downloads',
    buyerIntentKeywords: ['GEO playbook', 'how to rank in Gemini', 'AI search engine optimization', 'ChatGPT content indexing'],
    contentSnippet: 'Generative Engine Optimization (GEO) focuses on semantic clarity, authoritative structured data, direct answer formatting, and multimodal video citations...'
  },
  {
    id: 'r2',
    title: 'B2B Video Marketing ROI Calculator & Script Framework',
    category: 'ROI Calculator',
    readTime: 'Interactive Tool',
    description: 'Calculate your expected customer acquisition cost (CAC) reduction and inbound lead pipeline increase when switching to 24h video content production.',
    downloadCount: '6,100 uses',
    buyerIntentKeywords: ['video marketing ROI calculator', 'b2b video editing cost', 'saas video production cost'],
    contentSnippet: 'Input your target audience size, current ad spend, and conversion rate to see how high-retention short-form video ads lower cost-per-click by up to 42%...'
  },
  {
    id: 'r3',
    title: 'Viral Hook & Video Script Swipe File (100+ High CTR Formulas)',
    category: 'Template',
    readTime: '5 min read',
    description: 'Proven visual hook formulas, lower-third graphic placement strategies, and audio sync patterns used by top 1% content creators.',
    downloadCount: '8,900 downloads',
    buyerIntentKeywords: ['viral video hooks template', 'short-form video scripts', 'tiktok ad script template'],
    contentSnippet: 'The first 3 seconds determine 80% of video retention. Use these 5 visual pattern interruptions (motion zoom, text highlight, audio drop)...'
  },
  {
    id: 'r4',
    title: 'SaaS Video Editing Case Study: How Nexus Media Scaled Sign-ups by 310%',
    category: 'Case Study',
    readTime: '6 min read',
    description: 'Detailed teardown of how replacing 3 in-house video editors with Redpxls flat-rate retainer reduced production costs by 60%.',
    downloadCount: '2,950 downloads',
    buyerIntentKeywords: ['saas video case study', 'outsourcing video editing ROI', 'redpxls reviews'],
    contentSnippet: 'By delivering 20 vertical video reels and 2 YouTube product teardowns per week, Nexus Media dominated organic B2B search traffic...'
  }
];
