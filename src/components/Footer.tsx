import React from 'react';
import { RealisticArrowUpRightIcon } from './RealisticIcons';
import { Button } from './Button';

const SOCIAL_LINKS = [
  ['Facebook', 'https://www.facebook.com/people/Moms-House-Cleaning/100063775830569/'],
  ['Google', 'https://www.google.com/maps?cid=9187842797224929560'],
  ['Nextdoor', 'https://nextdoor.com/pages/moms-house-cleaning-san-antonio-tx/'],
  ['Yelp', 'https://www.yelp.com/biz/moms-house-cleaning-san-antonio'],
  ['Alignable', 'https://www.alignable.com/san-antonio-tx/moms-house-cleaning'],
  ['X', 'https://x.com/momshouseclean'],
];

interface FooterProps {
  onOpenEstimate: () => void;
  onOpenServices: () => void;
  onOpenAbout: () => void;
  onOpenPhotos: () => void;
  onOpenTestimonials: () => void;
  onOpenPayment: () => void;
  onOpenContact: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenEstimate,
  onOpenServices,
  onOpenAbout,
  onOpenPhotos,
  onOpenTestimonials,
  onOpenPayment,
  onOpenContact,
}) => {
  return (
    <footer
      id="main-footer"
      className="w-full px-4 sm:px-8 md:px-12 lg:px-16 mx-auto py-12 border-t border-slate-200/60"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
        {/* Left Side: CTA Button & Semantic NAP */}
        <div id="footer-cta-col" className="flex flex-col gap-5 items-start">
          <Button
            id="footer-btn-estimate"
            variant="primary"
            size="md"
            onClick={onOpenEstimate}
          >
            Get Your Free Estimate
          </Button>

          {/* LocalBusiness Semantic NAP */}
          <address
            id="footer-nap"
            className="not-italic text-sm text-[#051A24]/85 flex flex-col gap-1 font-normal"
          >
            <a href="/" className="inline-block mb-1 group">
              <img loading="lazy"
                src="/momshousecleaning_logo-small.webp"
                alt="Mom's House Cleaning San Antonio logo"
                width="180"
                height="70"
                className="h-14 w-auto object-contain mix-blend-multiply group-hover:opacity-90 transition-opacity"
              />
            </a>
            <span className="text-xs font-mono uppercase tracking-wider text-[#273C46]/80">
              San Antonio, TX • Since 1999
            </span>
            <a
              id="footer-phone-link"
              href="tel:+12103808066"
              className="text-[#051A24] hover:text-blue-700 font-semibold font-mono text-sm underline underline-offset-4 transition-colors inline-block py-1 mt-0.5"
            >
              (210) 380-8066
            </a>
            <a
              id="footer-email-link"
              href="mailto:info@momshousecleaning.com"
              className="text-[#051A24]/75 hover:text-emerald-700 font-mono text-xs underline underline-offset-4 transition-colors inline-block py-1"
            >
              info@momshousecleaning.com
            </a>
          </address>

          <div id="footer-social-links" className="flex flex-wrap gap-x-4 gap-y-2 max-w-xs">
            {SOCIAL_LINKS.map(([name, url]) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[#051A24] underline underline-offset-4 hover:opacity-70 transition-opacity"
              >
                {name}
              </a>
            ))}
          </div>
        </div>

        {/* Right Side: Arrow Icon + Two columns of links */}
        <div id="footer-links-container" className="flex items-start gap-8 sm:gap-14">
          <div className="pt-1 hidden sm:block">
            <RealisticArrowUpRightIcon className="w-6 h-6" />
          </div>

          {/* Column 1 */}
          <div id="footer-col-1" className="flex flex-col gap-3">
            <a
              href="/our-services/"
              onClick={(e) => { e.preventDefault(); onOpenServices(); }}
              className="text-left text-base text-[#051A24] hover:opacity-70 transition-opacity font-normal cursor-pointer no-underline"
            >
              Our Services
            </a>
            <a
              href="/about/"
              onClick={(e) => { e.preventDefault(); onOpenAbout(); }}
              className="text-left text-base text-[#051A24] hover:opacity-70 transition-opacity font-normal cursor-pointer no-underline"
            >
              About Us
            </a>
            <a
              href="/service-areas/"
              className="text-left text-base text-[#051A24] hover:opacity-70 transition-opacity font-normal no-underline"
            >
              Areas We Serve
            </a>
            <a
              href="/articles/"
              className="text-left text-base text-[#051A24] hover:opacity-70 transition-opacity font-normal no-underline"
            >
              Articles
            </a>
            <a
              href="/testimonials/"
              onClick={(e) => { e.preventDefault(); onOpenTestimonials(); }}
              className="text-left text-base text-[#051A24] hover:opacity-70 transition-opacity font-normal cursor-pointer no-underline"
            >
              Testimonials
            </a>
          </div>

          {/* Column 2 */}
          <div id="footer-col-2" className="flex flex-col gap-3">
            <a
              href="/payment/"
              onClick={(e) => { e.preventDefault(); onOpenPayment(); }}
              className="text-left text-base text-[#051A24] hover:opacity-70 transition-opacity font-normal cursor-pointer no-underline"
            >
              Payment Options
            </a>
            <a
              href="/contact-us/"
              onClick={(e) => { e.preventDefault(); onOpenContact(); }}
              className="text-left text-base text-[#051A24] hover:opacity-70 transition-opacity font-normal cursor-pointer no-underline"
            >
              Contact Us
            </a>
            <a
              href="/#faq"
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById('faq-section');
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="text-left text-base text-[#051A24] hover:opacity-70 transition-opacity font-normal cursor-pointer no-underline"
            >
              FAQs
            </a>
          </div>

          {/* Column 3: Local Focus Services (SEO Silo Links) */}
          <div id="footer-col-3" className="flex flex-col gap-2.5">
            <span className="font-mono text-xs uppercase tracking-wider text-[#051A24]/60 font-semibold mb-1">
              Local Specialties
            </span>
            <a
              href="/deep-kitchen-cleaning-san-antonio/"
              className="text-left text-sm text-[#051A24] hover:text-blue-700 transition-colors font-medium"
            >
              Kitchen Deep Degrease
            </a>
            <a
              href="/move-out-cleaning-stone-oak/"
              className="text-left text-sm text-[#051A24] hover:text-blue-700 transition-colors font-medium"
            >
              Stone Oak Move-Out Clean
            </a>
            <a
              href="/move-in-cleaning-san-antonio/"
              className="text-left text-sm text-[#051A24] hover:text-blue-700 transition-colors font-medium"
            >
              Move-In Cleaning
            </a>
            <a
              href="/airbnb-turnover-cleaning-san-antonio/"
              className="text-left text-sm text-[#051A24] hover:text-blue-700 transition-colors font-medium"
            >
              Airbnb Turnover
            </a>
            <a
              href="/house-cleaning-alamo-heights/"
              className="text-left text-sm text-[#051A24] hover:text-blue-700 transition-colors font-medium"
            >
              Alamo Heights Cleaning
            </a>
            <a
              href="/recurring-maid-service-bexar-county/"
              className="text-left text-sm text-[#051A24] hover:text-blue-700 transition-colors font-medium"
            >
              Bexar County Maid Care
            </a>
            <a
              href="/bathroom-disinfection-san-antonio/"
              className="text-left text-sm text-[#051A24] hover:text-blue-700 transition-colors font-medium"
            >
              Bathroom Steam Sanitization
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
