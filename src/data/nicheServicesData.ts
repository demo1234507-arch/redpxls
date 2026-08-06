export interface NicheServiceItem {
  id: string;
  slug: string;
  title: string;
  category: 'Video Editing' | 'Design' | 'Web & Apps' | 'Growth';
  badge: string;
  turnaround: string;
  iconName: string;
  youtubeId: string;
  shortDesc: string;
  fullDesc: string;
  metrics: string;
  keyDeliverables: string[];
  featuresList: {
    title: string;
    desc: string;
    icon: string;
  }[];
  processSteps: {
    step: string;
    title: string;
    desc: string;
  }[];
}

export const NICHE_VIDEO_SERVICES: NicheServiceItem[] = [
  {
    id: 's-short-form',
    slug: 'short-form-viral-reels',
    title: 'Short-Form Viral Reels, Shorts & TikToks',
    category: 'Video Editing',
    badge: '24-Hour Express',
    turnaround: '24 Hours',
    iconName: 'Smartphone',
    youtubeId: 'LXb3EKWsInQ',
    shortDesc: 'High-retention 9:16 vertical edits with Alex Hormozi style kinetic captions, hook zooms, sound effects, and trending audio sync.',
    fullDesc: 'Transform raw vertical video or long-form clips into viral short-form powerhouses designed to maximize watch time on Instagram Reels, TikTok, YouTube Shorts, and Meta Reels.',
    metrics: '4.2x Avg Watch Time Boost',
    keyDeliverables: [
      '9:16 Vertical 4K Render',
      'Dynamic Alex Hormozi Style Captions',
      'Pattern Interruption Zooms & Sound Effects (SFX)',
      'Custom B-Roll & Emoji Popups',
      '3 Hook Variations per Video'
    ],
    featuresList: [
      {
        title: 'Hook Engineering (First 3 Seconds)',
        desc: 'Visual pattern interruptions, rapid zooms, and sound cues to stop the scroll instantly.',
        icon: 'Zap'
      },
      {
        title: 'Kinetic Typography & Emojis',
        desc: 'Animated word-by-word subtitles styled in custom brand fonts with animated icons.',
        icon: 'Subtitles'
      },
      {
        title: 'SFX & B-Roll Stock Insertion',
        desc: 'Licensed stock footage, sound risers, pop sounds, and ambient background audio level matching.',
        icon: 'Volume2'
      },
      {
        title: 'Multi-Platform Export Formats',
        desc: 'Includes 9:16 (Reels/TikTok/Shorts) plus 1:1 square for LinkedIn and Twitter feeds.',
        icon: 'LayoutGrid'
      }
    ],
    processSteps: [
      { step: '01', title: 'Footage Upload', desc: 'Upload raw phone recording or podcast link via frame-accurate portal.' },
      { step: '02', title: 'Hook & Edit Execution', desc: 'Dedicated editor cuts filler, adds kinetic captions, SFX, and B-roll in 24 hours.' },
      { step: '03', title: 'Review & Publish', desc: 'Approve in 1-click or request timestamped tweaks on the video player.' }
    ]
  },
  {
    id: 's-youtube-longform',
    slug: 'youtube-longform-documentaries',
    title: 'YouTube Long-Form & Documentary Edits',
    category: 'Video Editing',
    badge: '24-48h Delivery',
    turnaround: '24 - 48 Hours',
    iconName: 'Clapperboard',
    youtubeId: '2Vv-BfVoq4g',
    shortDesc: 'Cinematic 16:9 widescreen video editing with story arc pacing, multi-cam switching, custom lower-thirds, and audio mastering.',
    fullDesc: 'Engage subscribers and dominate YouTube search algorithms with television-grade long-form video editing, documentary storytelling, and polished audio mixing.',
    metrics: '+85% Average View Duration',
    keyDeliverables: [
      '16:9 4K Master Video File',
      'Multi-Cam Angle Sync & Auto-Switching',
      'DaVinci Resolve Cinematic Color Grading',
      'Custom Animated Lower-Third Overlays',
      'YouTube Chapter Timestamps & SRT File'
    ],
    featuresList: [
      {
        title: 'Story Arc & Pacing Optimization',
        desc: 'Trimming dead air and structuring narrative arcs to prevent viewer dropoff.',
        icon: 'Film'
      },
      {
        title: 'Multi-Cam Switching & Audio Sync',
        desc: 'Seamless multi-camera angle switching and professional dialogue audio cleanup.',
        icon: 'Clapperboard'
      },
      {
        title: 'Documentary B-Roll & Graphics',
        desc: 'Sourcing contextual archival footage, map animations, and custom graphic popups.',
        icon: 'Sparkles'
      },
      {
        title: 'High-CTR Thumbnail Concept',
        desc: 'Complimentary thumbnail visual mock to align video title and thumbnail concept.',
        icon: 'Palette'
      }
    ],
    processSteps: [
      { step: '01', title: 'Script & Raw Media Sync', desc: 'Send raw camera files and brief outlines to your dedicated lead editor.' },
      { step: '02', title: 'A-Roll Cut & B-Roll Polish', desc: 'We craft the narrative backbone, layer B-roll, motion graphics, and audio mastering.' },
      { step: '03', title: 'Final Master Export', desc: 'Download YouTube-ready 4K MP4 + SRT closed caption files.' }
    ]
  },
  {
    id: 's-dtc-ads',
    slug: 'dtc-ecommerce-video-ads',
    title: 'DTC & E-Commerce Performance Video Ads',
    category: 'Video Editing',
    badge: 'High-ROAS Ad Suite',
    turnaround: '24 Hours',
    iconName: 'Target',
    youtubeId: 'J---aiyznGQ',
    shortDesc: 'Direct-response ad creatives, UGC hook variations, and scroll-stopping product highlights engineered for Meta, TikTok & YouTube Ads.',
    fullDesc: 'Scale paid customer acquisition and eliminate ad creative fatigue with high-converting video ad edits designed specifically to lower CPA and boost ROAS.',
    metrics: '4.8x Average Campaign ROAS',
    keyDeliverables: [
      '3 Hook Variations per Base Video',
      'Direct Response On-Screen Text & CTA Overlays',
      'Product Unboxing & Feature Macro Cuts',
      'Aspect Ratios: 9:16, 4:5, 1:1, 16:9',
      'Commercial Music & SFX License'
    ],
    featuresList: [
      {
        title: '3-Hook Split-Testing Suite',
        desc: 'Test 3 distinct visual and verbal hooks with the same core body content to find winner ads faster.',
        icon: 'Zap'
      },
      {
        title: 'UGC Footage Polish & Voiceover',
        desc: 'Enhance customer-submitted video clips with studio audio leveling and clear product benefit callouts.',
        icon: 'Volume2'
      },
      {
        title: 'Conversion Call-to-Action Graphics',
        desc: 'Urgency countdowns, discount badge popups, and click-to-buy visual prompts.',
        icon: 'Target'
      },
      {
        title: 'Rapid Ad Creative Refresh',
        desc: 'Iterate winning ads every 48 hours to combat audience ad fatigue on Meta & TikTok.',
        icon: 'Clock'
      }
    ],
    processSteps: [
      { step: '01', title: 'UGC / Asset Intake', desc: 'Upload customer videos, product b-roll, and offer details.' },
      { step: '02', title: 'Hook & Ad Variation Cut', desc: 'We build 3 hook variations with direct-response visual overlays.' },
      { step: '03', title: 'Ad Manager Ready', desc: 'Receive Meta/TikTok compliant ad packages ready to upload to Ads Manager.' }
    ]
  },
  {
    id: 's-saas-demos',
    slug: 'saas-b2b-product-demos',
    title: 'SaaS & B2B Product Demos & Walkthroughs',
    category: 'Video Editing',
    badge: 'Conversion Focused',
    turnaround: '24 - 48 Hours',
    iconName: 'Code',
    youtubeId: 'EngW7tLk63c',
    shortDesc: 'Sleek screen recording edits with smooth cursor tracking, feature zoom-ins, kinetic UI callouts, and voiceover audio enhancement.',
    fullDesc: 'Convert complex software features into crisp, engaging product videos that drive free trial sign-ups and reduce sales demo closing cycles.',
    metrics: '310% Increase in Trial Sign-ups',
    keyDeliverables: [
      'HD/4K Screen Recording Polish',
      'Smooth Cursor Follow & Focus Zoom Tracks',
      'UI Highlight Graphics & Feature Badges',
      'Branded Intro/Outro Motion Graphics',
      'Voiceover Noise Removal & Tone Polish'
    ],
    featuresList: [
      {
        title: 'Precision Cursor & Frame Zooms',
        desc: 'Keep viewer eyes focused on key UI clicks, inputs, and dashboard insights.',
        icon: 'Search'
      },
      {
        title: 'Kinetic Feature Overlays',
        desc: 'Clean graphic popups highlighting ROI metrics and feature names as they appear.',
        icon: 'Sparkles'
      },
      {
        title: 'AI / Studio Voiceover Polish',
        desc: 'Crystal clear voiceover balancing, hiss removal, and background sound track sync.',
        icon: 'Volume2'
      },
      {
        title: 'Landing Page & VSL Cuts',
        desc: 'Includes 60-second hero video cut plus 15-second feature spotlight reels.',
        icon: 'Globe'
      }
    ],
    processSteps: [
      { step: '01', title: 'Loom / Screen Capture Sync', desc: 'Record a rough screen recording or send raw product walkthrough files.' },
      { step: '02', title: 'UI Animation & Polish', desc: 'We add sleek cursor tracking, zoom transitions, lower thirds, and music.' },
      { step: '03', title: 'Deploy on Web & Social', desc: 'Embed directly on your Framer page or share with your sales pipeline.' }
    ]
  },
  {
    id: 's-podcasts',
    slug: 'podcast-multicam-editing',
    title: 'Podcast & Multi-Cam Interview Editing',
    category: 'Video Editing',
    badge: '1 Podcast -> 15 Clips',
    turnaround: '24 Hours',
    iconName: 'Volume2',
    youtubeId: 'kJQP7kiw5Fk',
    shortDesc: 'Complete podcast audio/video editing with multi-cam angle switching, noise suppression, lower-third guest tags, and viral short clip extraction.',
    fullDesc: 'Scale your podcast reach across YouTube, Spotify Video, and social channels without spending hours slicing multi-speaker audio or video tracks.',
    metrics: '15 Viral Clips per Episode',
    keyDeliverables: [
      'Full Multi-Cam Episode Master (16:9)',
      '10 to 15 Vertical Social Reels (9:16)',
      'Cleaned Multi-Track Audio Master (MP3/WAV)',
      'Automated Speaker Auto-Switching',
      'Animated Speaker Lower Thirds'
    ],
    featuresList: [
      {
        title: 'Smart Speaker Switching',
        desc: 'Instant camera switching based on active speaker audio track queues.',
        icon: 'Clapperboard'
      },
      {
        title: 'Studio Dialogue Cleanup',
        desc: 'Remove room reverb, mouth clicks, heavy umms/ahhs, and balance mic levels.',
        icon: 'Volume2'
      },
      {
        title: 'Highlights & Hook Extraction',
        desc: 'Identify top 10 most viral moments in an episode and package into vertical shorts.',
        icon: 'Zap'
      },
      {
        title: 'Podcast Cover & Guest Cards',
        desc: 'Custom promotional graphics for guest social media sharing.',
        icon: 'Palette'
      }
    ],
    processSteps: [
      { step: '01', title: 'Upload Multi-Track Audio/Video', desc: 'Send Zoom, Riverside, or camera SD card files.' },
      { step: '02', title: 'Full Edit & Clip Extraction', desc: 'Receive 1 full master video plus 10-15 ready-to-post short reels.' },
      { step: '03', title: 'Publish & Grow', desc: 'Distribute across YouTube, Spotify, TikTok, and Instagram.' }
    ]
  },
  {
    id: 's-course-editing',
    slug: 'course-masterclass-editing',
    title: 'Course, Skool & Educational Masterclass Editing',
    category: 'Video Editing',
    badge: 'LMS Ready',
    turnaround: '24 - 48 Hours',
    iconName: 'BookOpen',
    youtubeId: 'aJOTlE1K90k',
    shortDesc: 'Structured educational video editing with slide overlays, chapter markers, clear diagram popups, and high-clarity voice leveling.',
    fullDesc: 'Build premium online courses on Skool, Teachable, Kajabi, or Udemy that command higher tuition prices and deliver high completion rates.',
    metrics: '94% Student Course Completion',
    keyDeliverables: [
      'Clean Course Module Videos',
      'Slide Presentation Overlay & Formatting',
      'Chapter Markers & Summary Graphic Cards',
      'Voice & Screen Share Dual View Cuts',
      'SRT Closed Captions for Accessibility'
    ],
    featuresList: [
      {
        title: 'Lecture Slide Integration',
        desc: 'Sharpen PDF or Keynote slides alongside instructor video with clean picture-in-picture.',
        icon: 'LayoutGrid'
      },
      {
        title: 'Mistake & Stutter Removal',
        desc: 'Seamlessly cut out false starts, long pauses, and slip-ups for punchy learning.',
        icon: 'Check'
      },
      {
        title: 'Diagram & Callout Graphics',
        desc: 'Highlight important frameworks, formulas, and links with clean animated overlays.',
        icon: 'Sparkles'
      },
      {
        title: 'LMS Standard Exports',
        desc: 'Optimized file sizes for instant student streaming without buffering.',
        icon: 'Globe'
      }
    ],
    processSteps: [
      { step: '01', title: 'Module Upload', desc: 'Upload raw lecture recordings and slides.' },
      { step: '02', title: 'Educational Editing', desc: 'We clean audio, insert slides, add key takeaway graphics, and create chapters.' },
      { step: '03', title: 'Upload to LMS', desc: 'Import directly to Skool, Teachable, or custom student portal.' }
    ]
  },
  {
    id: 's-corporate-keynotes',
    slug: 'corporate-keynotes-event-recap',
    title: 'Corporate Keynotes & Event Sizzle Reels',
    category: 'Video Editing',
    badge: 'Enterprise Grade',
    turnaround: '48 Hours',
    iconName: 'Building2',
    youtubeId: 'L_LUpnjgPso',
    shortDesc: 'High-energy event highlight reels, conference keynote video edits, investor presentation polish, and executive interview cuts.',
    fullDesc: 'Capture the energy of live conferences, product reveals, and corporate summits with cinematic highlight videos that elevate brand authority.',
    metrics: 'Top Choice for Tech Expos',
    keyDeliverables: [
      '2-Minute High-Energy Event Sizzle Reel',
      'Full Keynote Presentation Edit (16:9)',
      'Executive Interview & Soundbite Clips',
      'Branded Event Graphic Lower Thirds',
      'Social Highlight Teaser Videos'
    ],
    featuresList: [
      {
        title: 'Cinematic Rhythm & Music Build',
        desc: 'Sync attendee reactions, stage lighting, and keynote quotes to custom audio beats.',
        icon: 'Film'
      },
      {
        title: 'Executive Branding',
        desc: 'Apply corporate brand typography, sponsor logo overlays, and lower third titles.',
        icon: 'Shield'
      },
      {
        title: 'Speed Ramp & B-Roll Polish',
        desc: 'Dynamic slow-motion and speed ramps capturing crowd energy and venue atmosphere.',
        icon: 'Zap'
      },
      {
        title: 'PR & Investor Package',
        desc: 'Deliverables tailored for media press kits, investor updates, and recruitment pages.',
        icon: 'Award'
      }
    ],
    processSteps: [
      { step: '01', title: 'Event Foot Transfer', desc: 'Upload raw camera crew drives or cloud footage.' },
      { step: '02', title: 'Story Sizzle Crafting', desc: 'Our team edits high-energy sizzle reels + full session recordings.' },
      { step: '03', title: 'Global Press Distribution', desc: 'Export broadcast-ready 4K files.' }
    ]
  },
  {
    id: 's-3d-motion-vfx',
    slug: '3d-motion-graphics-vfx',
    title: '3D Motion Graphics, VFX & Logo Stings',
    category: 'Video Editing',
    badge: 'After Effects & Cinema4D',
    turnaround: '48 - 72 Hours',
    iconName: 'Sparkles',
    youtubeId: 'ScMzIvxBSi4',
    shortDesc: 'Custom 2D/3D After Effects animations, kinetic typography, 3D product render integration, logo stings, and visual effects tracking.',
    fullDesc: 'Elevate your video production quality with custom motion graphics that make your brand look like a Fortune 500 powerhouse.',
    metrics: '+240% Engagement Lift',
    keyDeliverables: [
      '3D Product Render & Explainer Animation',
      'Custom Animated Logo Intro/Outro Sting',
      'Kinetic 3D Typography & Callouts',
      'VFX Motion Tracking & Screen Replacement',
      'Transparent Overlay Assets (MOV/ProRes)'
    ],
    featuresList: [
      {
        title: '3D Product Rendering',
        desc: 'Bring CAD or 3D models to life with realistic lighting and exploded view animations.',
        icon: 'Box'
      },
      {
        title: 'Screen Replacement & Tracking',
        desc: 'Seamlessly replace phone/laptop screens in live action footage with app mockups.',
        icon: 'Smartphone'
      },
      {
        title: 'Kinetic 3D Text Effects',
        desc: 'Stylized 3D title graphics that fly through scene environments.',
        icon: 'PenTool'
      },
      {
        title: 'Alpha Channel Overlays',
        desc: 'Receive reusable motion assets with transparent backgrounds.',
        icon: 'Layers'
      }
    ],
    processSteps: [
      { step: '01', title: 'Design Brief & Storyboard', desc: 'Share reference animations, logos, or 3D assets.' },
      { step: '02', title: '3D Render & Keyframing', desc: 'Our senior motion designers render and animate in AE/Cinema4D.' },
      { step: '03', title: 'Master Composite', desc: 'Composite into your main video or receive standalone transparent assets.' }
    ]
  },
  {
    id: 's-youtube-thumbnails',
    slug: 'high-ctr-youtube-thumbnails',
    title: 'High-CTR YouTube Thumbnails & A/B Testing Packs',
    category: 'Design',
    badge: 'CTR Engine',
    turnaround: '12 - 24 Hours',
    iconName: 'Palette',
    youtubeId: 'Ke90Tje7VS0',
    shortDesc: 'Psychology-backed thumbnail designs with high-contrast typography, face retouching, and 3 A/B test variations per upload.',
    fullDesc: 'Double your YouTube click-through rates with custom thumbnails engineered by top YouTube thumbnail designers who study click psychology.',
    metrics: '21.4% Avg Click-Through Rate',
    keyDeliverables: [
      '3 A/B Test Variations per Video',
      'High-Resolution 1920x1080 JPG/PNG',
      'Face Expression Cutout & Lighting Retouch',
      'Custom 3D Typography & Focal Point Design',
      'Editable Photoshop (PSD) Source Files'
    ],
    featuresList: [
      {
        title: 'Click Psychology & Contrast',
        desc: 'Optimized visual hierarchy and color separation so thumbnails pop on mobile feeds.',
        icon: 'Target'
      },
      {
        title: 'Face Cutout & Studio Lighting',
        desc: 'Enhance facial expressions, add rim lights, and boost emotional impact.',
        icon: 'Sparkles'
      },
      {
        title: 'A/B Test Variations',
        desc: 'Get 3 variations with different text hooks or color schemes to test in YouTube Studio.',
        icon: 'LayoutGrid'
      },
      {
        title: 'Express 12h Delivery',
        desc: 'Get thumbnails delivered before your scheduled video upload time.',
        icon: 'Clock'
      }
    ],
    processSteps: [
      { step: '01', title: 'Send Title & Raw Photos', desc: 'Upload headshots and video title idea.' },
      { step: '02', title: 'Design Execution', desc: 'We craft 3 high-CTR thumbnail options in 12-24 hours.' },
      { step: '03', title: 'Upload & Test', desc: 'Plug into YouTube A/B testing tool and watch CTR soar.' }
    ]
  },
  {
    id: 's-ai-avatar-dubbing',
    slug: 'ai-avatar-dubbing-localization',
    title: 'AI Avatar, Multilingual Dubbing & Voice Polish',
    category: 'Video Editing',
    badge: 'Global Scale',
    turnaround: '24 Hours',
    iconName: 'Globe',
    youtubeId: '09R8_2nJtjg',
    shortDesc: 'AI voiceover cleanup, lip-sync alignment, multilingual voice dubbing into 20+ languages, and SRT subtitle localization.',
    fullDesc: 'Expand your video reach into global international markets with AI-assisted dubbing, voice synthesis, and frame-accurate lip alignment.',
    metrics: 'Reach 20+ International Markets',
    keyDeliverables: [
      'Multilingual Dubbed Video Tracks (Spanish, German, French, etc.)',
      'AI Lip-Sync Frame Alignment',
      'Studio Audio Level Matching & De-Essing',
      'Localized Subtitle Files (SRT/VTT)',
      'Synthetic Voiceover Tone Correction'
    ],
    featuresList: [
      {
        title: 'Voice Clone & Pitch Matching',
        desc: 'Maintain your natural voice timbre across translated video audio tracks.',
        icon: 'Volume2'
      },
      {
        title: 'AI Lip Sync Realignment',
        desc: 'Adjust speaker mouth movements to match translated audio cadence.',
        icon: 'Film'
      },
      {
        title: 'Localized Captions (SRT/VTT)',
        desc: 'Accurate native language subtitle files ready for YouTube & Meta closed captioning.',
        icon: 'Subtitles'
      },
      {
        title: 'Multicultural On-Screen Text',
        desc: 'Translate on-screen graphics, lower thirds, and callout text.',
        icon: 'Globe'
      }
    ],
    processSteps: [
      { step: '01', title: 'Original Master Upload', desc: 'Send your finished English video file.' },
      { step: '02', title: 'Translation & Voice Sync', desc: 'AI model generates localized audio tracks; human editor verifies accuracy.' },
      { step: '03', title: 'Global Channel Launch', desc: 'Receive multi-language video masters ready for global upload.' }
    ]
  }
];
