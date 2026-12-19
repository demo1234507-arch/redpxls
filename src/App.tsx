
import React, { useState, useEffect, lazy, Suspense } from 'react';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AnimatedWaveLines } from './components/AnimatedWaveLines';
import { IntroVideoSection } from './components/IntroVideoSection';
import { LogoTicker } from './components/LogoTicker';
import { WorkGallery } from './components/WorkGallery';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { QuoteModal } from './components/QuoteModal';
import { LoginModal } from './components/LoginModal';
import { RedCursorTrail } from './components/RedCursorTrail';
import { SeoHeadManager } from './components/SeoHeadManager';
import { PageSkeletonLoader } from './components/PageSkeletonLoader';
import { BlogPost } from './data/blogData';

// Dedicated SEO Pages (Lazy Loaded)
const ServicePage = lazy(() =>
  import('./pages/ServicePage').then(m => ({ default: m.ServicePage }))
);
const ResourcesPage = lazy(() =>
  import('./pages/ResourcesPage').then(m => ({ default: m.ResourcesPage }))
);
const IndustryPage = lazy(() =>
  import('./pages/IndustryPage').then(m => ({ default: m.IndustryPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then(m => ({ default: m.ContactPage }))
);

// Dynamic Secondary Pages
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then(m => ({ default: m.AboutPage }))
);
const BlogListPage = lazy(() =>
  import('./pages/BlogListPage').then(m => ({ default: m.BlogListPage }))
);
const BlogDetailPage = lazy(() =>
  import('./pages/BlogDetailPage').then(m => ({ default: m.BlogDetailPage }))
);
const TermsPage = lazy(() =>
  import('./pages/TermsPage').then(m => ({ default: m.TermsPage }))
);
const PrivacyPage = lazy(() =>
  import('./pages/PrivacyPage').then(m => ({ default: m.PrivacyPage }))
);
const GlobalRegionsPage = lazy(() =>
  import('./pages/GlobalRegionsPage').then(m => ({ default: m.GlobalRegionsPage }))
);
const AgencyWhiteLabelPage = lazy(() =>
  import('./pages/AgencyWhiteLabelPage').then(m => ({ default: m.AgencyWhiteLabelPage }))
);
const CompareAlternativesPage = lazy(() =>
  import('./pages/CompareAlternativesPage').then(m => ({ default: m.CompareAlternativesPage }))
);
const CaseStudiesPage = lazy(() =>
  import('./pages/CaseStudiesPage').then(m => ({ default: m.CaseStudiesPage }))
);
const FreeToolsPage = lazy(() =>
  import('./pages/FreeToolsPage').then(m => ({ default: m.FreeToolsPage }))
);
const TrustSecurityPage = lazy(() =>
  import('./pages/TrustSecurityPage').then(m => ({ default: m.TrustSecurityPage }))
);
const CareersPartnersPage = lazy(() =>
  import('./pages/CareersPartnersPage').then(m => ({ default: m.CareersPartnersPage }))
);

export default function App() {
  const [currentView, setCurrentView] = useState<string>(() => {
    return window.location.pathname === '/contact' ? 'contact' : 'home';
  });

  const [selectedIndustry, setSelectedIndustry] = useState<string>('SaaS & Tech Startups');
  const [selectedServiceSlug, setSelectedServiceSlug] = useState<string>('video-editing');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Scroll to top whenever the page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView]);

  // Handle browser back and forward navigation
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;

      if (path === '/contact') {
        setCurrentView('contact');
      } else {
        setCurrentView('home');
      }
    };

    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);

    window.setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const handleStartNow = (email: string) => {
    setUserEmail(email);
    setIsQuoteOpen(true);
  };

  const handleNavSelect = (item: string) => {
    if (item === 'Login') {
      setIsLoginOpen(true);
      return;
    }

    if (item === 'Pricing Calculator' || item === 'Start Your Project') {
      setIsQuoteOpen(true);
      return;
    }

    // Home navigation
    if (item === 'home' || item === 'Home') {
      if (window.location.pathname !== '/') {
        window.history.pushState({}, '', '/');
      }

      setCurrentView('home');
      return;
    }

    // Services Slugs and Items Mapping
    if (
      item === 'short-form-viral-reels' ||
      item === 'youtube-longform-documentaries' ||
      item === 'dtc-ecommerce-video-ads' ||
      item === 'saas-b2b-product-demos' ||
      item === 'podcast-multicam-editing' ||
      item === 'course-masterclass-editing' ||
      item === 'corporate-keynotes-event-recap' ||
      item === '3d-motion-graphics-vfx' ||
      item === 'high-ctr-youtube-thumbnails' ||
      item === 'ai-avatar-dubbing-localization'
    ) {
      setSelectedServiceSlug(item);
      setCurrentView('service-page');
      showToast('Loaded Niche Video Editing Service Page');
      return;
    }

    if (
      item === 'Video Editing' ||
      item === 'Video Editing & Motion' ||
      item === 'Video Portfolio'
    ) {
      setSelectedServiceSlug('short-form-viral-reels');
      setCurrentView('service-page');
      showToast('Loaded Video Editing Services');
      return;
    }

    if (
      item === 'Design' ||
      item === 'Graphic Design & Brand' ||
      item === 'Design Gallery'
    ) {
      setSelectedServiceSlug('graphic-design');
      setCurrentView('service-page');
      showToast('Loaded Graphic Design & Brand Identity Page');
      return;
    }

    if (item === 'Web & Apps' || item === 'Web Case Studies') {
      setSelectedServiceSlug('web-development');
      setCurrentView('service-page');
      showToast('Loaded Web & Mobile App Development Page');
      return;
    }

    // Contact
    if (
      item === 'Contact' ||
      item === 'contact' ||
      item === 'Contact Us' ||
      item === 'Contact Sales & Team' ||
      item === 'Get In Touch' ||
      item === 'Support & Live Chat'
    ) {
      if (window.location.pathname !== '/contact') {
        window.history.pushState({}, '', '/contact');
      }

      setCurrentView('contact');
      showToast('Loaded Contact & Inquiry Page');
      return;
    }

    // About
    if (
      item === 'About' ||
      item === 'about' ||
      item === 'About Us' ||
      item === 'Our Story' ||
      item === 'Team' ||
      item === 'Company'
    ) {
      setCurrentView('about');
      showToast('Loaded About Redpxls Page');
      return;
    }

    // Blog
    if (
      item === 'Blog' ||
      item === 'blog' ||
      item === 'Blog & Playbooks' ||
      item === 'Blog & Creator Playbooks' ||
      item === 'Creator Guides'
    ) {
      setCurrentView('blog');
      showToast('Loaded Blog & Creator Playbooks');
      return;
    }

    // Terms
    if (
      item === 'Terms' ||
      item === 'terms' ||
      item === 'Terms of Service'
    ) {
      setCurrentView('terms');
      showToast('Loaded Terms of Service Page');
      return;
    }

    // Privacy
    if (
      item === 'Privacy' ||
      item === 'privacy' ||
      item === 'Privacy Policy'
    ) {
      setCurrentView('privacy');
      showToast('Loaded Privacy Policy Page');
      return;
    }

    // Global Regions
    if (
      item === 'Global Regions' ||
      item === 'global-regions' ||
      item === 'US, UK, Canada & EU Coverage'
    ) {
      setCurrentView('global-regions');
      showToast('Loaded Global Regions (US, UK, CA, EU) Hub');
      return;
    }

    // White-Label Partner
    if (
      item === 'White-Label Partner' ||
      item === 'white-label' ||
      item === 'White-Label Agency Program'
    ) {
      setCurrentView('white-label');
      showToast('Loaded White-Label Agency Partner Program');
      return;
    }

    // Compare Alternatives
    if (
      item === 'Compare Alternatives' ||
      item === 'compare' ||
      item === 'Why Redpxls vs In-House Hiring'
    ) {
      setCurrentView('compare-alternatives');
      showToast('Loaded Comparison & ROI Engine Page');
      return;
    }

    // Case Studies
    if (
      item === 'Case Studies' ||
      item === 'case-studies' ||
      item === 'Verified Client ROI & Case Studies' ||
      item === 'Client Results'
    ) {
      setCurrentView('case-studies');
      showToast('Loaded Verified Client Case Studies');
      return;
    }

    // Free Tools & Calculators
    if (
      item === 'Free Tools' ||
      item === 'free-tools' ||
      item === 'Video ROI & Cost Calculators' ||
      item === 'Calculators' ||
      item === 'Free Calculators'
    ) {
      setCurrentView('free-tools');
      showToast('Loaded Free Video Calculators & Tools');
      return;
    }

    // Trust, Security & Compliance
    if (
      item === 'Trust & Security' ||
      item === 'trust-security' ||
      item === 'Security & Compliance' ||
      item === 'Refund Policy' ||
      item === 'WCAG Accessibility'
    ) {
      setCurrentView('trust-security');
      showToast('Loaded Security, Compliance & Leadership Page');
      return;
    }

    // Careers & Open Roles
    if (
      item === 'Careers' ||
      item === 'careers' ||
      item === 'Open Roles & Hiring'
    ) {
      setCurrentView('careers');
      showToast('Loaded Careers & Global Hiring Page');
      return;
    }

    // Partners & Affiliate
    if (
      item === 'Partners' ||
      item === 'partners' ||
      item === 'Affiliate & Partner Network'
    ) {
      setCurrentView('partners');
      showToast('Loaded Partner & Affiliate Program');
      return;
    }

    // Resources & FAQ
    if (
      item === 'Resources' ||
      item === 'Creator & Brand Guides'
    ) {
      setCurrentView('resources');
      showToast('Loaded Inbound Lead Resources & Playbooks');
      return;
    }

    if (
      item === 'FAQ' ||
      item === 'Frequently Asked Questions'
    ) {
      setCurrentView('faq');
      showToast('Navigated to FAQ Section');
      return;
    }

    // Industries
    if (
      item === 'SaaS & Tech Startups' ||
      item === 'E-Commerce & DTC Brands' ||
      item === 'E-commerce & DTC Brands' ||
      item === 'YouTube & TikTok Creators' ||
      item === 'Agencies & Media Houses' ||
      item === 'Finance & FinTech' ||
      item === 'Finance, Crypto & FinTech' ||
      item === 'Real Estate & Luxury Property' ||
      item === 'Health, Fitness & Wellness' ||
      item === 'Education & Online Course Creators' ||
      item === 'Gaming, Esports & Entertainment'
    ) {
      setSelectedIndustry(item);
      setCurrentView('industry-page');
      showToast(`Loaded ${item} Industry Page`);
      return;
    }

    // Fallback navigation
    if (item === 'Services') {
      setSelectedServiceSlug('video-editing');
      setCurrentView('service-page');
    } else if (item === 'Work') {
      setCurrentView('home');

      window.setTimeout(() => {
        const el = document.getElementById('work-gallery');

        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else if (item === 'Industries') {
      setSelectedIndustry('SaaS & Tech Startups');
      setCurrentView('industry-page');
    } else {
      setCurrentView('home');
    }
  };

  return (
    <div className="min-h-screen bg-[#fef8f8] text-slate-900 flex flex-col font-['Overpass',sans-serif] selection:bg-red-600 selection:text-white relative overflow-x-hidden">
      {/* Dynamic SEO & GEO Head Manager */}
      <SeoHeadManager
        currentView={currentView}
        selectedServiceSlug={selectedServiceSlug}
        selectedIndustry={selectedIndustry}
        selectedPost={selectedPost}
      />

      {/* Red Cursor Trail Effect */}
      <RedCursorTrail />

      {/* Full-Bleed Top Background */}
      {currentView === 'home' && (
        <div className="absolute top-0 left-0 right-0 w-full h-[950px] pointer-events-none overflow-hidden z-0">
          <AnimatedWaveLines />
        </div>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white text-xs font-bold px-4 py-3 rounded-2xl shadow-2xl border border-slate-800 animate-in fade-in slide-in-from-bottom-2 duration-200">
          ✨ {toastMessage}
        </div>
      )}

      {/* Announcement Bar */}
      <div className="relative z-20">
        <AnnouncementBar onStartClick={() => setIsQuoteOpen(true)} />
      </div>

      {/* Navbar */}
      <div className="relative z-30">
        <Navbar
          onStartProject={() => setIsQuoteOpen(true)}
          onLoginClick={() => setIsLoginOpen(true)}
          onNavSelect={handleNavSelect}
        />
      </div>

      {/* Main Dynamic View Content */}
      <main className="flex-1 relative z-10">
        <Suspense
          fallback={
            <PageSkeletonLoader
              type={
                currentView === 'service-page'
                  ? 'service'
                  : currentView.startsWith('blog')
                  ? 'blog'
                  : currentView === 'industry-page'
                  ? 'industry'
                  : 'general'
              }
            />
          }
        >
          {currentView === 'home' && (
            <>
              <Hero onStartNow={handleStartNow} />
              <LogoTicker />
              <IntroVideoSection
                onStartProject={() => setIsQuoteOpen(true)}
              />

              <div id="work-gallery">
                <WorkGallery
                  onStartProject={() => setIsQuoteOpen(true)}
                />
              </div>

              <FaqSection
                onStartProject={() => setIsQuoteOpen(true)}
              />
            </>
          )}

          {currentView === 'service-page' && (
            <ServicePage
              serviceSlug={selectedServiceSlug}
              onStartProject={() => setIsQuoteOpen(true)}
              onNavSelect={handleNavSelect}
            />
          )}

          {currentView === 'resources' && (
            <ResourcesPage
              onStartProject={() => setIsQuoteOpen(true)}
              onNavSelect={handleNavSelect}
            />
          )}

          {currentView === 'industry-page' && (
            <IndustryPage
              industryName={selectedIndustry}
              onStartProject={() => setIsQuoteOpen(true)}
              onNavSelect={handleNavSelect}
            />
          )}

          {/* Contact Page */}
          {currentView === 'contact' && <ContactPage />}

          {currentView === 'about' && (
            <AboutPage
              onStartProject={() => setIsQuoteOpen(true)}
              onNavSelect={handleNavSelect}
            />
          )}

          {currentView === 'blog' && (
            <BlogListPage
              onSelectArticle={(post) => {
                setSelectedPost(post);
                setCurrentView('blog-detail');
              }}
              onStartProject={() => setIsQuoteOpen(true)}
            />
          )}

          {currentView === 'blog-detail' && selectedPost && (
            <BlogDetailPage
              article={selectedPost}
              onBack={() => setCurrentView('blog')}
              onSelectArticle={(post) => {
                setSelectedPost(post);
                setCurrentView('blog-detail');
              }}
              onStartProject={() => setIsQuoteOpen(true)}
            />
          )}

          {currentView === 'terms' && (
            <TermsPage
              onStartProject={() => setIsQuoteOpen(true)}
              onNavSelect={handleNavSelect}
            />
          )}

          {currentView === 'privacy' && (
            <PrivacyPage
              onStartProject={() => setIsQuoteOpen(true)}
              onNavSelect={handleNavSelect}
            />
          )}

          {currentView === 'global-regions' && (
            <GlobalRegionsPage
              onStartProject={() => setIsQuoteOpen(true)}
              onNavSelect={handleNavSelect}
            />
          )}

          {currentView === 'white-label' && (
            <AgencyWhiteLabelPage
              onStartProject={() => setIsQuoteOpen(true)}
              onNavSelect={handleNavSelect}
            />
          )}

          {currentView === 'compare-alternatives' && (
            <CompareAlternativesPage
              onStartProject={() => setIsQuoteOpen(true)}
              onNavSelect={handleNavSelect}
            />
          )}

          {currentView === 'case-studies' && (
            <CaseStudiesPage
              onStartProject={() => setIsQuoteOpen(true)}
              onNavSelect={handleNavSelect}
            />
          )}

          {currentView === 'free-tools' && (
            <FreeToolsPage
              onStartProject={() => setIsQuoteOpen(true)}
              onNavSelect={handleNavSelect}
            />
          )}

          {currentView === 'trust-security' && (
            <TrustSecurityPage
              onStartProject={() => setIsQuoteOpen(true)}
              onNavSelect={handleNavSelect}
            />
          )}

          {(currentView === 'careers' || currentView === 'partners') && (
            <CareersPartnersPage
              initialTab={currentView as 'careers' | 'partners'}
              onStartProject={() => setIsQuoteOpen(true)}
              onNavSelect={handleNavSelect}
            />
          )}

          {currentView === 'faq' && (
            <div className="py-8">
              <FaqSection
                onStartProject={() => setIsQuoteOpen(true)}
              />
            </div>
          )}
        </Suspense>
      </main>

      {/* Footer */}
      <Footer
        onStartProject={() => setIsQuoteOpen(true)}
        onNavSelect={handleNavSelect}
      />

      {/* Quote Modal */}
      <QuoteModal
        isOpen={isQuoteOpen}
        initialEmail={userEmail}
        onClose={() => setIsQuoteOpen(false)}
      />

      {/* Login Modal */}
      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
      />
    </div>
  );
}
