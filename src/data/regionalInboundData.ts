export interface RegionalHubData {
  id: string;
  code: 'US' | 'UK' | 'CA' | 'EU';
  countryName: string;
  flagEmoji: string;
  currencySymbol: string;
  currencyCode: 'USD' | 'GBP' | 'CAD' | 'EUR';
  heroTitle: string;
  heroSubtitle: string;
  activeHours: string;
  timezones: string[];
  complianceBadges: string[];
  localTestimonial: {
    client: string;
    location: string;
    quote: string;
    author: string;
    role: string;
    stat: string;
  };
  regionalPerks: {
    title: string;
    description: string;
    iconName: string;
  }[];
  popularServicesInRegion: string[];
}

export const REGIONAL_INBOUND_HUBS: RegionalHubData[] = [
  {
    id: 'region-us',
    code: 'US',
    countryName: 'United States (USA)',
    flagEmoji: '🇺🇸',
    currencySymbol: '$',
    currencyCode: 'USD',
    heroTitle: 'Overnight 24-Hour Video & Graphic Execution for US Brands & Creators',
    heroSubtitle: 'Eliminate production bottlenecks with dedicated US-based Creative Leads, EST/PST shift coverage, and W-9 / W-8BEN compliant USD ACH invoicing.',
    activeHours: '8:00 AM EST – 9:00 PM PST Coverage',
    timezones: ['EST (New York)', 'CST (Chicago)', 'PST (Los Angeles)'],
    complianceBadges: ['W-9 / W-8BEN Compliant', 'US ACH & Stripe Invoicing', '100% US Commercial Rights'],
    localTestimonial: {
      client: 'Nexus Media HQ (Austin, TX)',
      location: 'Austin, Texas, USA',
      quote: 'Having our dedicated editor submit draft 1 by 8:00 AM EST every morning changed our entire content workflow. Redpxls feels like an in-house team sitting in our office.',
      author: 'Marcus Vance',
      role: 'VP of Growth, Nexus Media',
      stat: '310% Demo Booking Boost'
    },
    regionalPerks: [
      {
        title: 'Overnight EST/PST Delivery',
        description: 'Upload video briefs before you log off in San Francisco or NYC, receive completed edits in your inbox before your morning standup.',
        iconName: 'Clock'
      },
      {
        title: 'W-9 & W-8BEN Tax Compliance',
        description: 'Hassle-free vendor setup for US corporations, LLCs, and venture-backed startups with direct ACH and credit card invoicing.',
        iconName: 'ShieldCheck'
      },
      {
        title: 'US Direct-Response Ad Expertise',
        description: 'Hook engineering tailored for Meta, TikTok, and YouTube US consumer psychology and high-ROAS DTC ad frameworks.',
        iconName: 'Target'
      },
      {
        title: 'US-Based Creative Director',
        description: 'Every project is quality-controlled by a senior Creative Lead fluent in US brand guidelines and slang trends.',
        iconName: 'Award'
      }
    ],
    popularServicesInRegion: [
      'Short-Form Viral Reels, Shorts & TikToks',
      'DTC & E-Commerce Performance Video Ads',
      'SaaS & B2B Product Demos',
      'YouTube Long-Form Documentaries'
    ]
  },
  {
    id: 'region-uk',
    code: 'UK',
    countryName: 'United Kingdom (UK)',
    flagEmoji: '🇬🇧',
    currencySymbol: '£',
    currencyCode: 'GBP',
    heroTitle: 'London-Grade Creative Execution with GBP Invoicing & GMT Overlap',
    heroSubtitle: 'Powering UK marketing agencies, Soho creative houses, and tech startups with 24-hour video editing, motion graphics, and UK VAT-compliant billing.',
    activeHours: '8:00 AM GMT – 8:00 PM GMT Coverage',
    timezones: ['GMT (London)', 'BST (United Kingdom)'],
    complianceBadges: ['UK VAT Registered Billing', 'GBP Currency Processing', 'GDPR Data Compliant'],
    localTestimonial: {
      client: 'Vanguard Media Group (London, UK)',
      location: 'London, United Kingdom',
      quote: 'White-labeling Redpxls for our London agency clients allowed us to scale from 4 to 18 retainer clients without adding UK full-time payroll risk.',
      author: 'Elena Rostova',
      role: 'Agency Founder, Vanguard UK',
      stat: '62% Net Agency Profit Margin'
    },
    regionalPerks: [
      {
        title: 'GMT Working Hours Synchronization',
        description: 'Same-day turnaround during UK business hours with real-time Slack/Portal support for London and Manchester teams.',
        iconName: 'Clock'
      },
      {
        title: 'UK VAT & GBP Direct Billing',
        description: 'Zero currency exchange friction. Invoice directly in British Pounds (£ GBP) with fully compliant UK VAT receipts.',
        iconName: 'ShieldCheck'
      },
      {
        title: 'UK Agency White-Label Ready',
        description: 'Unbranded review links and dedicated account managers so you can resell video editing to UK clients at 3x markups.',
        iconName: 'Users'
      },
      {
        title: 'GDPR Data Safety',
        description: 'Strict adherence to European and UK GDPR data privacy laws for enterprise media storage and asset transfers.',
        iconName: 'Lock'
      }
    ],
    popularServicesInRegion: [
      'Podcast & Multi-Cam Interview Editing',
      'Corporate Keynotes & Event Sizzle Reels',
      '3D Motion Graphics & VFX',
      'High-CTR YouTube Thumbnails'
    ]
  },
  {
    id: 'region-ca',
    code: 'CA',
    countryName: 'Canada',
    flagEmoji: '🇨🇦',
    currencySymbol: 'C$',
    currencyCode: 'CAD',
    heroTitle: 'Fast, High-Impact Video & Graphic Production for Canadian Brands',
    heroSubtitle: 'Empowering Toronto tech firms, Vancouver media creators, and Montreal agencies with CAD billing, bilingual captioning, and same-day delivery.',
    activeHours: '8:00 AM EST – 6:00 PM PST Coverage',
    timezones: ['EST (Toronto/Montreal)', 'MST (Calgary)', 'PST (Vancouver)'],
    complianceBadges: ['GST / HST Invoicing Ready', 'CAD Currency Processing', 'Bilingual EN/FR Subtitles'],
    localTestimonial: {
      client: 'Aura Luxury Group (Vancouver, BC)',
      location: 'Vancouver, Canada',
      quote: 'Redpxls delivers cinematic property tours and agent branding reels within 24 hours. Our Vancouver listings sell 3.4x faster.',
      author: 'Brandon Hayes',
      role: 'Principal Broker, Aura Real Estate',
      stat: '14 Days Avg Days-On-Market'
    },
    regionalPerks: [
      {
        title: 'Coast-to-Coast Timezone Coverage',
        description: 'Dedicated support across Toronto (EST), Calgary (MST), and Vancouver (PST) business schedules.',
        iconName: 'Clock'
      },
      {
        title: 'CAD Currency & GST/HST Billing',
        description: 'Transparent Canadian Dollar (C$ CAD) pricing with proper business expense tax receipts.',
        iconName: 'ShieldCheck'
      },
      {
        title: 'Bilingual English & French Subtitles',
        description: 'Native Quebec French and Canadian English kinetic typography for national ad campaigns.',
        iconName: 'Globe'
      },
      {
        title: 'Real Estate & Tech Focus',
        description: 'Specialized video templates and motion graphics for Canadian real estate listings and SaaS startups.',
        iconName: 'Home'
      }
    ],
    popularServicesInRegion: [
      'Real Estate Property Video Tours',
      'Short-Form Viral Reels & Shorts',
      'SaaS & Product Walkthroughs',
      'DTC E-Commerce Video Ads'
    ]
  },
  {
    id: 'region-eu',
    code: 'EU',
    countryName: 'European Union (EU)',
    flagEmoji: '🇪🇺',
    currencySymbol: '€',
    currencyCode: 'EUR',
    heroTitle: 'GDPR-Compliant Video & Graphic Production Across Europe',
    heroSubtitle: 'Supporting Berlin, Amsterdam, Paris & Nordic scale-ups with multi-language AI dubbing, EUR invoicing, and CET timezone alignment.',
    activeHours: '9:00 AM CET – 7:00 PM CET Coverage',
    timezones: ['CET (Berlin/Paris/Amsterdam)', 'EET (Helsinki)', 'WET (Lisbon)'],
    complianceBadges: ['100% GDPR Compliant Storage', 'EUR (€) SEPA / Card Billing', 'EU AI Act Ethical Alignment'],
    localTestimonial: {
      client: 'CloudScale Europe (Berlin, Germany)',
      location: 'Berlin, Germany',
      quote: 'Translating and dubbing our product demo videos into German, French, and Spanish with Redpxls allowed us to expand across 6 EU markets in 2 weeks.',
      author: 'Stefan Weber',
      role: 'Head of Growth, CloudScale',
      stat: '20+ EU Markets Reached'
    },
    regionalPerks: [
      {
        title: 'CET Timezone Synchronization',
        description: 'Active collaboration during Central European Time hours for teams in Berlin, Amsterdam, Paris, and Stockholm.',
        iconName: 'Clock'
      },
      {
        title: 'EUR Currency & SEPA Invoicing',
        description: 'Pay smoothly in Euros (€ EUR) via SEPA bank transfer, credit card, or IBAN direct billing.',
        iconName: 'ShieldCheck'
      },
      {
        title: 'Multi-Language AI Dubbing & Captions',
        description: 'Seamless localized video audio tracks in German, French, Spanish, Italian, and Dutch with lip-sync alignment.',
        iconName: 'Globe'
      },
      {
        title: 'GDPR & EU AI Security Standards',
        description: 'Complete data privacy compliance for European corporate clients and GDPR-certified asset encryption.',
        iconName: 'Lock'
      }
    ],
    popularServicesInRegion: [
      'AI Avatar, Multilingual Dubbing & Localization',
      'Course, Skool & Educational Masterclasses',
      'SaaS B2B Product Demos',
      'Corporate Keynotes & Event Sizzle Reels'
    ]
  }
];
