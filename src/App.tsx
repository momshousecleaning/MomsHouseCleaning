/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, Suspense } from 'react';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import Lenis from '@studio-freight/lenis';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AudioCommercialsSection } from './components/AudioCommercialsSection';
import { MarqueeSection } from './components/MarqueeSection';
import { TestimonialSection } from './components/TestimonialSection';
import { PricingSection } from './components/PricingSection';
import { PeaceOfMindSection } from './components/PeaceOfMindSection';
import { GuaranteeDiscountSection } from './components/GuaranteeDiscountSection';
import { ProjectsSection } from './components/ProjectsSection';
import { PartnerSection } from './components/PartnerSection';
import { PaymentTermsStrip } from './components/PaymentTermsStrip';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { CopyrightBar } from './components/CopyrightBar';
import { BottomNav } from './components/BottomNav';
import { EstimateModal } from './components/EstimateModal';
import { ChecklistModal } from './components/ChecklistModal';
import { InfoModal } from './components/InfoModal';

// Code-split page routes — each loads its own JS bundle on demand
const Services = React.lazy(() => import('./pages/Services').then(m => ({ default: m.Services })));
const Contact = React.lazy(() => import('./pages/Contact').then(m => ({ default: m.Contact })));
const About = React.lazy(() => import('./pages/About').then(m => ({ default: m.About })));
const Testimonials = React.lazy(() => import('./pages/Testimonials').then(m => ({ default: m.Testimonials })));
const PaymentOptions = React.lazy(() => import('./pages/PaymentOptions').then(m => ({ default: m.PaymentOptions })));
const ServiceAreas = React.lazy(() => import('./pages/ServiceAreas').then(m => ({ default: m.ServiceAreas })));
const NewServicePage = React.lazy(() => import('./pages/NewServicePage').then(m => ({ default: m.NewServicePage })));
const ServiceLandingPage = React.lazy(() => import('./components/ServiceLandingPage'));

const LANDING_SLUG_MAP: Record<string, string> = {
  'deep-kitchen-cleaning-san-antonio': 'deep-kitchen',
  'move-out-cleaning-stone-oak': 'move-out',
  'recurring-maid-service-bexar-county': 'whole-home',
  'bathroom-disinfection-san-antonio': 'bathroom-sanitization',
};

const SERVICE_ID_TO_SLUG: Record<string, string> = {
  'deep-kitchen': 'deep-kitchen-cleaning-san-antonio',
  'move-out': 'move-out-cleaning-stone-oak',
  'whole-home': 'recurring-maid-service-bexar-county',
  'bathroom-sanitization': 'bathroom-disinfection-san-antonio',
};

const getLandingServiceIdFromPath = (pathname: string): string | null => {
  const clean = pathname.toLowerCase().replace(/^\/|\/$/g, '');
  return LANDING_SLUG_MAP[clean] || null;
};

