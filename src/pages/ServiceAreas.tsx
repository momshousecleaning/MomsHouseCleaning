import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Button } from '../components/Button';
import { Footer } from '../components/Footer';
import { CopyrightBar } from '../components/CopyrightBar';
import { BottomNav } from '../components/BottomNav';

interface ServiceAreasProps {
  onNavigateHome: () => void;
  onNavigateServices: () => void;
  onNavigateContact: () => void;
  onNavigateAbout: () => void;
  onNavigateTestimonials: () => void;
  onOpenEstimate: (serviceTitle?: string) => void;
  onOpenPhotos: () => void;
  onOpenPayment: () => void;
}

const TITLE = "Areas We Serve in Bexar County | Mom's House Cleaning";
const DESCRIPTION =
  'House cleaning and maid service in Alamo Heights, Terrell Hills, Shavano Park, Stone Oak, The Dominion and across Bexar County. Call (210) 380-8066.';
const URL = 'https://www.momshousecleaning.com/service-areas/';

const AREAS: { name: string; zips: string; href?: string }[] = [
  { name: 'Alamo Heights, Terrell Hills & Olmos Park', zips: '78209, 78212', href: '/house-cleaning-alamo-heights/' },
  { name: 'Shavano Park, Hollywood Park & Hill Country Village', zips: '78231, 78232, 78248, 78249' },
  { name: 'The Dominion, Cross Mountain & Scenic Oaks', zips: '78255, 78256, 78257' },
  { name: 'Stone Oak, Timberwood Park & Far North San Antonio', zips: '78258, 78260, 78261' },
  { name: 'Helotes', zips: '78023' },
  { name: 'Fair Oaks Ranch & Boerne', zips: '78015, 78006' },
  { name: 'Bulverde', zips: '78163' },
];

const SERVICES = [
  { name: 'Recurring maid service (weekly, bi-weekly, monthly)', href: '/recurring-maid-service-bexar-county/' },
  { name: 'Deep kitchen cleaning and degreasing', href: '/deep-kitchen-cleaning-san-antonio/' },
  { name: 'Move-in / move-out make-ready cleaning', href: '/move-out-cleaning-stone-oak/' },
  { name: 'Move-in cleaning', href: '/move-in-cleaning-san-antonio/' },
  { name: 'Airbnb turnover cleaning', href: '/airbnb-turnover-cleaning-san-antonio/' },
  { name: 'Bathroom disinfection and descaling', href: '/bathroom-disinfection-san-antonio/' },
  { name: 'Initial deep cleaning', href: '/our-services/' },
  { name: 'Carpet steam cleaning', href: '/our-services/' },
  { name: 'Lawn care', href: '/our-services/' },
];

export const ServiceAreas: React.FC<ServiceAreasProps> = ({
  onNavigateHome,
  onNavigateServices,
  onNavigateContact,
  onNavigateAbout,
  onNavigateTestimonials,
  onOpenEstimate,
  onOpenPhotos,
  onOpenPayment,
}) => (
  <div className="w-full flex flex-col items-center">
    <Helmet>
      <title>{TITLE}</title>
      <meta name="description" content={DESCRIPTION} />
      <link rel="canonical" href={URL} />
      <meta property="og:title" content={TITLE} />
      <meta property="og:description" content={DESCRIPTION} />
      <meta property="og:url" content={URL} />
      <meta property="og:type" content="website" />
      <meta name="twitter:title" content={TITLE} />
      <meta name="twitter:description" content={DESCRIPTION} />
    </Helmet>

    <section className="w-full max-w-5xl px-4 md:px-12 py-10 md:py-16 text-center flex flex-col items-center gap-4">
      <h1 className="font-heading text-3xl md:text-5xl font-semibold text-[#0D212C] tracking-tight">
        House Cleaning Across Bexar County
      </h1>
      <p className="text-base text-[#273C46] max-w-2xl">
        Family-owned and operated in San Antonio since 1999 by Glen &amp; Lisa Talley. Bonded and insured.
      </p>
      <Button variant="primary" size="md" onClick={() => onOpenEstimate('General Inquiries')}>
        Get Your Free Estimate
      </Button>
    </section>

    <section className="w-full max-w-5xl px-4 md:px-12 pb-12">
      <h2 className="font-heading text-2xl font-semibold text-[#0D212C] mb-5">Areas We Serve</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        {AREAS.map((area) => (
          <div key={area.name} className="bg-white rounded-2xl p-6 border border-slate-200/70 shadow-sm">
            <h3 className="font-heading text-lg font-semibold text-[#0D212C]">
              {area.href ? <a href={area.href} className="underline underline-offset-4 hover:text-blue-700">{area.name}</a> : area.name}
            </h3>
            <p className="font-mono text-xs text-[#273C46] mt-2">ZIP codes: {area.zips}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="w-full max-w-5xl px-4 md:px-12 pb-16">
      <h2 className="font-heading text-2xl font-semibold text-[#0D212C] mb-5">Our Services</h2>
      <ul className="grid sm:grid-cols-2 gap-3">
        {SERVICES.map((service) => (
          <li key={service.name}>
            <a href={service.href} className="text-[#051A24] underline underline-offset-4 hover:text-blue-700">
              {service.name}
            </a>
          </li>
        ))}
      </ul>
    </section>

    <Footer
      onOpenEstimate={() => onOpenEstimate('General Inquiries')}
      onOpenServices={onNavigateServices}
      onOpenAbout={onNavigateAbout}
      onOpenPhotos={onOpenPhotos}
      onOpenTestimonials={onNavigateTestimonials}
      onOpenPayment={onOpenPayment}
      onOpenContact={onNavigateContact}
    />
    <CopyrightBar />
    <BottomNav
      onCallOrText={() => window.open('tel:+12103808066', '_self')}
      onOpenEstimate={() => onOpenEstimate('General Inquiries')}
    />
  </div>
);
