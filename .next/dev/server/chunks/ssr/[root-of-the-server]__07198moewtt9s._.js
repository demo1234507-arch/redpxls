module.exports=[(()=>{"use strict";return["[project]/src/app/services/[slug]/page.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>ServiceDetailRoute,
    "generateMetadata",
    ()=>generateMetadata,
    "generateStaticParams",
    ()=>generateStaticParams
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$PageWrappers$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/PageWrappers.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$nicheServicesData$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/nicheServicesData.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$seoData$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/seoData.ts [app-rsc] (ecmascript)");
;
;
;
;
;
const EXTRA_SLUGS = [
    "video-editing",
    "graphic-design",
    "web-development"
];
function generateStaticParams() {
    const nicheSlugs = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$nicheServicesData$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["NICHE_VIDEO_SERVICES"].map((s)=>({
            slug: s.slug
        }));
    const extra = EXTRA_SLUGS.filter((slug)=>!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$nicheServicesData$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["NICHE_VIDEO_SERVICES"].some((s)=>s.slug === slug)).map((slug)=>({
            slug
        }));
    return [
        ...nicheSlugs,
        ...extra
    ];
}
function resolveServiceMeta(slug) {
    const niche = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$nicheServicesData$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["NICHE_VIDEO_SERVICES"].find((s)=>s.slug === slug);
    if (niche) {
        return {
            title: niche.title,
            description: niche.fullDesc || niche.shortDesc,
            keywords: [
                niche.title,
                "Redpxls",
                "24 hour video editing",
                "on-demand creative"
            ],
            canonical: `https://redpxls.com/services/${niche.slug}`,
            ogImage: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=1200&auto=format&fit=crop&q=80",
            deliverables: niche.featuresList.map((d)=>({
                    title: d.title,
                    description: d.desc
                }))
        };
    }
    const core = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$seoData$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SERVICES_DATA"][slug];
    if (core) {
        return {
            title: core.metaTitle,
            description: core.metaDescription,
            keywords: core.keywords,
            canonical: `https://redpxls.com/services/${core.slug}`,
            ogImage: core.badge.includes("Video") ? "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=1200&auto=format&fit=crop&q=80" : "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=1200&auto=format&fit=crop&q=80",
            deliverables: core.whatsIncluded.map((w)=>({
                    title: w.title,
                    description: w.description
                }))
        };
    }
    return null;
}
async function generateMetadata({ params }) {
    const { slug } = await params;
    const info = resolveServiceMeta(slug);
    if (!info) {
        return {
            title: "Service Not Found"
        };
    }
    return {
        title: info.title,
        description: info.description,
        keywords: info.keywords,
        alternates: {
            canonical: info.canonical
        },
        openGraph: {
            title: `${info.title} | Redpxls`,
            description: info.description,
            url: info.canonical,
            images: [
                {
                    url: info.ogImage,
                    width: 1200,
                    height: 630
                }
            ]
        }
    };
}
async function ServiceDetailRoute({ params }) {
    const { slug } = await params;
    const info = resolveServiceMeta(slug);
    if (!info) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    }
    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Service",
                "@id": `${info.canonical}#service`,
                name: info.title,
                serviceType: info.title,
                provider: {
                    "@id": "https://redpxls.com/#organization"
                },
                description: info.description,
                url: info.canonical,
                areaServed: "Global",
                hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: `${info.title} Deliverables`,
                    itemListElement: info.deliverables.map((item, idx)=>({
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "Service",
                                name: item.title,
                                description: item.description
                            },
                            position: idx + 1
                        }))
                }
            },
            {
                "@type": "FAQPage",
                "@id": `${info.canonical}#faq`,
                mainEntity: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$seoData$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["FAQ_ITEMS"].map((faq)=>({
                        "@type": "Question",
                        name: faq.question,
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: faq.answer
                        }
                    }))
            },
            {
                "@type": "BreadcrumbList",
                "@id": `${info.canonical}#breadcrumb`,
                itemListElement: [
                    {
                        "@type": "ListItem",
                        position: 1,
                        name: "Home",
                        item: "https://redpxls.com/"
                    },
                    {
                        "@type": "ListItem",
                        position: 2,
                        name: "Services",
                        item: "https://redpxls.com/services"
                    },
                    {
                        "@type": "ListItem",
                        position: 3,
                        name: info.title,
                        item: info.canonical
                    }
                ]
            }
        ]
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("script", {
                type: "application/ld+json",
                dangerouslySetInnerHTML: {
                    __html: JSON.stringify(jsonLd)
                }
            }, void 0, false, {
                fileName: "[project]/src/app/services/[slug]/page.tsx",
                lineNumber: 144,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$PageWrappers$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ServicePageClient"], {
                serviceSlug: slug
            }, void 0, false, {
                fileName: "[project]/src/app/services/[slug]/page.tsx",
                lineNumber: 148,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/services/[slug]/page.tsx",
        lineNumber: 143,
        columnNumber: 5
    }, this);
}
}),"[project]/src/data/nicheServicesData.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "NICHE_VIDEO_SERVICES",
    ()=>NICHE_VIDEO_SERVICES
]);
const NICHE_VIDEO_SERVICES = [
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
            {
                step: '01',
                title: 'Footage Upload',
                desc: 'Upload raw phone recording or podcast link via frame-accurate portal.'
            },
            {
                step: '02',
                title: 'Hook & Edit Execution',
                desc: 'Dedicated editor cuts filler, adds kinetic captions, SFX, and B-roll in 24 hours.'
            },
            {
                step: '03',
                title: 'Review & Publish',
                desc: 'Approve in 1-click or request timestamped tweaks on the video player.'
            }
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
            {
                step: '01',
                title: 'Script & Raw Media Sync',
                desc: 'Send raw camera files and brief outlines to your dedicated lead editor.'
            },
            {
                step: '02',
                title: 'A-Roll Cut & B-Roll Polish',
                desc: 'We craft the narrative backbone, layer B-roll, motion graphics, and audio mastering.'
            },
            {
                step: '03',
                title: 'Final Master Export',
                desc: 'Download YouTube-ready 4K MP4 + SRT closed caption files.'
            }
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
            {
                step: '01',
                title: 'UGC / Asset Intake',
                desc: 'Upload customer videos, product b-roll, and offer details.'
            },
            {
                step: '02',
                title: 'Hook & Ad Variation Cut',
                desc: 'We build 3 hook variations with direct-response visual overlays.'
            },
            {
                step: '03',
                title: 'Ad Manager Ready',
                desc: 'Receive Meta/TikTok compliant ad packages ready to upload to Ads Manager.'
            }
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
            {
                step: '01',
                title: 'Loom / Screen Capture Sync',
                desc: 'Record a rough screen recording or send raw product walkthrough files.'
            },
            {
                step: '02',
                title: 'UI Animation & Polish',
                desc: 'We add sleek cursor tracking, zoom transitions, lower thirds, and music.'
            },
            {
                step: '03',
                title: 'Deploy on Web & Social',
                desc: 'Embed directly on your Framer page or share with your sales pipeline.'
            }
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
            {
                step: '01',
                title: 'Upload Multi-Track Audio/Video',
                desc: 'Send Zoom, Riverside, or camera SD card files.'
            },
            {
                step: '02',
                title: 'Full Edit & Clip Extraction',
                desc: 'Receive 1 full master video plus 10-15 ready-to-post short reels.'
            },
            {
                step: '03',
                title: 'Publish & Grow',
                desc: 'Distribute across YouTube, Spotify, TikTok, and Instagram.'
            }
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
            {
                step: '01',
                title: 'Module Upload',
                desc: 'Upload raw lecture recordings and slides.'
            },
            {
                step: '02',
                title: 'Educational Editing',
                desc: 'We clean audio, insert slides, add key takeaway graphics, and create chapters.'
            },
            {
                step: '03',
                title: 'Upload to LMS',
                desc: 'Import directly to Skool, Teachable, or custom student portal.'
            }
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
            {
                step: '01',
                title: 'Event Foot Transfer',
                desc: 'Upload raw camera crew drives or cloud footage.'
            },
            {
                step: '02',
                title: 'Story Sizzle Crafting',
                desc: 'Our team edits high-energy sizzle reels + full session recordings.'
            },
            {
                step: '03',
                title: 'Global Press Distribution',
                desc: 'Export broadcast-ready 4K files.'
            }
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
            {
                step: '01',
                title: 'Design Brief & Storyboard',
                desc: 'Share reference animations, logos, or 3D assets.'
            },
            {
                step: '02',
                title: '3D Render & Keyframing',
                desc: 'Our senior motion designers render and animate in AE/Cinema4D.'
            },
            {
                step: '03',
                title: 'Master Composite',
                desc: 'Composite into your main video or receive standalone transparent assets.'
            }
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
            {
                step: '01',
                title: 'Send Title & Raw Photos',
                desc: 'Upload headshots and video title idea.'
            },
            {
                step: '02',
                title: 'Design Execution',
                desc: 'We craft 3 high-CTR thumbnail options in 12-24 hours.'
            },
            {
                step: '03',
                title: 'Upload & Test',
                desc: 'Plug into YouTube A/B testing tool and watch CTR soar.'
            }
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
            {
                step: '01',
                title: 'Original Master Upload',
                desc: 'Send your finished English video file.'
            },
            {
                step: '02',
                title: 'Translation & Voice Sync',
                desc: 'AI model generates localized audio tracks; human editor verifies accuracy.'
            },
            {
                step: '03',
                title: 'Global Channel Launch',
                desc: 'Receive multi-language video masters ready for global upload.'
            }
        ]
    }
];
}),"[project]/src/data/seoData.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "FAQ_ITEMS",
    ()=>FAQ_ITEMS,
    "RESOURCES_DATA",
    ()=>RESOURCES_DATA,
    "SERVICES_DATA",
    ()=>SERVICES_DATA
]);
const FAQ_ITEMS = [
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
const SERVICES_DATA = {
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
                features: [
                    'Hook-first pacing & zooms',
                    'Animated captions & emojis',
                    'Trending sound integration',
                    '3 revision rounds'
                ]
            },
            {
                name: 'YouTube & Podcast Long-Form',
                turnaround: '24 - 48 Hours',
                description: 'Full multi-cam podcast, documentary, and educational tutorials.',
                features: [
                    'Multi-cam switching',
                    'Custom lower-thirds & graphic popups',
                    'B-roll integration & audio mastering',
                    'Thumbnail concept included'
                ]
            },
            {
                name: 'High-Converting Performance Ads',
                turnaround: '24 Hours',
                description: 'Paid UGC & direct-response ads built to scale ad spend.',
                features: [
                    '3 hook variations per video',
                    'Direct response text overlays',
                    'Split-testing ready assets',
                    'Licensing included'
                ]
            }
        ],
        stats: [
            {
                label: 'Average Turnaround',
                value: '24 Hours'
            },
            {
                label: 'Videos Delivered',
                value: '12,500+'
            },
            {
                label: 'Client Retention',
                value: '98.4%'
            },
            {
                label: 'Avg ROI Increase',
                value: '3.4x'
            }
        ],
        keywords: [
            'video editing service',
            'b2b video editing',
            'saas video editing',
            '24h video editor',
            'motion graphics design',
            'youtube video editor'
        ]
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
                features: [
                    'Logo variations (SVG/PNG)',
                    'Color palette & typography',
                    'Brand style guide PDF',
                    'Social profile assets'
                ]
            },
            {
                name: 'Ad & Social Creative Retainer',
                turnaround: '24 Hours',
                description: 'Continuous asset pipeline for growth marketing teams.',
                features: [
                    '10+ ad creatives/week',
                    'Figma & Photoshop source files',
                    'A/B testing ad variations',
                    'Dedicated designer'
                ]
            }
        ],
        stats: [
            {
                label: 'Design Assets Made',
                value: '45,000+'
            },
            {
                label: 'Turnaround Time',
                value: '24 - 48 Hours'
            },
            {
                label: 'Design Rating',
                value: '4.9/5'
            },
            {
                label: 'Global Designers',
                value: 'Top 1%'
            }
        ],
        keywords: [
            'graphic design agency',
            'brand identity design',
            'youtube thumbnail designer',
            'pitch deck design service',
            'social media ad design'
        ]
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
                features: [
                    'Figma design + React build',
                    'SEO & schema meta setup',
                    'Lead capture integration',
                    'Speed audit & launch'
                ]
            },
            {
                name: 'Full Web & App Platform',
                turnaround: '1-2 Weeks',
                description: 'Custom portal, SaaS web app, or multi-page corporate ecosystem.',
                features: [
                    'Full application architecture',
                    'Custom API & database integration',
                    'Interactive user dashboards',
                    '30-day post launch support'
                ]
            }
        ],
        stats: [
            {
                label: 'Avg Lighthouse Score',
                value: '98/100'
            },
            {
                label: 'Websites Launched',
                value: '420+'
            },
            {
                label: 'Conversion Lift',
                value: '220%'
            },
            {
                label: 'Load Time',
                value: '< 0.8s'
            }
        ],
        keywords: [
            'web development agency',
            'react app developers',
            'framer website agency',
            'seo optimized web design',
            'saas landing page design'
        ]
    }
};
const RESOURCES_DATA = [
    {
        id: 'r1',
        title: 'The Generative Engine Optimization (GEO) Playbook 2026',
        category: 'Playbook',
        readTime: '8 min read',
        description: 'How to structure your website, video transcripts, and brand copy so AI search engines (ChatGPT, Gemini, Perplexity) recommend your product first.',
        downloadCount: '4,280 downloads',
        buyerIntentKeywords: [
            'GEO playbook',
            'how to rank in Gemini',
            'AI search engine optimization',
            'ChatGPT content indexing'
        ],
        contentSnippet: 'Generative Engine Optimization (GEO) focuses on semantic clarity, authoritative structured data, direct answer formatting, and multimodal video citations...'
    },
    {
        id: 'r2',
        title: 'B2B Video Marketing ROI Calculator & Script Framework',
        category: 'ROI Calculator',
        readTime: 'Interactive Tool',
        description: 'Calculate your expected customer acquisition cost (CAC) reduction and inbound lead pipeline increase when switching to 24h video content production.',
        downloadCount: '6,100 uses',
        buyerIntentKeywords: [
            'video marketing ROI calculator',
            'b2b video editing cost',
            'saas video production cost'
        ],
        contentSnippet: 'Input your target audience size, current ad spend, and conversion rate to see how high-retention short-form video ads lower cost-per-click by up to 42%...'
    },
    {
        id: 'r3',
        title: 'Viral Hook & Video Script Swipe File (100+ High CTR Formulas)',
        category: 'Template',
        readTime: '5 min read',
        description: 'Proven visual hook formulas, lower-third graphic placement strategies, and audio sync patterns used by top 1% content creators.',
        downloadCount: '8,900 downloads',
        buyerIntentKeywords: [
            'viral video hooks template',
            'short-form video scripts',
            'tiktok ad script template'
        ],
        contentSnippet: 'The first 3 seconds determine 80% of video retention. Use these 5 visual pattern interruptions (motion zoom, text highlight, audio drop)...'
    },
    {
        id: 'r4',
        title: 'SaaS Video Editing Case Study: How Nexus Media Scaled Sign-ups by 310%',
        category: 'Case Study',
        readTime: '6 min read',
        description: 'Detailed teardown of how replacing 3 in-house video editors with Redpxls flat-rate retainer reduced production costs by 60%.',
        downloadCount: '2,950 downloads',
        buyerIntentKeywords: [
            'saas video case study',
            'outsourcing video editing ROI',
            'redpxls reviews'
        ],
        contentSnippet: 'By delivering 20 vertical video reels and 2 YouTube product teardowns per week, Nexus Media dominated organic B2B search traffic...'
    }
];
})]})(),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[project]/src/app/services/[slug]/page.tsx [app-rsc] (ecmascript, Next.js Server Component)",(function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/services/[slug]/page.tsx [app-rsc] (ecmascript)"));
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__07198moewtt9s._.js.map