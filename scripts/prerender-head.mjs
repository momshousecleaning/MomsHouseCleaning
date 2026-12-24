// Gives every page its own title, description and canonical in the HTML that is first served,
// and builds a real 404 page. Keep this list in step with the page components and sitemap.xml.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const SITE = 'https://www.momshousecleaning.com';
const BRAND = "Mom's House Cleaning";

const PAGES = [
  ['our-services', `House Cleaning Services San Antonio | ${BRAND}`, 'Cleaning services in San Antonio, TX: initial deep cleaning, recurring housekeeping, lawn care, carpet steam extraction and move-in/move-out cleans.'],
  ['contact-us', `Free Cleaning Estimate San Antonio | ${BRAND}`, "Request a free cleaning estimate from Mom's House Cleaning in San Antonio: deep cleans, recurring housekeeping and lawn care. Call (210) 380-8066."],
  ['about', `About ${BRAND} | San Antonio Maid Service`, 'Family-owned San Antonio cleaning since 1999. Bonded and insured, with a 100% satisfaction guarantee: we re-clean anything missed with 24-hour notice.'],
  ['testimonials', `Client Reviews & Testimonials | ${BRAND}`, "Read verified client reviews and ratings for Mom's House Cleaning in San Antonio, TX. Discover why San Antonio homeowners trust our thorough, reliable maids."],
  ['payment', `Online Payment & Invoicing | ${BRAND}`, 'Securely pay for your house cleaning service online with Mom\'s House Cleaning San Antonio. We accept PayPal, Credit/Debit cards, Zelle, Venmo, and CashApp.'],
  ['service-areas', `Areas We Serve in Bexar County | ${BRAND}`, 'House cleaning and maid service in Alamo Heights, Terrell Hills, Shavano Park, Stone Oak, The Dominion and across Bexar County. Call (210) 380-8066.'],
  ['deep-kitchen-cleaning-san-antonio', `Deep Kitchen Cleaning San Antonio | ${BRAND}`, 'Deep kitchen cleaning in San Antonio: degreasing, oven interior, range hood, refrigerator sanitizing and granite countertops. Call (210) 380-8066.'],
  ['move-out-cleaning-stone-oak', `Move-Out Cleaning Stone Oak | ${BRAND}`, 'Move-Out and Make-Ready Cleaning in Stone Oak & San Antonio. Full interior cabinet, baseboard, appliance, and window frame detailing for renters and realtors.'],
  ['recurring-maid-service-bexar-county', `Recurring Maid Service Bexar County | ${BRAND}`, 'Top-Rated Recurring Maid Service in Bexar County, San Antonio, Stone Oak & Alamo Heights. Weekly, bi-weekly, and monthly eco-friendly housekeeping.'],
  ['bathroom-disinfection-san-antonio', `Bathroom Disinfection San Antonio | ${BRAND}`, 'Bathroom disinfection and steam descaling in San Antonio and Bexar County: soap scum, hard water, mold prevention and tile grout restoration.'],
  ['move-in-cleaning-san-antonio', `Move-In Cleaning San Antonio | ${BRAND}`, 'Move-in cleaning in San Antonio. We clean inside cabinets, the fridge, oven and closets before your boxes arrive. Call (210) 380-8066.'],
  ['airbnb-turnover-cleaning-san-antonio', `Airbnb Turnover Cleaning San Antonio | ${BRAND}`, 'Airbnb turnover cleaning in San Antonio: cleaning between guest stays and restocking supplies. Call (210) 380-8066.'],
  ['house-cleaning-alamo-heights', `House Cleaning Alamo Heights TX | ${BRAND}`, 'House cleaning in Alamo Heights, Terrell Hills and Olmos Park: recurring, kitchen, bathroom and move-out cleaning. Family owned. Call (210) 380-8066.'],
];

const SERVICE_PAGES = new Set([
  'deep-kitchen-cleaning-san-antonio', 'move-out-cleaning-stone-oak', 'recurring-maid-service-bexar-county',
  'bathroom-disinfection-san-antonio', 'move-in-cleaning-san-antonio', 'airbnb-turnover-cleaning-san-antonio',
  'house-cleaning-alamo-heights',
]);

const { render } = await import(new URL('../dist-ssr/entry-server.js', import.meta.url));

