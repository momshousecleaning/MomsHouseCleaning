import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Button } from '../components/Button';
import { Footer } from '../components/Footer';
import { CopyrightBar } from '../components/CopyrightBar';
import { BottomNav } from '../components/BottomNav';

interface PageContent {
  slug: string;
  title: string;
  seoTitle?: string;
  description: string;
  intro: string;
  about?: { title: string; text: string };
  listTitle: string;
  items: (string | { label: string; href: string; text: string })[];
  note: string;
  faqs: string[][];
}

const PAGES = {
  'move-in': {
    slug: 'move-in-cleaning-san-antonio',
    title: 'Move-In Cleaning in San Antonio',
    seoTitle: 'Move-In Cleaning San Antonio',
    description: 'Move-in cleaning in San Antonio. We clean inside cabinets, the fridge, oven and closets before your boxes arrive. Call (210) 380-8066.',
    intro: "Mom's House Cleaning does move-in cleaning in San Antonio before your boxes arrive. We are family owned since 1999, bonded and insured. We charge by the hour.",
    listTitle: 'What We Clean',
    items: [
      'Inside and outside of cabinets and drawers',
      'Inside the fridge, oven and dishwasher',
      'Inside closets and pantries, including shelves',
      'Baseboards, window sills, blinds, door frames, light switches and ceiling fans',
      'Floors swept, vacuumed and mopped',
    ],
    note: 'Behind the fridge, washer and dryer on request.',
    faqs: [
      ['Do you bring supplies?', 'Yes. Our supplies are eco-friendly and pet-safe.'],
      ['Are you insured?', 'We are bonded and insured, and family owned since 1999.'],
      ['How is pricing set?', 'We charge by the hour and can work with any budget.'],
      ['Do the water and power need to be on?', 'Yes. Please have both on before we arrive.'],
      ['What if something is missed?', 'We offer a 100% satisfaction guarantee, honored within 24 hours. Tell us and we’ll clean it again.'],
    ],
  },
  airbnb: {
    slug: 'airbnb-turnover-cleaning-san-antonio',
    title: 'Airbnb Turnover Cleaning in San Antonio',
    seoTitle: 'Airbnb Turnover Cleaning San Antonio',
    description: 'Airbnb turnover cleaning in San Antonio: cleaning between guest stays and restocking supplies. Call (210) 380-8066.',
    intro: "Mom's House Cleaning does Airbnb turnover cleaning in San Antonio, so your rental is ready for the next guest. We are family owned since 1999, bonded and insured. We charge by the hour.",
    listTitle: 'What We Do',
    items: [
      'Clean between guest stays',
      'Restock supplies',
      'Check drawers, closets and under beds for items left behind',
    ],
    note: '',
    faqs: [
      ['Can you do same-day turnovers?', 'Each cleaning is scheduled individually. Contact us to book your turnover date.'],
      ['Do you wash linens?', 'No. We do not wash or dry linens.'],
      ['Who buys the restock supplies?', 'We purchase the restock supplies for you.'],
      ['Do I need a contract?', 'No contracts required.'],
      ['How is pricing set?', 'We charge by the hour and can work with any budget. Estimates are free.'],
      ['What if something is missed?', 'We offer a 100% satisfaction guarantee, honored within 24 hours. Tell us and we’ll clean it again.'],
    ],
  },
  'alamo-heights': {
    slug: 'house-cleaning-alamo-heights',
    title: 'House Cleaning in Alamo Heights, TX',
    seoTitle: 'House Cleaning Alamo Heights TX',
    description: 'House cleaning in Alamo Heights, Terrell Hills and Olmos Park: recurring, kitchen, bathroom and move-out cleaning. Family owned. Call (210) 380-8066.',
    intro: "Mom's House Cleaning cleans homes in Alamo Heights, Terrell Hills and Olmos Park (78209 and 78212). We are family owned since 1999, bonded and insured. We charge by the hour and estimates are free.",
    about: {
      title: 'For Older Homes and New Builds',
      text: 'Some Alamo Heights homes are about a century old, and others were just built. Tell us about your floors, counters and any surface that needs special care, and we’ll plan the cleaning around it.',
    },
    listTitle: 'What We Can Do for You',
    items: [
      { label: 'Recurring cleaning', href: '/recurring-maid-service-bexar-county/', text: 'weekly, every two weeks or monthly' },
      { label: 'Deep kitchen cleaning', href: '/deep-kitchen-cleaning-san-antonio/', text: 'oven, range hood, fridge and cabinets' },
      { label: 'Bathroom cleaning', href: '/bathroom-disinfection-san-antonio/', text: 'soap scum, hard water and grout' },
      { label: 'Move-out cleaning', href: '/move-out-cleaning-stone-oak/', text: 'before you hand back the keys' },
      { label: 'Move-in cleaning', href: '/move-in-cleaning-san-antonio/', text: 'before your boxes arrive' },
    ],
    note: '',
    faqs: [
      ['How is pricing set?', 'We charge by the hour and can work with any budget. Estimates are free.'],
      ['Do you bring supplies?', 'Yes. They’re eco-friendly and pet-safe.'],
      ['Are you insured?', 'Yes, we’re bonded and insured.'],
      ['What if something is missed?', 'Tell us within 24 hours and we’ll clean it again.'],
      ['When are you open?', 'Every day, 8 AM to 7 PM.'],
    ],
  },
} satisfies Record<string, PageContent>;

