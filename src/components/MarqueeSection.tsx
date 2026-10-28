import React from 'react';

import img02 from '../images/san-antonio-kitchen-dining-table-deep-cleaning.webp';
import img03 from '../images/san-antonio-kitchen-appliance-refrigerator-stovetop-cleaning.webp';
import img04 from '../images/post-event-after-party-cleanup-before-san-antonio.webp';
import img05 from '../images/messy-event-room-cleanup-stone-oak-san-antonio.webp';
import img06 from '../images/dirty-living-room-parlour-party-cleanup-san-antonio.webp';
import img07 from '../images/san-antonio-toilet-water-closet-before-after-sanitization.webp';
import img08 from '../images/polished-stainless-kitchen-sink-basin-san-antonio.webp';
import img09 from '../images/vacuumed-hardwood-staircase-cleaning-san-antonio.webp';
import img10 from '../images/shower-tub-hard-water-descaling-before-after-san-antonio.webp';
import img11 from '../images/sparkling-sanitized-residential-restroom-san-antonio.webp';
import img12 from '../images/clean-restored-dining-table-after-party-san-antonio.webp';
import img13 from '../images/deep-cleaned-guest-restroom-stone-oak.webp';
import img14 from '../images/master-bathroom-restroom-sanitized-san-antonio.webp';
import img15 from '../images/pristine-master-bedroom-housekeeping-san-antonio.webp';
import img16 from '../images/immaculate-living-sitting-room-cleaning-bexar-county.webp';
import img17 from '../images/move-out-empty-room-make-ready-san-antonio.webp';
import img18 from '../images/commercial-deep-cleaned-oven-interior-degreasing-san-antonio.webp';
import img19 from '../images/spotless-disinfected-water-closet-san-antonio.webp';
import img20 from '../images/streak-free-bathroom-mirror-and-washbasin-polish-san-antonio.webp';
import img21 from '../images/move-in-make-ready-empty-kitchen-detail-stone-oak.webp';

const marqueeImages = [
  { src: img02, alt: "Spotless clean kitchen table after deep cleaning in San Antonio" },
  { src: img03, alt: "San Antonio kitchen deep clean with spotless refrigerator and clean stovetop" },
  { src: img04, alt: "Dirty after-party space before professional event cleanup in San Antonio" },
  { src: img05, alt: "Messy post-celebration party room before cleanup in Stone Oak San Antonio" },
  { src: img06, alt: "Dirty after-party space on left and messy parlour on right before deep clean" },
  { src: img07, alt: "Before and after water closet sanitization and stain removal in San Antonio" },
  { src: img08, alt: "Spotless polished kitchen washing basin and chrome faucet descaling" },
  { src: img09, alt: "Cleaned and vacuumed residential staircase in San Antonio home" },
  { src: img10, alt: "Before and after shower bathing section and tub tile scale removal" },
  { src: img11, alt: "Sparkling sanitized restroom and bathroom surfaces in San Antonio" },
  { src: img12, alt: "Clean restored dining table after event party cleanup in San Antonio" },
  { src: img13, alt: "Deep cleaned and disinfected guest restroom in Stone Oak" },
  { src: img14, alt: "Immaculate sanitized residential restroom in San Antonio home" },
  { src: img15, alt: "Pristine master bedroom housekeeping and dusting in San Antonio" },
  { src: img16, alt: "Cleaned residential sitting room and living area in Bexar County" },
  { src: img17, alt: "Clean empty room prepared for move-in and make-ready in San Antonio" },
  { src: img18, alt: "Clean degreased commercial oven interior after deep scrub" },
  { src: img19, alt: "Clean disinfected water closet and polished bathroom floor" },
  { src: img20, alt: "Clean large bathroom mirror and polished wash hand basin" },
  { src: img21, alt: "Empty move-in ready kitchen detailing in Stone Oak San Antonio" },
];

export const MarqueeSection: React.FC = () => {
  // 20 images duplicated side-by-side to create seamless infinite CSS loop
  const displayImages = [...marqueeImages, ...marqueeImages];

  return (
    <section
      id="marquee-section"
      className="w-full overflow-hidden mt-16 md:mt-20 mb-16 select-none"
      aria-label="Image gallery of cleaned spaces"
    >
      <div className="flex w-max animate-[marquee_40s_linear_infinite] hover:[animation-play-state:paused] will-change-transform">
        {displayImages.map((img, index) => (
          <div
            key={`marquee-img-${index}`}
            className="shrink-0 mx-3 group"
          >
            <img
              src={img.src}
              alt={img.alt}
              width={800}
              height={800}
              loading="lazy"
              decoding="async"
              className="h-[280px] md:h-[500px] w-[320px] md:w-[480px] object-cover rounded-2xl shadow-lg transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>
        ))}
      </div>
    </section>
  );
};
