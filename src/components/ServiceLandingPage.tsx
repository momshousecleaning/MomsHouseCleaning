import React, { useState, useRef, useCallback } from 'react';
import { 
  CheckCircle2, 
  Sparkles, 
  Phone, 
  MapPin, 
  Clock, 
  Star, 
  ShieldCheck, 
  Flame, 
  FolderCheck, 
  Home, 
  Bed, 
  ShowerHead, 
  Utensils, 
  Calendar,
  ArrowRight,
  ChevronDown,
  Send,
  Check,
  MoveHorizontal,
  ChevronRight
} from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { SERVICE_LANDING_DATA, ServiceLandingInfo } from '../data/serviceLandingData';
import { Footer } from './Footer';
import { CopyrightBar } from './CopyrightBar';
import { BottomNav } from './BottomNav';
import { RealisticArrowLeftIcon, RealisticTrophyIcon, RealisticSparklesIcon } from './RealisticIcons';

interface ServiceLandingPageProps {
  initialServiceId?: string;
  onNavigateHome: () => void;
  onNavigateServices: () => void;
  onNavigateContact: () => void;
  onOpenEstimate: (serviceTitle?: string) => void;
  onOpenAbout: () => void;
  onOpenTestimonials: () => void;
  onOpenPayment: () => void;
  onOpenPhotos?: () => void;
}