export default function App({ path: serverPath }: { path?: string }) {
  const startPath = typeof window !== 'undefined' ? window.location.pathname : serverPath ?? '/';
  const startHash = typeof window !== 'undefined' ? window.location.hash : '';
  const [landingServiceId, setLandingServiceId] = useState<string>(() => {
    return getLandingServiceIdFromPath(startPath) || 'deep-kitchen';
  });

  const [currentRoute, setCurrentRoute] = useState<'home' | 'services' | 'contact' | 'about' | 'testimonials' | 'payment' | 'landing' | 'areas' | 'move-in' | 'airbnb' | 'alamo-heights'>(() => {
    const path = startPath.toLowerCase();
    const hash = startHash.toLowerCase();
    const landingMatch = getLandingServiceIdFromPath(path);
    if (landingMatch) return 'landing';
    if (/^\/service-areas\/?$/.test(path)) return 'areas';
    if (/^\/move-in-cleaning-san-antonio\/?$/.test(path)) return 'move-in';
    if (/^\/airbnb-turnover-cleaning-san-antonio\/?$/.test(path)) return 'airbnb';
    if (/^\/house-cleaning-alamo-heights\/?$/.test(path)) return 'alamo-heights';

    if (path === '/services' || path === '/services/' || path === '/our-services' || path === '/our-services/' || hash === '#/services' || hash === '#services' || hash === '#our-services') {
      return 'services';
    }
    if (path === '/contact' || path === '/contact/' || path === '/contact-us' || path === '/contact-us/' || hash === '#/contact' || hash === '#contact' || hash === '#contact-us') {
      return 'contact';
    }
    if (path === '/about' || path === '/about/' || path === '/about-us' || path === '/about-us/' || hash === '#/about' || hash === '#about' || hash === '#about-us') {
      return 'about';
    }
    if (path === '/testimonials' || path === '/testimonials/' || hash === '#/testimonials' || hash === '#testimonials') {
      return 'testimonials';
    }
    if (path === '/payment' || path === '/payment/' || path === '/payment-options' || path === '/payment-options/' || hash === '#/payment' || hash === '#payment') {
      return 'payment';
    }
    return 'home';
  });

  const [isEstimateOpen, setIsEstimateOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>('Initial Cleaning');
  const [isChecklistOpen, setIsChecklistOpen] = useState(false);
  const [infoModalType, setInfoModalType] = useState<'about' | 'payment' | 'photos' | 'contact' | null>(null);
  const lenisRef = React.useRef<Lenis | null>(null);

  // Each route sets its own head tags, so remove the homepage copies from index.html
  useEffect(() => {
    document.querySelectorAll('head [data-static]').forEach((el) => el.remove());
  }, []);

  // Normalize legacy URLs, spam parameters, and unslashed paths in browser history
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname.toLowerCase();
      const search = window.location.search.toLowerCase();

      // DEFENSE 1: Intercept legacy spam parameters (?u= and ?p=) and unwanted translation paths
      const hasSpamQuery = search.includes('u=') || search.includes('p=');
      const isTranslationPath = /^\/(de|tr|sv|zh|pl|pt|fr|fi|es|no|nl)(\/|$)/.test(path);

      if (hasSpamQuery || isTranslationPath) {
        // Inject a strict noindex, nofollow tag into document head to stop search engines from indexing spam queries
        const meta = document.createElement('meta');
        meta.name = 'robots';
        meta.content = 'noindex, nofollow, noarchive';
        document.head.appendChild(meta);

        // Strip spam query or redirect to canonical clean path
        const cleanPath = isTranslationPath ? '/' : path;
        window.history.replaceState({}, '', cleanPath);
        return;
      }

      const landingMatch = getLandingServiceIdFromPath(path);
      if (landingMatch) {
        const canonicalSlug = SERVICE_ID_TO_SLUG[landingMatch];
        if (path === `/${canonicalSlug}`) {
          window.history.replaceState({}, '', `/${canonicalSlug}/`);
        }
      } else if (path === '/services' || path === '/services/' || path === '/our-services') {
        window.history.replaceState({}, '', '/our-services/');
      } else if (path === '/contact' || path === '/contact/' || path === '/contact-us') {
        window.history.replaceState({}, '', '/contact-us/');
      } else if (path === '/about' || path === '/about-us' || path === '/about-us/') {
        window.history.replaceState({}, '', '/about/');
      } else if (path === '/testimonials') {
        window.history.replaceState({}, '', '/testimonials/');
      } else if (path === '/payment' || path === '/payment-options' || path === '/payment-options/') {
        window.history.replaceState({}, '', '/payment/');
      } else if (path === '/index.php' || path === '/index.jsp') {
        window.history.replaceState({}, '', '/');
      }
    }
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Premium exponential easing curve
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.6,
      syncTouch: false, // CRITICAL: NEVER hijack native touch scrolling on mobile devices. It destroys UX.
      touchMultiplier: 1.0,
      infinite: false,
    });
    lenisRef.current = lenis;

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    // Strict Garbage Collection
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Lock body scroll and pause Lenis when any modal is open
  useEffect(() => {
    const isAnyModalOpen = isEstimateOpen || isChecklistOpen || infoModalType !== null;
    if (isAnyModalOpen) {
      lenisRef.current?.stop();
      document.body.style.overflow = 'hidden';
    } else {
      lenisRef.current?.start();
      document.body.style.overflow = '';
    }
  }, [isEstimateOpen, isChecklistOpen, infoModalType]);

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();
      const landingMatch = getLandingServiceIdFromPath(path);
      if (landingMatch) {
        setLandingServiceId(landingMatch);
        setCurrentRoute('landing');
      } else if (/^\/service-areas\/?$/.test(path)) {
        setCurrentRoute('areas');
      } else if (/^\/move-in-cleaning-san-antonio\/?$/.test(path)) {
        setCurrentRoute('move-in');
      } else if (/^\/airbnb-turnover-cleaning-san-antonio\/?$/.test(path)) {
        setCurrentRoute('airbnb');
      } else if (/^\/house-cleaning-alamo-heights\/?$/.test(path)) {
        setCurrentRoute('alamo-heights');
      } else if (path === '/services' || path === '/services/' || path === '/our-services' || path === '/our-services/' || hash === '#/services' || hash === '#services' || hash === '#our-services') {
        setCurrentRoute('services');
      } else if (path === '/contact' || path === '/contact/' || path === '/contact-us' || path === '/contact-us/' || hash === '#/contact' || hash === '#contact' || hash === '#contact-us') {
        setCurrentRoute('contact');
      } else if (path === '/about' || path === '/about/' || path === '/about-us' || path === '/about-us/' || hash === '#/about' || hash === '#about' || hash === '#about-us') {
        setCurrentRoute('about');
      } else if (path === '/testimonials' || path === '/testimonials/' || hash === '#/testimonials' || hash === '#testimonials') {
        setCurrentRoute('testimonials');
      } else if (path === '/payment' || path === '/payment/' || path === '/payment-options' || path === '/payment-options/' || hash === '#/payment' || hash === '#payment') {
        setCurrentRoute('payment');
      } else {
        setCurrentRoute('home');
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (route: 'home' | 'services' | 'contact' | 'about' | 'testimonials' | 'payment' | 'landing', serviceId?: string) => {
    if (route === 'landing' && serviceId) {
      setLandingServiceId(serviceId);
      setCurrentRoute('landing');
      const targetSlug = SERVICE_ID_TO_SLUG[serviceId] || 'deep-kitchen-cleaning-san-antonio';
      const targetUrl = `/${targetSlug}/`;
      if (window.location.pathname !== targetUrl) {
        window.history.pushState({}, '', targetUrl);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setCurrentRoute(route);
    let targetUrl = '/';
    if (route === 'services') targetUrl = '/our-services/';
    if (route === 'contact') targetUrl = '/contact-us/';
    if (route === 'about') targetUrl = '/about/';
    if (route === 'testimonials') targetUrl = '/testimonials/';
    if (route === 'payment') targetUrl = '/payment/';

    if (window.location.pathname !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenEstimate = (serviceType: string = 'Initial Cleaning') => {
    setSelectedService(serviceType);
    navigateTo('contact');
  };

  const handleScrollToTestimonials = () => {
    navigateTo('testimonials');
  };

  const handleNavbarNavigation = (href: string) => {
    if (href === '/') {
      navigateTo('home');
    } else if (href === '/services' || href === '/our-services' || href === '/our-services/') {
      navigateTo('services');
    } else if (href === '/#contact' || href === '/contact' || href === '/contact-us' || href === '/contact-us/') {
      navigateTo('contact');
    } else if (href === '/#about' || href === '/about' || href === '/about/') {
      navigateTo('about');
    } else if (href === '/#testimonials' || href === '/testimonials' || href === '/testimonials/') {
      navigateTo('testimonials');
    } else if (href === '/#payment' || href === '/payment' || href === '/payment/') {
      navigateTo('payment');
    } else if (href === '/#photos') {
      setInfoModalType('photos');
    }
  };

  const handleCallOrText = () => {
    window.open('tel:+12103808066', '_self');
  };

  return (
    <HelmetProvider>
      <div className="min-h-screen w-full bg-[#F4F9FF] text-[#051A24] flex flex-col items-center relative overflow-x-hidden selection:bg-[#051A24] selection:text-white font-body">

        {/* 0. FIXED DYNAMIC GLASSMORPHISM NAVBAR */}
        <Navbar 
          currentRoute={currentRoute} 
          onNavigate={handleNavbarNavigation}
          onOpenEstimate={() => handleOpenEstimate('General Inquiries')} 
        />

        {/* Main Content Area with responsive top offset for fixed navbar & multi-line mobile announcement bar */}
        <div className="w-full pt-[140px] sm:pt-[136px] md:pt-[136px] flex flex-col items-center">
          <Suspense fallback={<div className="w-full min-h-[60vh] flex items-center justify-center"><div className="animate-pulse text-[#051A24]/40 font-heading text-lg">Loading...</div></div>}>
          {currentRoute === 'move-in' || currentRoute === 'airbnb' || currentRoute === 'alamo-heights' ? (
            <NewServicePage
              pageId={currentRoute}
              onNavigateServices={() => navigateTo('services')}
              onNavigateContact={() => navigateTo('contact')}
              onNavigateAbout={() => navigateTo('about')}
              onNavigateTestimonials={() => navigateTo('testimonials')}
              onOpenEstimate={handleOpenEstimate}
              onOpenPhotos={() => setInfoModalType('photos')}
              onOpenPayment={() => navigateTo('payment')}
            />
          ) : currentRoute === 'areas' ? (
            <ServiceAreas
              onNavigateHome={() => navigateTo('home')}
              onNavigateServices={() => navigateTo('services')}
              onNavigateContact={() => navigateTo('contact')}
              onNavigateAbout={() => navigateTo('about')}
              onNavigateTestimonials={() => navigateTo('testimonials')}
              onOpenEstimate={handleOpenEstimate}
              onOpenPhotos={() => setInfoModalType('photos')}
              onOpenPayment={() => navigateTo('payment')}
            />
          ) : currentRoute === 'services' ? (
            <Services
              onNavigateHome={() => navigateTo('home')}
              onOpenEstimate={handleOpenEstimate}
              onOpenAbout={() => navigateTo('about')}
              onOpenPhotos={() => setInfoModalType('photos')}
              onOpenTestimonials={() => navigateTo('testimonials')}
              onOpenPayment={() => navigateTo('payment')}
              onOpenContact={(serviceTitle) => {
                if (serviceTitle) setSelectedService(serviceTitle);
                navigateTo('contact');
              }}
            />
          ) : currentRoute === 'contact' ? (
            <Contact
              onNavigateHome={() => navigateTo('home')}
              onNavigateServices={() => navigateTo('services')}
              onOpenEstimate={handleOpenEstimate}
              initialService={selectedService}
              onOpenAbout={() => navigateTo('about')}
              onOpenPhotos={() => setInfoModalType('photos')}
              onOpenTestimonials={() => navigateTo('testimonials')}
              onOpenPayment={() => navigateTo('payment')}
              onOpenContact={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          ) : currentRoute === 'about' ? (
            <About
              onNavigateHome={() => navigateTo('home')}
              onNavigateServices={() => navigateTo('services')}
              onNavigateContact={() => navigateTo('contact')}
              onOpenEstimate={handleOpenEstimate}
              onOpenPhotos={() => setInfoModalType('photos')}
              onOpenTestimonials={() => navigateTo('testimonials')}
              onOpenPayment={() => navigateTo('payment')}
            />
          ) : currentRoute === 'testimonials' ? (
            <Testimonials
              onNavigateHome={() => navigateTo('home')}
              onNavigateServices={() => navigateTo('services')}
              onNavigateContact={() => navigateTo('contact')}
              onNavigateAbout={() => navigateTo('about')}
              onOpenEstimate={handleOpenEstimate}
              onOpenPhotos={() => setInfoModalType('photos')}
              onOpenPayment={() => navigateTo('payment')}
            />
          ) : currentRoute === 'payment' ? (
            <PaymentOptions
              onNavigateHome={() => navigateTo('home')}
              onNavigateServices={() => navigateTo('services')}
              onNavigateContact={() => navigateTo('contact')}
              onNavigateAbout={() => navigateTo('about')}
              onNavigateTestimonials={() => navigateTo('testimonials')}
              onOpenEstimate={handleOpenEstimate}
              onOpenPhotos={() => setInfoModalType('photos')}
            />
          ) : currentRoute === 'landing' ? (
            <ServiceLandingPage
              initialServiceId={landingServiceId}
              onNavigateHome={() => navigateTo('home')}
              onNavigateServices={() => navigateTo('services')}
              onNavigateContact={() => navigateTo('contact')}
              onOpenEstimate={handleOpenEstimate}
              onOpenAbout={() => navigateTo('about')}
              onOpenTestimonials={handleScrollToTestimonials}
              onOpenPayment={() => navigateTo('payment')}
              onOpenPhotos={() => setInfoModalType('photos')}
            />
          ) : (
            <>
              {/* Home Canonical & Meta Tags */}
              <Helmet>
                <title>House Cleaning San Antonio | Mom's House Cleaning</title>
                <meta
                  name="description"
                  content="Maid service and deep cleaning in San Antonio and Bexar County since 1999: recurring, move-out, kitchen, bathroom, carpet and lawn. (210) 380-8066."
                />
                <link rel="canonical" href="https://www.momshousecleaning.com/" />
                <meta property="og:title" content="House Cleaning San Antonio | Mom's House Cleaning" />
                <meta
                  property="og:description"
                  content="Maid service and deep cleaning in San Antonio and Bexar County since 1999: recurring, move-out, kitchen, bathroom, carpet and lawn. (210) 380-8066."
                />
                <meta property="og:url" content="https://www.momshousecleaning.com/" />
                <meta property="og:type" content="website" />
                <meta name="twitter:title" content="House Cleaning San Antonio | Mom's House Cleaning" />
                <meta
                  name="twitter:description"
                  content="Maid service and deep cleaning in San Antonio and Bexar County since 1999: recurring, move-out, kitchen, bathroom, carpet and lawn. (210) 380-8066."
                />
              </Helmet>

              {/* 1. HERO SECTION — Value Proposition & Primary CTAs */}
              <HeroSection
                onOpenEstimate={() => handleOpenEstimate('Initial Cleaning')}
                onScrollToServices={() => {
                  const el = document.getElementById('services-pricing-section');
                  if (el) {
                    el.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    navigateTo('services');
                  }
                }}
              />

              {/* 2. CORE SERVICES & PLANS — What We Clean & Pricing Tiers */}
              <PricingSection
                onOpenEstimate={handleOpenEstimate}
                onOpenChecklist={() => navigateTo('services')}
              />

              {/* 3. REAL LOCAL WORK PORTFOLIO — Authentic Job Transformations */}
              <ProjectsSection />

              {/* 4. TRUST, CREDENTIALS & AWARDS — Bonded, Insured & Recognized Honors */}
              <PeaceOfMindSection />

              {/* 5. GUARANTEE & SPECIAL DISCOUNTS — 24-Hour Redo Policy & Senior/Military Savings */}
              <GuaranteeDiscountSection onOpenEstimate={handleOpenEstimate} />

              {/* 6. TESTIMONIAL QUOTE & RECOGNITION — Integrity Foundation & Feedback */}
              <TestimonialSection />

              {/* 7. INFINITE SHOWCASE GALLERY — Continuous Stream of Sparkling Homes */}
              <MarqueeSection />

              {/* 8. CREW IN ACTION & DIRECT SMS — Live Video Reels & Mobile Text Action */}
              <PartnerSection />

              {/* 9. RADIO ARCHIVES & LOCAL HERITAGE — 25+ Years of San Antonio History */}
              <AudioCommercialsSection />

              {/* 10. PAYMENT METHODS & TERMS STRIP — Transparent Payment Options */}
              <PaymentTermsStrip />

              {/* 11. FAQ ACCORDION SECTION — Pre-Booking Answers */}
              <FaqSection onOpenEstimate={() => handleOpenEstimate('General Inquiries')} />

            {/* 13. FOOTER */}
            <Footer
              onOpenEstimate={() => handleOpenEstimate('General Inquiries')}
              onOpenServices={() => navigateTo('services')}
              onOpenAbout={() => navigateTo('about')}
              onOpenPhotos={() => setInfoModalType('photos')}
              onOpenTestimonials={handleScrollToTestimonials}
              onOpenPayment={() => navigateTo('payment')}
              onOpenContact={() => navigateTo('contact')}
            />

            {/* 13. COPYRIGHT BAR */}
            <CopyrightBar />

            {/* 14. FIXED BOTTOM NAV */}
            <BottomNav 
              onCallOrText={handleCallOrText} 
              onOpenEstimate={() => handleOpenEstimate('General Inquiries')} 
            />
          </>
        )}
          </Suspense>
        </div>

      {/* Modals & Dialogs (Global) */}
      <EstimateModal
        isOpen={isEstimateOpen}
        onClose={() => setIsEstimateOpen(false)}
        initialService={selectedService}
      />

      <ChecklistModal
        isOpen={isChecklistOpen}
        onClose={() => setIsChecklistOpen(false)}
        onOpenEstimate={() => handleOpenEstimate('Initial Cleaning')}
      />

      <InfoModal
        isOpen={infoModalType !== null}
        type={infoModalType}
        onClose={() => setInfoModalType(null)}
        onOpenEstimate={() => handleOpenEstimate('General Service')}
      />
    </div>
    </HelmetProvider>
  );
}
