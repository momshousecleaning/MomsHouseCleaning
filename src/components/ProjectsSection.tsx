import React from 'react';
import { RealisticSparklesIcon, RealisticCalendarIcon } from './RealisticIcons';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

import sinkBasinImg from '../images/polished-stainless-kitchen-sink-basin-san-antonio.webp';
import livingRoomImg from '../images/immaculate-living-sitting-room-cleaning-bexar-county.webp';
import ovenDegreaseImg from '../images/commercial-deep-cleaned-oven-interior-degreasing-san-antonio.webp';
import sparklingBathImg from '../images/sparkling-sanitized-residential-restroom-san-antonio.webp';
import hardwoodStairsImg from '../images/vacuumed-hardwood-staircase-cleaning-san-antonio.webp';
import kitchenApplianceImg from '../images/san-antonio-kitchen-appliance-refrigerator-stovetop-cleaning.webp';

interface ProjectItemData {
  id: string;
  category: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

const PROJECTS: ProjectItemData[] = [
  {
    id: 'project-kitchen-deep-clean',
    category: 'Kitchen Deep Clean',
    title: 'Kitchen Sanitization & Detail Clean',
    description: 'Pristine countertops, degreased range hoods, and polished stainless sink basin.',
    image: sinkBasinImg,
    alt: 'Spotless polished stainless kitchen sink and chrome fixture descaled in San Antonio home',
  },
  {
    id: 'project-living-room',
    category: 'Living Area Upkeep',
    title: 'Living Room Staging & Housekeeping',
    description: 'Comprehensive dusting, baseboard detailing, and vacuumed luxury upholstery.',
    image: livingRoomImg,
    alt: 'Immaculate residential living room and sitting area cleaned in Bexar County',
  },
  {
    id: 'project-oven-degreasing',
    category: 'Appliance Restoration',
    title: 'Commercial Oven & Range Degreasing',
    description: 'High-temperature carbonized grease extraction and non-toxic interior shine.',
    image: ovenDegreaseImg,
    alt: 'Commercial deep cleaned oven interior with baked-on grease completely eradicated in San Antonio',
  },
  {
    id: 'project-bathroom-turnover',
    category: 'Sanitization & Bath',
    title: 'Bathroom Detailing & Sanitization',
    description: 'Hospital-grade sanitization of glass enclosures, grout, tile, and vanities.',
    image: sparklingBathImg,
    alt: 'Sparkling sanitized residential restroom and polished countertops in San Antonio home',
  },
  {
    id: 'project-floor-polishing',
    category: 'Floors & Trim',
    title: 'Staircase & Floor Care',
    description: 'Detailed vacuuming, hand-wiped detailing for stairways, finished with a resilient, high-gloss floor protection that resists daily wear.',
    image: hardwoodStairsImg,
    alt: 'Vacuumed hardwood staircase and hand-scrubbed trim detail in San Antonio residence',
  },
  {
    id: 'project-appliance-care',
    category: 'Kitchen Appliances',
    title: 'Appliance Exterior & Stovetop Care',
    description: 'Burner grate soaking, stainless buffing, and streak-free refrigerator detailing.',
    image: kitchenApplianceImg,
    alt: 'Spotless kitchen appliance refrigerator and stovetop deep cleaning in San Antonio',
  },
];

const ProjectCard: React.FC<{ item: ProjectItemData; index: number }> = ({
  item,
  index,
}) => {
  const { ref, isInView } = useInViewAnimation(0.1);

  return (
    <div
      id={`project-item-${item.id}`}
      ref={ref}
      className={`bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group ${
        isInView ? 'animate-fade-in-up' : 'opacity-0'
      }`}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div>
        {/* Full square photo container: aspect-square matches the 800x800 native ratio so ZERO zoom or cropping occurs */}
        <div className="w-full aspect-square overflow-hidden rounded-2xl bg-slate-100 border border-slate-200/70 relative mb-4 flex items-center justify-center">
          <img
            id={`project-img-${item.id}`}
            src={item.image}
            alt={item.alt}
            width={800}
            height={800}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover rounded-2xl transition-transform duration-500 group-hover:scale-[1.02]"
          />
          <span className="absolute top-3 left-3 bg-black/60 backdrop-blur-md text-white font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border border-white/20">
            {item.category}
          </span>
        </div>

        {/* Text Block */}
        <h3
          id={`project-title-${item.id}`}
          className="font-heading text-lg sm:text-xl font-semibold text-slate-900 tracking-tight mb-2"
        >
          {item.title}
        </h3>
        <p
          id={`project-desc-${item.id}`}
          className="text-sm text-slate-600 leading-relaxed font-normal"
        >
          {item.description}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-emerald-700 font-medium">
        <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">Verified Work</span>
        <span className="inline-flex items-center gap-1">
          <RealisticSparklesIcon className="w-3.5 h-3.5" />
          San Antonio, TX
        </span>
      </div>
    </div>
  );
};

export const ProjectsSection: React.FC = () => {
  const { ref: summaryRef, isInView: summaryInView } = useInViewAnimation(0.1);

  return (
    <section
      id="specialty-projects-section"
      className="w-full py-8 px-4 md:py-24 md:px-12 mx-auto"
      aria-label="Specialty Cleaning Projects"
    >
      {/* Core Services Summary Card */}
      <div
        ref={summaryRef}
        style={{ animationDelay: '0.1s' }}
        className={`w-full mb-8 md:mb-14 rounded-2xl md:rounded-3xl bg-white border border-slate-200/80 p-6 md:p-8 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:gap-6 ${
          summaryInView ? 'animate-fade-in-up' : 'opacity-0'
        }`}
      >
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 mb-2 font-mono text-xs uppercase tracking-widest text-slate-600 font-semibold">
            <RealisticCalendarIcon className="w-4 h-4" />
            <span>Real Local Portfolio</span>
          </div>
          <h2 className="font-heading text-xl sm:text-2xl md:text-4xl font-semibold text-slate-900 tracking-tight mb-2 md:mb-3">
            Real Work from San Antonio Homes
          </h2>
          <p className="text-base md:text-lg text-slate-800 leading-relaxed font-normal">
            Take a look at authentic results delivered by our background-checked, 100% W-2 cleaning specialists.
          </p>
        </div>

        <div className="shrink-0 flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 border border-slate-200 text-xs font-mono font-medium text-slate-900 shadow-sm">
          <RealisticSparklesIcon className="w-4 h-4 text-emerald-600" />
          <span>100% Authentic Photos</span>
        </div>
      </div>

      {/* 3-Column Portfolio Grid: Fits the 1:1 square photos with ZERO cropping or zoom */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {PROJECTS.map((project, index) => (
          <ProjectCard key={project.id} item={project} index={index} />
        ))}
      </div>
    </section>
  );
};
