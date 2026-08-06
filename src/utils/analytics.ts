/**
 * Analytics & Tracking Event Utility
 * Supports Google Analytics 4 (GA4), Google Tag Manager (GTM), Meta Pixel,
 * LinkedIn Insight Tag, and Microsoft Clarity without runtime crashes.
 */

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
    dataLayer?: any[];
    fbq?: (...args: any[]) => void;
    lintrk?: (action: string, data: any) => void;
    clarity?: (...args: any[]) => void;
  }
}

export const trackEvent = (
  eventName: string,
  eventParams: Record<string, any> = {}
) => {
  try {
    // 1. Google Analytics 4 (GA4)
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', eventName, eventParams);
    }

    // 2. Google Tag Manager (GTM)
    if (typeof window !== 'undefined' && window.dataLayer) {
      window.dataLayer.push({
        event: eventName,
        ...eventParams,
      });
    }

    // 3. Meta Pixel (Facebook)
    if (typeof window !== 'undefined' && window.fbq) {
      window.fbq('trackCustom', eventName, eventParams);
    }

    // 4. LinkedIn Insight Tag
    if (typeof window !== 'undefined' && window.lintrk) {
      window.lintrk('track', { conversion_id: eventParams.conversionId || 10001 });
    }

    // Log in development
    if (process.env.NODE_ENV !== 'production') {
      console.log(`[Analytics Tracked]: ${eventName}`, eventParams);
    }
  } catch (err) {
    // Graceful error suppression
    console.warn('Analytics event tracking error:', err);
  }
};
