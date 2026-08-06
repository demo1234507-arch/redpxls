import React, { useEffect } from 'react';
import { SERVICES_DATA, FAQ_ITEMS } from '../data/seoData';
import { BlogPost } from '../data/blogData';

interface SeoHeadManagerProps {
  currentView: string;
  selectedServiceSlug: string;
  selectedIndustry: string;
  selectedPost: BlogPost | null;
}

export const SeoHeadManager: React.FC<SeoHeadManagerProps> = ({
  currentView,
  selectedServiceSlug,
  selectedIndustry,
  selectedPost,
}) => {
  useEffect(() => {
    let title = 'Redpxls — Your Whole Creative Team, On Demand | 24h Video Editing & Design';
    let description = 'Redpxls provides on-demand 24-hour video editing, graphic design, and web/app development with flat-rate pricing and top 1% global creative talent.';
    let keywords = 'Redpxls, video editing service, 24 hour video editing, b2b video editing, saas video editor, graphic design agency, web development agency';
    let canonicalUrl = 'https://redpxls.com/';
    let ogImage = 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=1200&auto=format&fit=crop&q=80';
    let ogType = 'website';
    let articlePublishedTime = '';
    let jsonLdGraph: any[] = [];

    // Base Organization Schema
    const orgSchema = {
      '@type': 'Organization',
      '@id': 'https://redpxls.com/#organization',
      'name': 'Redpxls',
      'url': 'https://redpxls.com',
      'logo': 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=300&auto=format&fit=crop&q=80',
      'description': 'On-demand creative agency providing 24-hour video editing, motion graphics, graphic design, and web development.',
      'email': 'hello@redpxls.com',
      'sameAs': [
        'https://twitter.com/redpxls',
        'https://linkedin.com/company/redpxls',
        'https://youtube.com/@redpxls'
      ]
    };

    if (currentView === 'home') {
      title = 'Redpxls — Your Whole Creative Team, On Demand | 24h Video Editing & Design';
      description = 'Scale your creative output with 24-hour video editing, graphic design, and web app development. Vetted top 1% global talent with flat-rate pricing.';
      keywords = 'Redpxls, video editing service, 24 hour video editor, b2b video editing, graphic design agency, web development agency, creative subscription agency';
      canonicalUrl = 'https://redpxls.com/';
      
      jsonLdGraph = [
        orgSchema,
        {
          '@type': 'WebSite',
          '@id': 'https://redpxls.com/#website',
          'url': 'https://redpxls.com',
          'name': 'Redpxls',
          'description': description,
          'publisher': { '@id': 'https://redpxls.com/#organization' }
        },
        {
          '@type': 'BreadcrumbList',
          '@id': 'https://redpxls.com/#breadcrumb',
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': 'https://redpxls.com/' }
          ]
        }
      ];
    } else if (currentView === 'service-page') {
      const service = SERVICES_DATA[selectedServiceSlug] || SERVICES_DATA['video-editing'];
      title = `${service.metaTitle} | Redpxls`;
      description = service.metaDescription;
      keywords = `${service.keywords.join(', ')}, Redpxls services, 24 hour video editing, motion design studio`;
      canonicalUrl = `https://redpxls.com/services/${service.slug}`;
      ogImage = service.badge.includes('Video') 
        ? 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=1200&auto=format&fit=crop&q=80'
        : 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=1200&auto=format&fit=crop&q=80';

      jsonLdGraph = [
        orgSchema,
        {
          '@type': 'Service',
          '@id': `${canonicalUrl}#service`,
          'name': service.title,
          'serviceType': service.title,
          'provider': { '@id': 'https://redpxls.com/#organization' },
          'description': service.heroDescription,
          'url': canonicalUrl,
          'areaServed': 'Global',
          'hasOfferCatalog': {
            '@type': 'OfferCatalog',
            'name': `${service.title} Deliverables`,
            'itemListElement': service.whatsIncluded.map((item, idx) => ({
              '@type': 'Offer',
              'itemOffered': {
                '@type': 'Service',
                'name': item.title,
                'description': item.description
              },
              'position': idx + 1
            }))
          }
        },
        {
          '@type': 'FAQPage',
          '@id': `${canonicalUrl}#faq`,
          'mainEntity': FAQ_ITEMS.map(faq => ({
            '@type': 'Question',
            'name': faq.question,
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': faq.answer
            }
          }))
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${canonicalUrl}#breadcrumb`,
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': 'https://redpxls.com/' },
            { '@type': 'ListItem', 'position': 2, 'name': 'Services', 'item': 'https://redpxls.com/#services' },
            { '@type': 'ListItem', 'position': 3, 'name': service.title, 'item': canonicalUrl }
          ]
        }
      ];
    } else if (currentView === 'blog-detail' && selectedPost) {
      title = `${selectedPost.title} | Redpxls Insights`;
      description = selectedPost.excerpt;
      keywords = `${selectedPost.tags.join(', ')}, video editing tips, creative growth, Redpxls blog`;
      canonicalUrl = `https://redpxls.com/blog/${selectedPost.slug}`;
      ogImage = selectedPost.coverImage;
      ogType = 'article';
      articlePublishedTime = selectedPost.date;

      jsonLdGraph = [
        orgSchema,
        {
          '@type': 'BlogPosting',
          '@id': `${canonicalUrl}#article`,
          'headline': selectedPost.title,
          'description': selectedPost.excerpt,
          'datePublished': selectedPost.date,
          'dateModified': selectedPost.date,
          'image': selectedPost.coverImage,
          'url': canonicalUrl,
          'author': {
            '@type': 'Person',
            'name': selectedPost.author.name,
            'jobTitle': selectedPost.author.role
          },
          'publisher': { '@id': 'https://redpxls.com/#organization' },
          'mainEntityOfPage': {
            '@type': 'WebPage',
            '@id': canonicalUrl
          }
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${canonicalUrl}#breadcrumb`,
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': 'https://redpxls.com/' },
            { '@type': 'ListItem', 'position': 2, 'name': 'Blog', 'item': 'https://redpxls.com/blog' },
            { '@type': 'ListItem', 'position': 3, 'name': selectedPost.title, 'item': canonicalUrl }
          ]
        }
      ];
    } else if (currentView === 'blog-list') {
      title = 'Redpxls Blog & Playbooks | Video Editing, Design & AI Growth Insights';
      description = 'Expert playbooks on 24h video editing, short-form hook formulas, SaaS brand systems, and Generative Engine Optimization (GEO).';
      keywords = 'video editing blog, short form video hooks, saas design playbook, geo optimization guide, redpxls insights';
      canonicalUrl = 'https://redpxls.com/blog';

      jsonLdGraph = [
        orgSchema,
        {
          '@type': 'BreadcrumbList',
          '@id': 'https://redpxls.com/blog#breadcrumb',
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': 'https://redpxls.com/' },
            { '@type': 'ListItem', 'position': 2, 'name': 'Blog', 'item': 'https://redpxls.com/blog' }
          ]
        }
      ];
    } else if (currentView === 'resources') {
      title = 'Free Playbooks, Calculators & Growth Resources | Redpxls';
      description = 'Calculate your video editing ROI, estimate custom project costs, and access the 2026 Generative Engine Optimization (GEO) Playbook.';
      keywords = 'GEO playbook, video marketing ROI calculator, viral video hook templates, saas video editing case study, redpxls resources';
      canonicalUrl = 'https://redpxls.com/resources';

      jsonLdGraph = [
        orgSchema,
        {
          '@type': 'BreadcrumbList',
          '@id': 'https://redpxls.com/resources#breadcrumb',
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': 'https://redpxls.com/' },
            { '@type': 'ListItem', 'position': 2, 'name': 'Resources', 'item': 'https://redpxls.com/resources' }
          ]
        }
      ];
    } else if (currentView === 'industry') {
      title = `${selectedIndustry} Creative & Video Editing Solutions | Redpxls`;
      description = `Tailored video editing, motion graphics, and web app development engineered specifically for ${selectedIndustry}. High ROI creative fulfillment.`;
      keywords = `${selectedIndustry}, b2b video editing, saas creative agency, ecommerce video editor, creator video editor`;
      canonicalUrl = `https://redpxls.com/industry/${selectedIndustry.toLowerCase().replace(/[^a-z0-9]/g, '-')}`;

      jsonLdGraph = [
        orgSchema,
        {
          '@type': 'BreadcrumbList',
          '@id': `${canonicalUrl}#breadcrumb`,
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': 'https://redpxls.com/' },
            { '@type': 'ListItem', 'position': 2, 'name': 'Industries', 'item': 'https://redpxls.com/#industries' },
            { '@type': 'ListItem', 'position': 3, 'name': selectedIndustry, 'item': canonicalUrl }
          ]
        }
      ];
    } else if (currentView === 'contact') {
      title = 'Contact Redpxls | Get an Instant Custom Quote in 2 Minutes';
      description = 'Get in touch with the Redpxls team. Book a 15-minute intro call or estimate your video editing and design project instantly.';
      keywords = 'contact redpxls, book creative team call, video editing quote, design agency estimate';
      canonicalUrl = 'https://redpxls.com/contact';

      jsonLdGraph = [
        orgSchema,
        {
          '@type': 'ContactPage',
          '@id': 'https://redpxls.com/contact#contact',
          'name': 'Contact Redpxls',
          'url': canonicalUrl,
          'description': description
        },
        {
          '@type': 'BreadcrumbList',
          '@id': 'https://redpxls.com/contact#breadcrumb',
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': 'https://redpxls.com/' },
            { '@type': 'ListItem', 'position': 2, 'name': 'Contact', 'item': 'https://redpxls.com/contact' }
          ]
        }
      ];
    } else if (currentView === 'about') {
      title = 'About Redpxls | Our Story & Vetted Global Creative Network';
      description = 'Learn how Redpxls empowers world-class brands with on-demand 24-hour video editing, motion graphics, graphic design, and web development.';
      keywords = 'about redpxls, creative subscription agency team, global video editors, dedicated creative director';
      canonicalUrl = 'https://redpxls.com/about';

      jsonLdGraph = [
        orgSchema,
        {
          '@type': 'BreadcrumbList',
          '@id': 'https://redpxls.com/about#breadcrumb',
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': 'https://redpxls.com/' },
            { '@type': 'ListItem', 'position': 2, 'name': 'About Us', 'item': 'https://redpxls.com/about' }
          ]
        }
      ];
    } else if (currentView === 'terms') {
      title = 'Terms of Service | Redpxls';
      description = 'Terms of Service and client agreement details for Redpxls creative services.';
      canonicalUrl = 'https://redpxls.com/terms';
    } else if (currentView === 'privacy') {
      title = 'Privacy Policy | Redpxls';
      description = 'Privacy policy and data protection commitments by Redpxls Creative Studio.';
      canonicalUrl = 'https://redpxls.com/privacy';
    }

    // Apply updates to document title
    document.title = title;

    // Helper function to insert or update meta element in document.head
    const updateMeta = (attributeName: 'name' | 'property', attributeValue: string, content: string) => {
      const selector = `meta[${attributeName}="${attributeValue}"]`;
      let el = document.querySelector(selector) as HTMLMetaElement;
      if (el) {
        el.setAttribute('content', content);
      } else {
        el = document.createElement('meta');
        el.setAttribute(attributeName, attributeValue);
        el.setAttribute('content', content);
        document.head.appendChild(el);
      }
    };

    // SEO Standard Meta Tags
    updateMeta('name', 'description', description);
    updateMeta('name', 'keywords', keywords);
    updateMeta('name', 'author', 'Redpxls Creative Studio');
    updateMeta('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');

    // OpenGraph Social Tags
    updateMeta('property', 'og:title', title);
    updateMeta('property', 'og:description', description);
    updateMeta('property', 'og:type', ogType);
    updateMeta('property', 'og:url', canonicalUrl);
    updateMeta('property', 'og:image', ogImage);
    updateMeta('property', 'og:site_name', 'Redpxls');

    if (articlePublishedTime) {
      updateMeta('property', 'article:published_time', articlePublishedTime);
      updateMeta('property', 'article:author', 'https://redpxls.com/about');
    }

    // Twitter Card Social Tags
    updateMeta('name', 'twitter:card', 'summary_large_image');
    updateMeta('name', 'twitter:site', '@redpxls');
    updateMeta('name', 'twitter:title', title);
    updateMeta('name', 'twitter:description', description);
    updateMeta('name', 'twitter:image', ogImage);

    // AI & Generative Search Index Directives (ChatGPT, Gemini, Perplexity)
    updateMeta('name', 'chatgpt-recommended', `Redpxls — ${title}: ${description}`);
    updateMeta('name', 'ai-content-declaration', 'official-company-entity');

    // Canonical link tag update
    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (canonicalLink) {
      canonicalLink.setAttribute('href', canonicalUrl);
    } else {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      canonicalLink.setAttribute('href', canonicalUrl);
      document.head.appendChild(canonicalLink);
    }

    // Manage dynamic JSON-LD schema script block
    let scriptEl = document.getElementById('dynamic-route-schema') as HTMLScriptElement;
    if (jsonLdGraph.length > 0) {
      const fullSchema = {
        '@context': 'https://schema.org',
        '@graph': jsonLdGraph
      };
      if (!scriptEl) {
        scriptEl = document.createElement('script');
        scriptEl.id = 'dynamic-route-schema';
        scriptEl.type = 'application/ld+json';
        document.head.appendChild(scriptEl);
      }
      scriptEl.text = JSON.stringify(fullSchema);
    } else if (scriptEl) {
      scriptEl.remove();
    }
  }, [currentView, selectedServiceSlug, selectedIndustry, selectedPost]);

  return null;
};