// Put the page's full HTML in #root. Head tags are left out because each page's head already has them.
const fill = async (html, path) => {
  const body = (await render(path)).replace(/<title>[\s\S]*?<\/title>|<meta [^>]*>|<link [^>]*>/g, (m) => (/itemprop/i.test(m) ? m : ''));
  if (!/<h1[\s>]/.test(body)) throw new Error(`prerender-head: ${path} rendered without an h1`);
  if (!html.includes('<div id="root"></div>')) throw new Error('prerender-head: no empty #root');
  return html.replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const home = readFileSync('dist/index.html', 'utf8');

// Fail the build if index.html changes in a way that stops a tag being replaced
const swap = (html, pattern, value) => {
  if (!pattern.test(html)) throw new Error(`prerender-head: no match for ${pattern}`);
  return html.replace(pattern, (_, a, b) => a + value + b);
};

// Short names for each page's menu path (breadcrumb)
const crumbs = (name, url) => JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
    { '@type': 'ListItem', position: 2, name, item: url },
  ],
});
const LD = (type) => new RegExp(`\\s*<script type="application/ld\\+json" data-static>(?:(?!</script>)[\\s\\S])*?"@type": "${type}"[\\s\\S]*?</script>`);

for (const [slug, title, description] of PAGES) {
  const url = `${SITE}/${slug}/`;
  const t = esc(title);
  const d = esc(description);
  let html = home;
  html = swap(html, /(<title data-static>)[^<]*(<\/title>)/, t);
  html = swap(html, /(<meta name="description" data-static content=")[^"]*(")/, d);
  html = swap(html, /(<link rel="canonical" data-static href=")[^"]*(")/, url);
  html = swap(html, /(<meta property="og:title" data-static content=")[^"]*(")/, t);
  html = swap(html, /(<meta property="og:description" data-static content=")[^"]*(")/, d);
  html = swap(html, /(<meta property="og:url" data-static content=")[^"]*(")/, url);
  html = swap(html, /(<meta name="twitter:title" data-static content=")[^"]*(")/, t);
  html = swap(html, /(<meta name="twitter:description" data-static content=")[^"]*(")/, d);
  // The hero picture is only on the homepage
  html = html.replace(/\s*<link data-home[^>]*>/g, '');
  // The FAQ markup belongs to the homepage only; each page gets its own menu path
  for (const type of ['FAQPage', 'BreadcrumbList']) {
    if (!LD(type).test(html)) throw new Error(`prerender-head: no ${type} block`);
    html = html.replace(LD(type), '');
  }
  const name = title.split(' | ')[0];
  html = html.replace('</head>', `<script type="application/ld+json" data-static>${crumbs(name, url)}</script>\n</head>`);
  if (SERVICE_PAGES.has(slug)) {
    const service = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name,
      serviceType: name,
      description,
      url,
      provider: { '@id': `${SITE}/#organization` },
      areaServed: slug === 'house-cleaning-alamo-heights'
        ? ['Alamo Heights, TX', 'Terrell Hills, TX', 'Olmos Park, TX'].map((city) => ({ '@type': 'City', name: city }))
        : { '@type': 'AdministrativeArea', name: 'Bexar County, TX' },
    });
    html = html.replace('</head>', () => `<script type="application/ld+json" data-static>${service}</script>\n</head>`);
  }
  html = await fill(html, `/${slug}/`);
  mkdirSync(`dist/${slug}`, { recursive: true });
  writeFileSync(`dist/${slug}/index.html`, html);
}

writeFileSync('dist/index.html', await fill(home, '/'));

writeFileSync('dist/404.html', `<!doctype html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>Page Not Found | ${BRAND}</title>
<style>body{font-family:system-ui,sans-serif;text-align:center;padding:4rem 1rem;background:#F4F9FF;color:#051A24}a{color:#051A24}</style></head>
<body><h1>Page not found</h1><p>That page does not exist.</p>
<p><a href="/">Go to the homepage</a> | <a href="/contact-us/">Get a free estimate</a> | <a href="tel:+12103808066">(210) 380-8066</a></p></body></html>
`);
console.log(`prerender-head: ${PAGES.length} pages + 404`);
rmSync('dist-ssr', { recursive: true, force: true });