export type NewServiceId = keyof typeof PAGES;

interface Props {
  pageId: NewServiceId;
  onNavigateServices: () => void;
  onNavigateContact: () => void;
  onNavigateAbout: () => void;
  onNavigateTestimonials: () => void;
  onOpenEstimate: (serviceTitle?: string) => void;
  onOpenPhotos: () => void;
  onOpenPayment: () => void;
}

export const NewServicePage: React.FC<Props> = ({
  pageId,
  onNavigateServices,
  onNavigateContact,
  onNavigateAbout,
  onNavigateTestimonials,
  onOpenEstimate,
  onOpenPhotos,
  onOpenPayment,
}) => {
  const page: PageContent = PAGES[pageId];
  const url = `https://www.momshousecleaning.com/${page.slug}/`;
  const title = `${page.seoTitle ?? page.title} | Mom's House Cleaning`;

  return (
    <div className="w-full flex flex-col items-center">
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={page.description} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={page.description} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="website" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={page.description} />
      </Helmet>

      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: page.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
        })}
      </script>

      <section className="w-full max-w-3xl px-4 md:px-12 py-10 md:py-16 text-center flex flex-col items-center gap-4">
        <h1 className="font-heading text-3xl md:text-5xl font-semibold text-[#0D212C] tracking-tight">{page.title}</h1>
        <p className="text-base text-[#273C46]">{page.intro}</p>
        <Button variant="primary" size="md" onClick={() => onOpenEstimate(page.title)}>
          Get Your Free Estimate
        </Button>
        <a href="tel:+12103808066" className="underline underline-offset-4 text-[#051A24]">Call (210) 380-8066</a>
      </section>

      {page.about && (
        <section className="w-full max-w-3xl px-4 md:px-12 pb-10">
          <h2 className="font-heading text-2xl font-semibold text-[#0D212C] mb-4">{page.about.title}</h2>
          <p className="text-[#273C46]">{page.about.text}</p>
        </section>
      )}

      <section className="w-full max-w-3xl px-4 md:px-12 pb-10">
        <h2 className="font-heading text-2xl font-semibold text-[#0D212C] mb-4">{page.listTitle}</h2>
        <ul className="list-disc pl-5 space-y-2 text-[#273C46]">
          {page.items.map((item) =>
            typeof item === 'string' ? (
              <li key={item}>{item}</li>
            ) : (
              <li key={item.href}>
                <a href={item.href} className="font-semibold underline underline-offset-4 text-[#051A24]">{item.label}</a>: {item.text}
              </li>
            ),
          )}
        </ul>
        {page.note && <p className="mt-4 text-[#273C46]">{page.note}</p>}
      </section>

      <section className="w-full max-w-3xl px-4 md:px-12 pb-16">
        <h2 className="font-heading text-2xl font-semibold text-[#0D212C] mb-4">Common Questions</h2>
        {page.faqs.map(([q, a]) => (
          <div key={q} className="bg-white rounded-2xl p-5 mb-3 border border-slate-200/70 shadow-sm">
            <h3 className="font-heading font-semibold text-[#0D212C]">{q}</h3>
            <p className="mt-1 text-[#273C46]">{a}</p>
          </div>
        ))}
      </section>

      <Footer
        onOpenEstimate={() => onOpenEstimate(page.title)}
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
        onOpenEstimate={() => onOpenEstimate(page.title)}
      />
    </div>
  );
};