export default function ServiceLandingPage({ 
  initialServiceId = 'deep-kitchen',
  onNavigateHome,
  onNavigateServices,
  onNavigateContact,
  onOpenEstimate,
  onOpenAbout,
  onOpenTestimonials,
  onOpenPayment,
  onOpenPhotos = () => {}
}: ServiceLandingPageProps) {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(initialServiceId);

  React.useEffect(() => {
    if (initialServiceId) {
      setSelectedServiceId(initialServiceId);
    }
  }, [initialServiceId]);

  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string>('');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    preferredDate: '',
    notes: ''
  });

  // Slider state
  const [sliderPos, setSliderPos] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const sliderContainerRef = useRef<HTMLDivElement>(null);

  // FAQ open/close accordion state
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(prev => (prev === index ? null : index));
  };

  const handleSliderMove = useCallback((clientX: number) => {
    if (!sliderContainerRef.current) return;
    const rect = sliderContainerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 2) percentage = 2;
    if (percentage > 98) percentage = 98;
    setSliderPos(percentage);
  }, []);

  const currentService: ServiceLandingInfo = 
    SERVICE_LANDING_DATA[selectedServiceId] || SERVICE_LANDING_DATA['deep-kitchen'];

  // Schema.org structured data including Service, BreadcrumbList, and FAQPage
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        'name': currentService.serviceTitle,
        'serviceType': 'HouseCleaning',
        'provider': {
          '@type': 'HomeAndConstructionBusiness',
          'name': "Mom's House Cleaning",
          'telephone': '+12103808066',
          'url': 'https://www.momshousecleaning.com/'
        },
        'description': currentService.metaDescription,
        'areaServed': currentService.serviceAreas.map((area) => ({
          '@type': 'AdministrativeArea',
          'name': area
        })),
        'offers': {
          '@type': 'Offer',
          'price': currentService.estimatedStartingPrice.replace(/[^0-9]/g, '') || '99',
          'priceCurrency': 'USD'
        }
      },
      {
        '@type': 'BreadcrumbList',
        'itemListElement': [
          {
            '@type': 'ListItem',
            'position': 1,
            'name': 'Home',
            'item': 'https://www.momshousecleaning.com/'
          },
          {
            '@type': 'ListItem',
            'position': 2,
            'name': 'Our Services',
            'item': 'https://www.momshousecleaning.com/our-services/'
          },
          {
            '@type': 'ListItem',
            'position': 3,
            'name': currentService.serviceTitle,
            'item': `https://www.momshousecleaning.com/${currentService.slug}/`
          }
        ]
      },
      {
        '@type': 'FAQPage',
        'mainEntity': currentService.faqs.map((faq) => ({
          '@type': 'Question',
          'name': faq.question,
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': faq.answer
          }
        }))
      }
    ]
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');

    const payload = {
      access_key: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '536d3fde-53b7-400e-8d58-a78ed6276835',
      name: `${formData.firstName} ${formData.lastName}`.trim(),
      phone: formData.phone,
      email: formData.email || 'customer@momshousecleaning.com',
      service: currentService.serviceTitle,
      message: `Direct Booking Inquiry for ${currentService.serviceTitle}\nPreferred Date: ${formData.preferredDate || 'Flexible'}\nNotes: ${formData.notes || 'None'}`,
    };

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setFormSubmitted(true);
        setFormData({
          firstName: '',
          lastName: '',
          phone: '',
          email: '',
          preferredDate: '',
          notes: '',
        });
      } else {
        setSubmitError(data.message || 'Unable to submit online. Please call (210) 380-8066 directly.');
      }
    } catch {
      setSubmitError('Network error. Please call or text (210) 380-8066 for immediate booking.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Flame': return <Flame className="w-5 h-5 text-amber-500" />;
      case 'FolderCheck': return <FolderCheck className="w-5 h-5 text-emerald-600" />;
      case 'Bed': return <Bed className="w-5 h-5 text-blue-600" />;
      case 'ShowerHead': return <ShowerHead className="w-5 h-5 text-cyan-600" />;
      case 'Utensils': return <Utensils className="w-5 h-5 text-emerald-600" />;
      case 'Home': return <Home className="w-5 h-5 text-indigo-600" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5 text-emerald-600" />;
      default: return <Sparkles className="w-5 h-5 text-emerald-600" />;
    }
  };

  const scrollToBooking = () => {
    const el = document.getElementById('landing-booking-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (onNavigateContact) {
      onNavigateContact();
    }
  };

  const handleSelectService = (id: string, slug: string) => {
    setSelectedServiceId(id);
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', `/${slug}/`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#F8FAFC] text-[#051A24] min-h-screen flex flex-col items-center w-full relative overflow-x-hidden">
      {/* Route-Specific SEO Head Tags & Schema.org JSON-LD */}
      <Helmet>
        <title>{`${currentService.seoTitle} | Mom's House Cleaning`}</title>
        <meta name="description" content={currentService.metaDescription} />
        <link rel="canonical" href={`https://www.momshousecleaning.com/${currentService.slug}/`} />
        <meta property="og:title" content={`${currentService.seoTitle} | Mom's House Cleaning`} />
        <meta property="og:description" content={currentService.metaDescription} />
        <meta property="og:url" content={`https://www.momshousecleaning.com/${currentService.slug}/`} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={currentService.afterImage} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${currentService.seoTitle} | Mom's House Cleaning`} />
        <meta name="twitter:description" content={currentService.metaDescription} />
        <meta name="twitter:image" content={currentService.afterImage} />
        <script type="application/ld+json">
          {JSON.stringify(serviceSchema)}
        </script>
      </Helmet>

      {/* BREADCRUMB & REGIONAL FOCUS SWITCHER BAR (Clean, non-colliding below Navbar) */}
      <div className="w-full bg-white border-b border-slate-200/90 py-3 sm:py-3.5 px-4 sm:px-6 lg:px-8 shadow-xs">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Breadcrumb path */}
          <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
            <button
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1.5 text-slate-700 hover:text-emerald-700 transition-colors font-semibold cursor-pointer"
            >
              <RealisticArrowLeftIcon className="w-3.5 h-3.5 shrink-0" />
              <span>Home</span>
            </button>
            <span className="text-slate-300">/</span>
            <button
              onClick={onNavigateServices}
              className="text-slate-700 hover:text-emerald-700 transition-colors font-semibold cursor-pointer"
            >
              Services
            </button>
            <span className="text-slate-300">/</span>
            <span className="text-emerald-700 font-bold truncate max-w-[200px] sm:max-w-none">
              {currentService.shortTitle}
            </span>
          </div>

          {/* Regional focus tabs */}
          <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar pb-1 md:pb-0">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400 shrink-0 hidden lg:inline">
              Regional Focus:
            </span>
            {Object.values(SERVICE_LANDING_DATA).map((srv) => {
              const isActive = selectedServiceId === srv.id;
              return (
                <button
                  key={srv.id}
                  onClick={() => handleSelectService(srv.id, srv.slug)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
                    isActive
                      ? 'bg-[#051A24] text-white shadow-sm ring-1 ring-slate-800'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-900 border border-slate-200/60'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${isActive ? 'bg-emerald-400 animate-pulse' : 'bg-slate-400'}`}></span>
                  <span>{srv.shortTitle}</span>
                  <span className="text-[10px] opacity-70 hidden sm:inline">
                    {srv.id === 'deep-kitchen' && '(San Antonio)'}
                    {srv.id === 'move-out' && '(Stone Oak)'}
                    {srv.id === 'whole-home' && '(Bexar Co.)'}
                    {srv.id === 'bathroom-sanitization' && '(Steam Polish)'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* HERO SECTION */}
      <section className="w-full pt-8 sm:pt-12 pb-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          {/* Award/Trust Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-800 font-bold text-xs sm:text-sm mb-4 border border-emerald-200/80 shadow-2xs">
            <RealisticTrophyIcon className="w-4 h-4 shrink-0 text-amber-500" />
            <span>{currentService.badgeText}</span>
          </div>

          {/* Primary Semantic H1 */}
          <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#051A24] tracking-tight leading-[1.18] mb-4">
            {currentService.serviceTitle}
          </h1>

          {/* Direct answer */}
          <p className="font-body text-sm sm:text-base text-[#051A24] leading-relaxed mb-4 max-w-2xl mx-auto">
            {currentService.quickAnswer}
          </p>

          {/* Tagline */}
          <p className="font-body text-sm sm:text-base md:text-lg text-slate-600 font-normal leading-relaxed mb-6 max-w-2xl mx-auto">
            {currentService.tagline}
          </p>

          {/* Trust Value Badges Grid */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs sm:text-sm font-semibold text-slate-700 mb-6">
            <span className="inline-flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-xl border border-slate-200 shadow-2xs">
              <Clock className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>60-Sec Speed-to-Lead</span>
            </span>
            <span className="inline-flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-xl border border-slate-200 shadow-2xs">
              <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Food-Safe & Eco-Friendly</span>
            </span>
            <span className="inline-flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-xl border border-slate-200 shadow-2xs">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400 shrink-0" />
              <span>87 five-star Google reviews</span>
            </span>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <button
              onClick={scrollToBooking}
              className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm sm:text-base transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98]"
            >
              <Calendar className="w-4 h-4" />
              <span>Instant Estimate from {currentService.estimatedStartingPrice}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="tel:+12103808066"
              className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-white hover:bg-slate-50 text-[#051A24] font-bold text-sm sm:text-base transition-all duration-200 border border-slate-200 shadow-sm flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-emerald-600" />
              <span>Call: (210) 380-8066</span>
            </a>
          </div>
        </div>

        {/* SECTION: VISUAL BEFORE & AFTER COMPARISON SLIDER (Only rendered when service has verified matching before/after assets) */}
        {currentService.showBeforeAfterSlider && (
          <div className="w-full max-w-4xl mx-auto bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-slate-200/90 shadow-xl mt-6 sm:mt-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-4">
              <div>
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-700 block">
                  Visual Proof & Transformation
                </span>
                <h2 className="font-heading text-lg sm:text-2xl text-[#051A24] tracking-tight">
                  Interactive Before & After Inspection
                </h2>
              </div>
              <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
                Drag slider left or right
              </span>
            </div>

            {/* Mobile-Optimized Comparison Slider */}
            <div 
              ref={sliderContainerRef}
              className="relative w-full aspect-[4/3] sm:aspect-[16/10] rounded-xl sm:rounded-2xl overflow-hidden shadow-inner select-none cursor-ew-resize bg-slate-900"
              style={{ touchAction: 'pan-y' }}
              onMouseDown={(e) => { setIsDragging(true); handleSliderMove(e.clientX); }}
              onMouseUp={() => setIsDragging(false)}
              onMouseLeave={() => setIsDragging(false)}
              onMouseMove={(e) => { if (isDragging || e.buttons === 1) handleSliderMove(e.clientX); }}
              onTouchStart={(e) => { setIsDragging(true); handleSliderMove(e.touches[0].clientX); }}
              onTouchEnd={() => setIsDragging(false)}
              onTouchMove={(e) => handleSliderMove(e.touches[0].clientX)}
            >
              {/* AFTER IMAGE (Base Full Layer) */}
              <img 
                src={currentService.afterImage} 
                alt={currentService.afterLabel} 
                width={800}
                height={600}
                className="absolute inset-0 w-full h-full object-cover"
                loading="eager"
              />

              {/* BEFORE IMAGE (Clipped Overlay Layer) */}
              <div 
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${sliderPos}%` }}
              >
                <img 
                  src={currentService.beforeImage} 
                  alt={currentService.beforeLabel} 
                  width={800}
                  height={600}
                  className="absolute inset-0 w-full h-full object-cover max-w-none"
                  style={{ 
                    width: sliderContainerRef.current ? `${sliderContainerRef.current.clientWidth}px` : '100%',
                    height: '100%',
                  }}
                  loading="eager"
                />
              </div>

              {/* Non-colliding Compact Badge: BEFORE (Bottom Left) */}
              <div className="absolute bottom-3 left-3 z-20 pointer-events-none">
                <span className="bg-black/75 backdrop-blur-md text-white font-heading text-[10px] sm:text-xs px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg border border-white/20 uppercase tracking-wider shadow-md">
                  {currentService.beforeLabel}
                </span>
              </div>

              {/* Non-colliding Compact Badge: AFTER (Bottom Right) */}
              <div className="absolute bottom-3 right-3 z-20 pointer-events-none">
                <span className="bg-emerald-950/85 backdrop-blur-md text-emerald-300 font-heading text-[10px] sm:text-xs px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg border border-emerald-500/40 uppercase tracking-wider shadow-md">
                  {currentService.afterLabel}
                </span>
              </div>

              {/* SLIDER DIVIDER LINE & SLEEK CENTER HANDLE */}
              <div 
                className="absolute top-0 bottom-0 z-10 w-[2px] sm:w-[3px] bg-white pointer-events-none flex items-center justify-center -translate-x-1/2 shadow-2xl"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white border-2 sm:border-[3px] border-emerald-600 shadow-xl flex items-center justify-center text-emerald-800">
                  <MoveHorizontal className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
              </div>
            </div>

            <p className="text-center text-xs text-slate-500 font-medium mt-3">
              Real before-and-after results delivered for San Antonio & Stone Oak homeowners by Mom’s House Cleaning.
            </p>
          </div>
        )}
      </section>

      {currentService.slug === 'move-out-cleaning-stone-oak' && (
        <p className="text-center px-4 py-6">
          <a href="/articles/move-out-cleaning-checklist-san-antonio/" className="underline font-semibold">
            Read our San Antonio move-out cleaning checklist
          </a>
        </p>
      )}

      {/* SECTION: REAL JOB PHOTO SHOWCASE (GALLERY) */}
      <section className="w-full py-12 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              Verified Job Portfolio
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl text-[#051A24] tracking-tight mt-2 mb-2">
              Detailed Workmanship Gallery
            </h2>
            <p className="font-body text-sm sm:text-base text-slate-600">
              Every detail addressed—from carbonized oven degreasing to hard water calcium removal on chrome.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {currentService.gallery.map((photo) => (
              <div 
                key={photo.id}
                className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between group"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-200">
                  <img
                    src={photo.image}
                    alt={photo.title}
                    width={400}
                    height={300}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-2.5 right-2.5 text-[10px] font-bold uppercase tracking-wider bg-black/70 backdrop-blur-sm text-white px-2 py-0.5 rounded-full">
                    {photo.tag}
                  </span>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-heading text-sm sm:text-base text-[#051A24] mb-1">
                      {photo.title}
                    </h3>
                    <p className="font-body text-xs text-slate-600 leading-relaxed">
                      {photo.description}
                    </p>
                  </div>
                  <div className="mt-3 pt-2 border-t border-slate-200 flex items-center justify-between text-[11px] font-semibold text-emerald-700">
                    <span className="flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> 100% Inspected
                    </span>
                    <span className="text-slate-400 font-mono">Bexar Co.</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: STEP-BY-STEP PROCESS TIMELINE ("HOW OUR SERVICE WORKS") */}
      <section className="w-full py-12 sm:py-16 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              The 5-Phase Protocol
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl text-[#051A24] tracking-tight mt-2 mb-2">
              How Our {currentService.shortTitle} Service Works
            </h2>
            <p className="font-body text-sm sm:text-base text-slate-600">
              Standardized white-glove procedures carried out by our trained, insured crew.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {currentService.processSteps.map((step) => (
              <div 
                key={step.stepNumber}
                className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs flex flex-col justify-between relative hover:border-emerald-300 transition-colors"
              >
                <div>
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 font-heading text-sm font-bold flex items-center justify-center mb-3">
                    0{step.stepNumber}
                  </div>
                  <h3 className="font-heading text-sm sm:text-base text-[#051A24] mb-2 leading-snug">
                    {step.title}
                  </h3>
                  <p className="font-body text-xs text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
                <div className="mt-4 pt-2 border-t border-slate-100 flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                  <Check className="w-3.5 h-3.5" />
                  <span>Step Complete</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: SCOPE OF WORK CHECKLIST MATRIX */}
      <section className="w-full py-12 sm:py-16 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              Detailed Deliverables
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl text-[#051A24] tracking-tight mt-2 mb-2">
              Scope of Work Checklist Matrix
            </h2>
            <p className="font-body text-sm sm:text-base text-slate-600 font-normal">
              Zero room for guesswork. Here is the exact line-item checklist performed on every visit.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {currentService.scopeCategories.map((cat, idx) => (
              <div 
                key={idx} 
                className="bg-[#F8FAFC] p-6 sm:p-7 rounded-2xl sm:rounded-3xl border border-slate-200 shadow-xs hover:border-emerald-300 transition-all"
              >
                <div className="flex items-center gap-3 mb-5 border-b border-slate-200 pb-4">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-xs shrink-0 border border-slate-200/80">
                    {renderCategoryIcon(cat.categoryIconName)}
                  </div>
                  <h3 className="font-heading text-base sm:text-lg text-[#051A24]">
                    {cat.categoryTitle}
                  </h3>
                </div>

                <ul className="space-y-3">
                  {cat.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      </div>
                      <span className="font-body text-xs sm:text-sm text-slate-700 leading-snug">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Pricing Highlight Banner */}
          <div className="mt-8 sm:mt-12 bg-[#051A24] border border-slate-800 text-white p-6 sm:p-8 rounded-2xl sm:rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center shrink-0 shadow-md">
                <RealisticSparklesIcon className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-heading text-lg sm:text-xl text-white">
                  Starting At Only {currentService.estimatedStartingPrice}
                </h4>
                <p className="font-body text-xs sm:text-sm text-slate-300 font-normal">
                  No hidden fees, no bait-and-switch. All commercial supplies & HEPA equipment included.
                </p>
              </div>
            </div>
            <button
              onClick={scrollToBooking}
              className="w-full sm:w-auto px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm transition-all shadow-md shrink-0 flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98]"
            >
              <span>Book This Exact Scope</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION: LOCAL SEO & BEXAR COUNTY COVERAGE */}
      <section className="w-full py-12 sm:py-16 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-mono font-bold uppercase tracking-wider border border-slate-200">
                <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                <span>Local San Antonio Expertise</span>
              </div>
              
              <h2 className="font-heading text-xl sm:text-2xl md:text-3xl text-[#051A24] tracking-tight">
                {currentService.seoHeading}
              </h2>

              <div className="space-y-3 font-body text-sm sm:text-base text-slate-600 leading-relaxed">
                {currentService.seoParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {/* Geographic postal zones */}
              <div className="pt-2">
                <p className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Primary Local Service Zones in Bexar County:
                </p>
                <div className="flex flex-wrap gap-2">
                  {currentService.serviceAreas.map((area, idx) => (
                    <span 
                      key={idx}
                      className="text-xs font-medium text-slate-700 bg-slate-100 px-3 py-1 rounded-full border border-slate-200"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-mono font-bold text-slate-500 uppercase">Service Headquarters</p>
                  <p className="font-heading text-sm text-[#051A24]">Greater San Antonio & Bexar County</p>
                </div>
              </div>

              <div className="border-t border-slate-200 pt-3 space-y-2 text-xs font-medium text-slate-600">
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span>San Antonio Metro</span>
                  <span className="font-bold text-emerald-700">Active Daily</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span>Stone Oak & Sonterra</span>
                  <span className="font-bold text-emerald-700">Priority Zone</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span>Alamo Heights & Olmos Park</span>
                  <span className="font-bold text-emerald-700">Daily Routes</span>
                </div>
                <div className="flex justify-between py-1">
                  <span>The Dominion & Boerne</span>
                  <span className="font-bold text-emerald-700">Daily Routes</span>
                </div>
              </div>

              <a
                href="tel:2103808066"
                className="w-full py-3 rounded-xl bg-[#051A24] hover:bg-emerald-700 text-white font-bold text-xs text-center block transition-colors shadow-sm"
              >
                Call Local Team: (210) 380-8066
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION: FREQUENTLY ASKED QUESTIONS (ACCORDION WITH SCHEMA) */}
      <section className="w-full py-12 sm:py-16 bg-white border-b border-slate-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              Clear Answers
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl text-[#051A24] tracking-tight mt-2 mb-2">
              Frequently Asked Questions
            </h2>
            <p className="font-body text-sm sm:text-base text-slate-600">
              Common questions from San Antonio homeowners regarding our {currentService.shortTitle} service.
            </p>
          </div>

          <div className="space-y-3">
            {currentService.faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className="border border-slate-200 rounded-2xl overflow-hidden bg-slate-50 transition-colors"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-100/80 transition-colors"
                    aria-expanded={isOpen}
                  >
                    <span className="font-heading text-sm sm:text-base text-[#051A24] leading-snug">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-emerald-600 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <div hidden={!isOpen} className="px-5 sm:px-6 pb-5 pt-1 text-xs sm:text-sm font-body text-slate-600 leading-relaxed border-t border-slate-200/60 bg-white">
                    {faq.answer}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION: 5-STAR VERIFIED LOCAL REVIEWS */}
      <section className="w-full py-12 sm:py-16 bg-[#051A24] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-mono font-bold uppercase tracking-wider mb-3 border border-emerald-500/30">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>From Our Google Profile</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl text-white tracking-tight mb-2">
              Google Reviews
            </h2>
            <p className="font-body text-slate-300 text-sm sm:text-base">
              Reviews our customers left on Google.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {currentService.reviews.map((rev) => (
              <div 
                key={rev.id} 
                className="bg-slate-900/80 p-6 rounded-2xl sm:rounded-3xl border border-slate-800 flex flex-col justify-between shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex gap-1">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider bg-emerald-950 text-emerald-300 border border-emerald-800/60 px-2 py-0.5 rounded-full">
                      {rev.serviceTag}
                    </span>
                  </div>

                  <p className="font-body text-slate-200 text-xs sm:text-sm leading-relaxed mb-6 italic">
                    "{rev.comment}"
                  </p>
                </div>

                <div className="border-t border-slate-800 pt-4 flex items-center justify-between">
                  <div>
                    <p className="font-heading text-sm text-white">{rev.name}</p>
                    <p className="font-mono text-xs text-slate-400">{rev.location}</p>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-emerald-400 font-semibold bg-emerald-950/80 border border-emerald-800/40 px-2 py-0.5 rounded-full">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Google</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* INSTANT BOOKING FORM CARD */}
          <div id="landing-booking-form" className="mt-12 sm:mt-16 bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-10 text-[#051A24] shadow-2xl border border-emerald-600/30 max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <span className="text-[11px] font-mono font-bold text-emerald-800 uppercase tracking-wider bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                ⚡ 60-Second Speed-to-Lead Guarantee
              </span>
              <h3 className="font-heading text-xl sm:text-2xl md:text-3xl text-[#051A24] mt-3 mb-2">
                Reserve Your {currentService.shortTitle} Service
              </h3>
              <p className="font-body text-xs sm:text-sm text-slate-600">
                Submit this quick request and our coordinator will call or text you in 60 seconds during business hours.
              </p>
            </div>

            {formSubmitted ? (
              <div className="bg-emerald-50 p-8 rounded-2xl border border-emerald-200 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h4 className="font-heading text-xl text-emerald-950">Inquiry Received!</h4>
                <p className="font-body text-sm text-emerald-800">
                  Thank you! Our speed-to-lead coordinator is reviewing your {currentService.serviceTitle} request and will reach out shortly.
                </p>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="px-6 py-2.5 rounded-full bg-[#051A24] text-white font-bold text-xs hover:bg-emerald-700 transition-colors cursor-pointer"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4 sm:space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-bold text-slate-700 mb-1.5 uppercase">
                      First Name *
                    </label>
                    <input 
                      type="text" 
                      required 
                      value={formData.firstName}
                      onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                      placeholder="Glen" 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-[#051A24] text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono font-bold text-slate-700 mb-1.5 uppercase">
                      Last Name *
                    </label>
                    <input 
                      type="text" 
                      required 
                      value={formData.lastName}
                      onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                      placeholder="Talley" 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-[#051A24] text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-bold text-slate-700 mb-1.5 uppercase">
                      Phone Number (Call or Text) *
                    </label>
                    <input 
                      type="tel" 
                      required 
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      placeholder="(210) 380-8066" 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-[#051A24] text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono font-bold text-slate-700 mb-1.5 uppercase">
                      Preferred Service Date
                    </label>
                    <input 
                      type="date" 
                      value={formData.preferredDate}
                      onChange={(e) => setFormData({...formData, preferredDate: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-[#051A24] text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold text-slate-700 mb-1.5 uppercase">
                    Property Notes & Details (e.g. Stone Oak home, double oven, hard water stains)
                  </label>
                  <textarea 
                    rows={3}
                    value={formData.notes}
                    onChange={(e) => setFormData({...formData, notes: e.target.value})}
                    placeholder="e.g. 2,600 sq ft home in Stone Oak, stainless stovetop with heavy grease buildup..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-[#051A24] text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium resize-none"
                  />
                </div>

                {submitError && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold text-center">
                    {submitError}
                  </div>
                )}

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-heading text-sm sm:text-base disabled:opacity-50 transition-all shadow-lg flex items-center justify-center gap-2 group cursor-pointer active:scale-[0.99]"
                >
                  <Send className="w-4 h-4 text-emerald-200 group-hover:translate-x-1 transition-transform" />
                  <span>{isSubmitting ? 'Sending Request...' : `Confirm ${currentService.shortTitle} Request`}</span>
                </button>

                <p className="text-center text-[11px] font-mono text-slate-500">
                  🔒 Zero spam guarantee. Your information is never sold or shared.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER & ACCREDITATIONS WITH MOBILE SAFE PADDING */}
      <div className="w-full pb-20 sm:pb-0">
        <Footer
          onOpenEstimate={() => onOpenEstimate(currentService.serviceTitle)}
          onOpenServices={onNavigateServices}
          onOpenAbout={onOpenAbout}
          onOpenPhotos={onOpenPhotos}
          onOpenTestimonials={onOpenTestimonials}
          onOpenPayment={onOpenPayment}
          onOpenContact={onNavigateContact}
        />

        <CopyrightBar />
      </div>

      <BottomNav onCallOrText={() => window.open('tel:+12103808066', '_self')} />
    </div>
  );
}
