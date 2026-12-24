// Writes the articles as plain HTML pages, so search engines read the full text without JavaScript.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const SITE = 'https://www.momshousecleaning.com';
const BRAND = "Mom's House Cleaning";
const DATE = '2026-12-23';

const ARTICLES = [
  {
    slug: 'nextdoor-fave-award-2026',
    title: 'Mom’s House Cleaning Wins a 2026 Nextdoor Fave Award',
    seoTitle: '2026 Nextdoor Fave Award | Mom’s House Cleaning',
    description: 'Our neighbors voted Mom’s House Cleaning a 2026 Nextdoor Fave Award winner. Family owned in San Antonio since 1999.',
    image: '/nextdoor-fave-2026.jpg',
    body: `<img src="/nextdoor-fave-2026.jpg" width="900" height="472" alt="2026 Nextdoor Fave Award winner">
<p>Our neighbors voted, and we are proud to say Mom’s House Cleaning is a 2026 Nextdoor Fave Award winner.</p>
<p>The Fave Awards recognize local businesses that neighbors love. <a href="https://business.nextdoor.com/en-us/small-business/fave-awards">Neighbors vote for the winners</a>, so this one comes straight from the people whose homes we clean.</p>
<p>Mom’s House Cleaning has been family owned since 1999. We are bonded and insured, we bring our own eco-friendly, pet-safe supplies, and we re-clean anything missed with 24-hour notice.</p>
<p>Thank you to every neighbor who voted for us, recommended us and opened your door to our crew.</p>
<p><a href="https://nextdoor.com/pages/moms-house-cleaning-san-antonio-tx/">See us on Nextdoor</a>, or call <a href="tel:+12103808066">(210) 380-8066</a> for a free estimate.</p>`,
  },
  {
    slug: 'move-out-cleaning-checklist-san-antonio',
    title: 'Move-Out Cleaning Checklist for San Antonio Renters',
    seoTitle: 'Move-Out Cleaning Checklist for San Antonio Renters',
    description: 'A room-by-room move-out cleaning checklist for San Antonio renters: cabinets, appliances, details and floors.',
    body: `<p>Use this list before you hand back your keys. Clear out your belongings first, and keep the water and power on.</p>
<h2>Cabinets and closets</h2>
<ul><li>Wipe inside kitchen and bathroom cabinets and drawers</li><li>Wash closet and pantry shelves</li></ul>
<h2>Appliances</h2>
<ul><li>Scrub the oven, racks and glass door</li><li>Wipe the fridge shelves, drawers and door seals</li><li>Clean the microwave inside and out</li><li>Clean the dishwasher door rim</li></ul>
<h2>Details</h2>
<ul><li>Scrub baseboards</li><li>Dust ceiling fans, light fixtures and blinds</li><li>Clean window sills and tracks</li><li>Wipe doors, trim and switch plates</li></ul>
<h2>Floors</h2>
<ul><li>Vacuum carpet edges and closet tracks</li><li>Scrub grout and mop hard floors</li><li>Sweep the garage threshold, patio and entry</li></ul>
<p>Check your lease for anything else your landlord requires. Rather have help? <a href="/move-out-cleaning-stone-oak/">See our move-out cleaning</a> or call <a href="tel:+12103808066">(210) 380-8066</a>.</p>`,
  },
];

// Reuse the Google tag from the built homepage
const home = readFileSync('dist/index.html', 'utf8');
const tag = home.match(/<script>\s*window\.dataLayer[\s\S]*?<\/script>/);
if (!tag) throw new Error('build-articles: Google tag not found');

const page = ({ path, title, seoTitle, description, image, body, schema }) => `<!doctype html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
${tag[0]}
<title>${seoTitle || `${title} | ${BRAND}`}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${SITE}${path}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${description}">
<meta property="og:url" content="${SITE}${path}"><meta property="og:image" content="${SITE}${image || '/momshousecleaning_logo.webp'}">
${schema ? `<script type="application/ld+json">${JSON.stringify(schema)}</script>` : ''}
<style>body{font-family:system-ui,sans-serif;margin:0;background:#F4F9FF;color:#051A24;line-height:1.65;font-size:18px}
main,nav,footer{max-width:720px;margin:0 auto;padding:1.25rem}nav a{margin-right:1.25rem;text-decoration:none;font-weight:600}
a{color:#0D4A6E}footer{border-top:1px solid #c9d9e8;margin-top:2rem;font-size:16px}footer p a{display:inline-block;margin-right:1rem;padding:.25rem 0}h1{line-height:1.2;font-size:2rem}h2{font-size:1.3rem;margin-top:2rem}img{max-width:100%;height:auto;border-radius:12px}</style></head>
<body><nav><a href="/">${BRAND}</a><a href="/our-services/">Services</a><a href="/articles/">Articles</a><a href="/contact-us/">Free Estimate</a></nav>
<main><h1>${title}</h1>
${body}
</main>
<footer><p><b>${BRAND}</b> | San Antonio, TX | <a href="tel:+12103808066">(210) 380-8066</a> | Every day 8 AM to 7 PM</p>
<p><a href="/recurring-maid-service-bexar-county/">Recurring Maid Service</a><a href="/deep-kitchen-cleaning-san-antonio/">Deep Kitchen Cleaning</a><a href="/bathroom-disinfection-san-antonio/">Bathroom Disinfection</a><a href="/move-out-cleaning-stone-oak/">Move-Out Cleaning</a><a href="/move-in-cleaning-san-antonio/">Move-In Cleaning</a><a href="/airbnb-turnover-cleaning-san-antonio/">Airbnb Turnovers</a><a href="/service-areas/">Areas We Serve</a></p>
<p><a href="https://www.facebook.com/people/Moms-House-Cleaning/100063775830569/">Facebook</a><a href="https://www.google.com/maps?cid=9187842797224929560">Google</a><a href="https://nextdoor.com/pages/moms-house-cleaning-san-antonio-tx/">Nextdoor</a><a href="https://www.yelp.com/biz/moms-house-cleaning-san-antonio">Yelp</a></p></footer>
</body></html>
`;

const write = (path, html) => {
  mkdirSync(`dist${path}`, { recursive: true });
  writeFileSync(`dist${path}index.html`, html);
};

for (const a of ARTICLES) {
  const path = `/articles/${a.slug}/`;
  write(path, page({
    ...a,
    path,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: a.title,
      datePublished: DATE,
      image: `${SITE}${a.image || '/momshousecleaning_logo.webp'}`,
      author: { '@type': 'Organization', name: BRAND, url: `${SITE}/` },
    },
  }));
}

write('/articles/', page({
  path: '/articles/',
  title: 'San Antonio Cleaning Tips and Articles',
  seoTitle: `San Antonio Cleaning Tips & Articles | ${BRAND}`.replace('&', '&amp;'),
  schema: {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'San Antonio Cleaning Tips and Articles',
    url: `${SITE}/articles/`,
    publisher: { '@type': 'Organization', name: BRAND, url: `${SITE}/` },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: ARTICLES.map((a, i) => ({ '@type': 'ListItem', position: i + 1, name: a.title, url: `${SITE}/articles/${a.slug}/` })),
    },
  },
  description: 'News and cleaning checklists from Mom’s House Cleaning in San Antonio.',
  body: ARTICLES.map((a) => `<h2><a href="/articles/${a.slug}/">${a.title}</a></h2><p>${a.description}</p>`).join('\n'),
}));
console.log(`build-articles: ${ARTICLES.length} articles + list`);
