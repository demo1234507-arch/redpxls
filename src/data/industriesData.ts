export interface IndustryDetailItem {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  heroHeadline: string;
  heroSub: string;
  iconName: string;
  statBadge: string;
  youtubeId: string;
  youtubeClient: string;
  youtubeTitle: string;
  challenges: string[];
  solutions: {
    title: string;
    desc: string;
    icon: string;
  }[];
  keyDeliverables: string[];
  caseStudy: {
    client: string;
    resultMetric: string;
    quote: string;
    author: string;
    role: string;
  };
  recommendedPlan: string;
}

export const INDUSTRIES_SERVED: IndustryDetailItem[] = [
  {
    id: 'ind-saas',
    slug: 'saas-tech-startups',
    name: 'SaaS & Tech Startups',
    tagline: 'High-Converting Video Edits & Web Apps for SaaS Companies',
    heroHeadline: 'Turn Cold Visitors into Active SaaS Product Users',
    heroSub: 'Accelerate demo bookings and trial conversions with 24-hour product demo edits, kinetic UI walkthroughs, customer case study clips, and Framer marketing pages.',
    iconName: 'Code',
    statBadge: '310% Sign-up Lift',
    youtubeId: 'EngW7tLk63c',
    youtubeClient: 'CloudScale HQ',
    youtubeTitle: 'SaaS Dashboard UI & Product Walkthrough Reel',
    challenges: [
      'Traditional agencies take 3+ weeks for a single 60-second SaaS promo video',
      'In-house video editors cost $90k+/year and slow down product launch timelines',
      'Low conversion rates on feature pages without crisp visual explainer motion'
    ],
    solutions: [
      {
        title: 'Interactive Product Demos & VSLs',
        desc: 'Sleek screen recordings with kinetic lower-thirds, cursor zooms, and custom sound design.',
        icon: 'Video'
      },
      {
        title: 'Short-Form Customer Story Clips',
        desc: 'Repurpose long case study calls into high-retention 9:16 reels for LinkedIn and Twitter.',
        icon: 'Smartphone'
      },
      {
        title: 'Framer & React Landing Pages',
        desc: 'Page speed optimized (<0.8s) marketing pages that boost demo booking conversion rates by 3x.',
        icon: 'Globe'
      }
    ],
    keyDeliverables: [
      '60-Sec Product Demo Video',
      '15-Sec Feature Highlight Reels',
      'Framer / React Marketing Site',
      'Social Ad Creative Variations',
      'Investor Pitch Deck Animation'
    ],
    caseStudy: {
      client: 'Nexus Media HQ',
      resultMetric: '310% Demo Increase',
      quote: 'Redpxls allowed us to launch 15 product walkthroughs in a single month. Our demo booking conversion jumped from 2.1% to 6.8%.',
      author: 'Marcus Vance',
      role: 'VP of Growth, Nexus'
    },
    recommendedPlan: 'Dedicated Video & UI Retainer'
  },
  {
    id: 'ind-dtc',
    slug: 'ecommerce-dtc-brands',
    name: 'E-Commerce & DTC Brands',
    tagline: 'High-ROAS Direct Response Ad Edits & Product Graphics',
    heroHeadline: 'Scale Paid Customer Acquisition & Beat Ad Fatigue',
    heroSub: 'Scale your Meta, TikTok, and YouTube ad spend with high-converting UGC hooks, split-tested ad variations, and 24-hour creative turnarounds.',
    iconName: 'ShoppingBag',
    statBadge: '4.8x Avg ROAS',
    youtubeId: 'J---aiyznGQ',
    youtubeClient: 'Lumina Skincare',
    youtubeTitle: 'DTC Unboxing & Direct Response Ad Suite',
    challenges: [
      'Ad creative fatigue wearing down Meta ad campaign ROAS after 5 days',
      'Slow production loops preventing rapid A/B testing of ad hooks',
      'Inconsistent visual branding across TikTok, Instagram, and Amazon storefronts'
    ],
    solutions: [
      {
        title: 'High-ROAS UGC Ad Variations',
        desc: 'Deliver 3 hook variations per raw UGC video file so your growth team can test fast.',
        icon: 'Zap'
      },
      {
        title: 'High-CTR Social Banner Ads',
        desc: 'Eye-catching static & animated carousels engineered to cut through feed noise.',
        icon: 'Palette'
      },
      {
        title: 'Product Unboxing & Feature Highlights',
        desc: 'Cinematic color-graded product macros with custom typography overlays.',
        icon: 'Sparkles'
      }
    ],
    keyDeliverables: [
      '3 UGC Hook Variations per Video',
      'Product Macro Unboxing Reels',
      'Instagram Carousel Ad Sets',
      'Amazon Storefront Video Banners',
      'Custom Motion Discount Badges'
    ],
    caseStudy: {
      client: 'Lumina Skincare',
      resultMetric: '4.8x Campaign ROAS',
      quote: 'We cut our ad creative production cost in half while tripling our daily ad creative output. Redpxls is our secret growth weapon.',
      author: 'Sarah Lin',
      role: 'Head of Paid Media, Lumina'
    },
    recommendedPlan: 'Performance Ad Creative Suite'
  },
  {
    id: 'ind-creators',
    slug: 'youtube-tiktok-creators',
    name: 'YouTube & TikTok Creators',
    tagline: 'Scale Audience Reach & Watch Time Without Burnout',
    heroHeadline: 'Post Daily Viral Content Without Spending 40 Hours Editing',
    heroSub: 'Outsource your video editing, thumbnail design, and clip repurposing to dedicated editors who study algorithm retention curves.',
    iconName: 'Youtube',
    statBadge: '14.2M Max Views',
    youtubeId: 'LXb3EKWsInQ',
    youtubeClient: 'Alex Hormozi Media',
    youtubeTitle: 'Viral Short-Form Reel & Kinetic Subtitle Edit',
    challenges: [
      'Editing consumes 30+ hours a week, leaving zero time to script or record',
      'Low audience watch time due to slow pacing and lack of B-roll',
      'Bad thumbnail design limiting click-through rate under 5%'
    ],
    solutions: [
      {
        title: '24h Vertical Short Edits',
        desc: 'Alex Hormozi style animated captions, hook zooms, emojis, and viral sound effects.',
        icon: 'Smartphone'
      },
      {
        title: 'YouTube Long-Form Storytelling',
        desc: 'Multi-cam switching, color grading, chapter timestamps, and B-roll integration.',
        icon: 'Clapperboard'
      },
      {
        title: 'High-CTR Thumbnail A/B Packs',
        desc: '3 visual thumbnail options designed to achieve 15%+ click-through rates.',
        icon: 'Palette'
      }
    ],
    keyDeliverables: [
      'Daily 9:16 Shorts / Reels',
      '2x Weekly YouTube Long-Form Cuts',
      '3x High-CTR Thumbnail Variations',
      'SRT Closed Caption Files',
      'Social Banner & Brand Kits'
    ],
    caseStudy: {
      client: 'Creator Insider',
      resultMetric: '1.2M Subs Gained',
      quote: 'Redpxls handles all my editing. I record 2 hours on Monday and wake up to a week of publish-ready content every day.',
      author: 'David K.',
      role: 'YouTube Creator (2.4M Subs)'
    },
    recommendedPlan: 'Creator Unlimited Video Pass'
  },
  {
    id: 'ind-agencies',
    slug: 'agencies-marketing-partners',
    name: 'Agencies & Media Houses',
    tagline: 'White-Label Video & Design Execution for High-Margin Scale',
    heroHeadline: 'Expand Agency Service Offerings with Zero Hiring Overhead',
    heroSub: 'White-label top 1% video editors, graphic designers, and web developers under your agency brand with dedicated Creative Lead management.',
    iconName: 'Users',
    statBadge: '65% Profit Margin',
    youtubeId: '09R8_2nJtjg',
    youtubeClient: 'Apex Agency Partner',
    youtubeTitle: 'White-Label Client Showcase & Campaign Edit',
    challenges: [
      'Hiring full-time editors burns monthly cash flow during client churn',
      'Freelancers ghosting deadlines and delivering sub-par video quality',
      'Inability to scale client onboarding due to creative execution bottlenecks'
    ],
    solutions: [
      {
        title: 'White-Label Portal Access',
        desc: 'Your clients communicate through a branded portal under your domain.',
        icon: 'ShieldCheck'
      },
      {
        title: 'Dedicated Creative Lead',
        desc: 'US-based Creative Director ensuring quality control across all deliverables.',
        icon: 'Users'
      },
      {
        title: 'Infinite Scale & 24h Delivery',
        desc: 'Instantly add or reduce editor seats as your agency roster grows.',
        icon: 'Zap'
      }
    ],
    keyDeliverables: [
      'Unbranded Deliverable Links',
      'White-Label Revision Tooling',
      'Dedicated Slack / Portal Channel',
      'Same-Day First Cuts for Retainers',
      'Custom Client Reporting Metrics'
    ],
    caseStudy: {
      client: 'Vanguard Media Group',
      resultMetric: '$85k Monthly Resell',
      quote: 'We white-label Redpxls for 14 of our retainer clients. Our agency profit margin increased from 28% to 62% in 90 days.',
      author: 'Elena Rostova',
      role: 'Agency Founder, Vanguard'
    },
    recommendedPlan: 'Agency White-Label Partner'
  },
  {
    id: 'ind-finance',
    slug: 'finance-crypto-fintech',
    name: 'Finance, Crypto & FinTech',
    tagline: 'Compliance-Ready Visuals, Explainer Videos & Trust Building',
    heroHeadline: 'Build Institutional Trust with Precision Financial Content',
    heroSub: 'Explain complex financial products, market analysis, and trading tools with polished 2D/3D motion graphics, compliance-safe edits, and executive presentations.',
    iconName: 'TrendingUp',
    statBadge: 'Compliance Ready',
    youtubeId: '09R8_2nJtjg',
    youtubeClient: 'Aether Pay FinTech',
    youtubeTitle: 'FinTech App UI Showcase & Investor Reel',
    challenges: [
      'Complex financial jargon confuses prospective investors and users',
      'Strict legal compliance requiring accurate disclaimers and text callouts',
      'Generic corporate stock videos that fail to build audience trust'
    ],
    solutions: [
      {
        title: 'Kinetic Chart & Data Motion',
        desc: 'Transform dry spreadsheets into dynamic, animated charts and infographics.',
        icon: 'TrendingUp'
      },
      {
        title: 'Executive Market Update Cuts',
        desc: 'Clean green-screen or studio interviews with synchronized financial ticker overlays.',
        icon: 'Clapperboard'
      },
      {
        title: 'Investor Pitch & Deck Design',
        desc: 'High-stakes pitch decks engineered for VC meetings and token launches.',
        icon: 'Presentation'
      }
    ],
    keyDeliverables: [
      'Financial Market Breakdown Videos',
      'Animated Data Chart Graphics',
      'Investor Pitch Slide Decks',
      'App Walkthrough Explainer Videos',
      'Disclaimer & Compliance Overlays'
    ],
    caseStudy: {
      client: 'Aether Pay FinTech',
      resultMetric: '$12M VC Seed Raised',
      quote: 'The explainer video Redpxls built for our seed round was cited by two lead investors as the clearest product pitch they saw all quarter.',
      author: 'Jason Sterling',
      role: 'Co-Founder, Aether Pay'
    },
    recommendedPlan: 'FinTech Enterprise Retainer'
  },
  {
    id: 'ind-realestate',
    slug: 'real-estate-luxury-property',
    name: 'Real Estate & Luxury Property',
    tagline: 'Cinematic Property Walkthroughs & Agent Branding',
    heroHeadline: 'Sell High-Value Listings Faster with Cinematic Video Tours',
    heroSub: 'Transform property drone footage and smartphone walkthroughs into high-converting 4K listing videos, neighborhood reels, and agent brand assets.',
    iconName: 'Home',
    statBadge: '3.4x Faster Sales',
    youtubeId: 'aJOTlE1K90k',
    youtubeClient: 'Aura Luxury Real Estate',
    youtubeTitle: 'Luxury Estate 4K Drone & Interior Video Tour',
    challenges: [
      'Property listings sitting on market due to flat, uninspired photo galleries',
      'High cost of local video editors who charge $1,500+ per property edit',
      'Inability to produce daily social content to attract luxury seller leads'
    ],
    solutions: [
      {
        title: 'Cinematic Property Video Tours',
        desc: 'Smooth speed ramping, color grading, ambient music, and listing feature callouts.',
        icon: 'Film'
      },
      {
        title: 'Agent Personal Brand Reels',
        desc: 'Short-form market update videos positioned for Instagram and YouTube Shorts.',
        icon: 'Smartphone'
      },
      {
        title: 'Listing Spec Sheets & Flyers',
        desc: 'High-resolution print and digital listing brochures with floor plan graphics.',
        icon: 'Palette'
      }
    ],
    keyDeliverables: [
      '4K Widescreen Property Video Tour',
      'Vertical Listing Teaser Reel (9:16)',
      'Floorplan & Feature Popups',
      'Agent Branding Intro / Outro',
      'Social Ad Campaign Graphics'
    ],
    caseStudy: {
      client: 'Aura Luxury Group',
      resultMetric: '14 Days Avg Days-On-Market',
      quote: 'Redpxls edits all our luxury property footage in 24 hours. Our video tours consistently get 50k+ views and direct buyer inquiries.',
      author: 'Brandon Hayes',
      role: 'Principal Broker, Aura'
    },
    recommendedPlan: 'Real Estate Media Pass'
  },
  {
    id: 'ind-wellness',
    slug: 'health-fitness-wellness',
    name: 'Health, Fitness & Wellness',
    tagline: 'High-Energy Workout Edits, Transformation Stories & DTC Supplement Ads',
    heroHeadline: 'Inspire Action & Drive Recurring App / Program Subscriptions',
    heroSub: 'Engage fitness enthusiasts with high-energy workout edits, transformation storytelling, supplement UGC ads, and custom app tutorial videos.',
    iconName: 'HeartPulse',
    statBadge: '2.8x App Downloads',
    youtubeId: 'aJOTlE1K90k',
    youtubeClient: 'Velox Athletics',
    youtubeTitle: 'High-Energy Fitness Apparel & Workout Launch',
    challenges: [
      'Saturated fitness market making it hard to stand out without elite visual edits',
      'Heavy ad fatigue on workout program promotions on Instagram & TikTok',
      'Inability to edit multi-workout exercise libraries efficiently'
    ],
    solutions: [
      {
        title: 'High-Energy Workout Reels',
        desc: 'Beat-synced edits, kinetic typography counters, and motivational audio mixing.',
        icon: 'Zap'
      },
      {
        title: 'Transformation Story Ads',
        desc: 'Emotional before-and-after narrative cuts that build trust and drive program sign-ups.',
        icon: 'Sparkles'
      },
      {
        title: 'DTC Supplement UGC Ads',
        desc: 'Product unboxing, taste-test reaction clips, and benefit callout overlays.',
        icon: 'ShoppingBag'
      }
    ],
    keyDeliverables: [
      'Beat-Synced Workout Videos',
      'Exercise Library Clip Cuts',
      'Transformation VSL Edits',
      'DTC Supplement Ad Suite',
      'Custom Workout Graphics'
    ],
    caseStudy: {
      client: 'Velox Athletics',
      resultMetric: '2.8M Views in 7 Days',
      quote: 'Our workout app subscriptions doubled after Redpxls redesigned our video ad hooks. The energy in their video edits is incredible.',
      author: 'Maya Torres',
      role: 'Founder, Velox Fitness'
    },
    recommendedPlan: 'Fitness Media & Ad Suite'
  },
  {
    id: 'ind-education',
    slug: 'education-online-courses',
    name: 'Education & Online Course Creators',
    tagline: 'LMS-Ready Course Videos, Skool Masterclasses & Student Growth',
    heroHeadline: 'Deliver World-Class Learning Experiences That Command Higher Prices',
    heroSub: 'Package your expertise into slick online courses, Skool communities, and YouTube masterclasses with clear presentation slides and audio clarity.',
    iconName: 'BookOpen',
    statBadge: '94% Completion Rate',
    youtubeId: '2Vv-BfVoq4g',
    youtubeClient: 'MasterClass Pro',
    youtubeTitle: 'Educational Masterclass & Slide Presentation Edit',
    challenges: [
      'Monotone lecture videos causing student dropoff before finishing Module 1',
      'Poor audio quality and distracting background noise in home recordings',
      'High cost of editing 20+ hours of raw course curriculum'
    ],
    solutions: [
      {
        title: 'Slide & Diagram Overlays',
        desc: 'Seamlessly blend presenter webcam with PDF/Keynote slides and animated diagrams.',
        icon: 'LayoutGrid'
      },
      {
        title: 'Studio Dialogue Audio Polish',
        desc: 'Remove room echo, mic static, and balance voice levels across all course modules.',
        icon: 'Volume2'
      },
      {
        title: 'Course Promo VSL & Funnel Videos',
        desc: 'High-converting sales page videos engineered to sell course memberships.',
        icon: 'Target'
      }
    ],
    keyDeliverables: [
      'Complete Module Video Masters',
      'Curriculum Chapter Timestamps',
      'Slide Presentation Integration',
      'Course VSL & Sales Page Video',
      'Student Downloadable PDF Guides'
    ],
    caseStudy: {
      client: 'Skool Academy Creator',
      resultMetric: '$140k Course Launch',
      quote: 'Students constantly compliment how clean and professional my course modules look. Redpxls made my $997 course look like a Netflix documentary.',
      author: 'Liam Vance',
      role: 'Course Educator'
    },
    recommendedPlan: 'Course Production Package'
  },
  {
    id: 'ind-gaming',
    slug: 'gaming-esports-entertainment',
    name: 'Gaming, Esports & Entertainment',
    tagline: 'High-Octane Gaming Montage, Stream Highlights & Esports Sizzle',
    heroHeadline: 'Hook Gaming Viewers with Fast-Paced Edits & Visual FX',
    heroSub: 'Turn Twitch streams, esports tournament footage, and gameplay recordings into viral YouTube highlight videos and high-octane montage reels.',
    iconName: 'Gamepad2',
    statBadge: '100% Retention Hook',
    youtubeId: 'ScMzIvxBSi4',
    youtubeClient: 'Esports League HQ',
    youtubeTitle: 'Esports Tournament Sizzle & 3D Motion Intro',
    challenges: [
      'Sifting through 8-hour Twitch VODs to find top gameplay moments takes forever',
      'Static gameplay without sound effects or zoom cuts fails to hold Gen-Z attention',
      'Lack of branded motion overlays for tournament live streams'
    ],
    solutions: [
      {
        title: 'Twitch VOD Clip Extraction',
        desc: 'Scout top funny, clutch, and fail moments from long livestream recordings.',
        icon: 'Zap'
      },
      {
        title: 'High-Octane Montage Editing',
        desc: 'Beat-synced kills, 3D camera shakes, custom sound effects, and meme overlays.',
        icon: 'Sparkles'
      },
      {
        title: 'Esports Tournament Intros',
        desc: 'Branded team intros, scoreboard graphics, and tournament recap videos.',
        icon: 'Clapperboard'
      }
    ],
    keyDeliverables: [
      'Weekly YouTube Stream Highlight Edit',
      'Short-Form TikTok Gaming Clips',
      '3D Animated Logo Intro Sting',
      'Stream Overlay Graphic Pack',
      'Esports Tournament Recap'
    ],
    caseStudy: {
      client: 'Apex Gaming Network',
      resultMetric: '5M+ Monthly Views',
      quote: 'Redpxls cuts our 6-hour stream VODs into 15-minute hilarious YouTube bangers in 24 hours. They know gaming culture inside out.',
      author: 'Alex "Rift" Chen',
      role: 'Esports Content Lead'
    },
    recommendedPlan: 'Gaming Content Retainer'
  }
];
