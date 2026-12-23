// Gives every page its own title, description and canonical in the HTML that is first served,
// and builds a real 404 page. Keep this list in step with the page components and sitemap.xml.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const SITE = 'https://www.momshousecleaning.com';
const BRAND = "Mom's House Cleaning";
const landing = (t) => `${t} | ${BRAND} San Antonio`;

const PAGES = [
  ['our-services', `Professional House Cleaning & Maid Services | ${BRAND} San Antonio`, 'Explore complete cleaning services in San Antonio, TX: Initial deep cleaning, recurring housekeeping, lawn care, carpet steam extraction, and move-in/move-out cleans.'],
  ['contact-us', `Contact Us & Free Estimate | ${BRAND} San Antonio`, "Request a free cleaning estimate from Mom's House Cleaning in San Antonio, TX. Fast quotes for deep cleans, recurring housekeeping, and lawn care. Call (210) 380-8066."],
  ['about', `About ${BRAND} | Trusted San Antonio Maids Since 1999`, 'Family-owned and operated in San Antonio, TX since 1999. Bonded and insured residential cleaning professionals with a 100% satisfaction guarantee: we re-clean anything missed with 24-hour notice.'],
  ['testimonials', `Client Reviews & Testimonials | ${BRAND} San Antonio`, "Read verified client reviews and ratings for Mom's House Cleaning in San Antonio, TX. Discover why San Antonio homeowners trust our thorough, reliable maids."],
  ['payment', `Online Payment & Invoicing | ${BRAND} San Antonio`, 'Securely pay for your house cleaning service online with Mom\'s House Cleaning San Antonio. We accept PayPal, Credit/Debit cards, Zelle, Venmo, and CashApp.'],
  ['service-areas', `Areas We Serve in Bexar County | ${BRAND}`, 'House cleaning and maid service in Alamo Heights, Terrell Hills, Shavano Park, Stone Oak, The Dominion and across Bexar County. Call (210) 380-8066.'],
  ['deep-kitchen-cleaning-san-antonio', landing('Deep Kitchen Cleaning & Degreasing in San Antonio'), 'San Antonio’s premier deep kitchen cleaning and heavy degreasing service. Oven interior scrub, range hood ventilation, refrigerator sanitization, and polished granite countertops.'],
  ['move-out-cleaning-stone-oak', landing('Move-Out & Make-Ready Clean in Stone Oak & San Antonio'), 'Move-Out and Make-Ready Cleaning in Stone Oak & San Antonio. Full interior cabinet, baseboard, appliance, and window frame detailing for renters and realtors.'],
  ['recurring-maid-service-bexar-county', landing('Recurring Whole Home Maid Service in Bexar County'), 'Top-Rated Recurring Maid Service in Bexar County, San Antonio, Stone Oak & Alamo Heights. Weekly, bi-weekly, and monthly eco-friendly housekeeping.'],
  ['bathroom-disinfection-san-antonio', landing('Bathroom Disinfection & Steam Descaling in San Antonio'), 'Professional Bathroom Disinfection and Steam Descaling in San Antonio & Bexar County. Soap scum removal, hard water descaling, mold prevention, tile grout restoration.'],
  ['move-in-cleaning-san-antonio', `Move-In Cleaning in San Antonio | ${BRAND}`, 'Move-in cleaning in San Antonio. We clean inside cabinets, the fridge, oven and closets before your boxes arrive. Call (210) 380-8066.'],
  ['airbnb-turnover-cleaning-san-antonio', `Airbnb Turnover Cleaning in San Antonio | ${BRAND}`, 'Airbnb turnover cleaning in San Antonio: cleaning between guest stays and restocking supplies. Call (210) 380-8066.'],
];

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
  // The FAQ markup belongs to the homepage only; each page gets its own menu path
  for (const type of ['FAQPage', 'BreadcrumbList']) {
    if (!LD(type).test(html)) throw new Error(`prerender-head: no ${type} block`);
    html = html.replace(LD(type), '');
  }
  const name = title.split(' | ')[0];
  html = html.replace('</head>', `<script type="application/ld+json" data-static>${crumbs(name, url)}</script>\n</head>`);
  // The no-script copy should describe this page, not the homepage
  html = swap(html, /(<noscript>)[\s\S]*?(<\/noscript>)/,
    `<h1>${t}</h1><p>${d}</p><p><a href="/">Home</a> | <a href="/our-services/">Our Services</a> | <a href="/contact-us/">Contact Us</a> | <a href="tel:+12103808066">(210) 380-8066</a></p>`);
  mkdirSync(`dist/${slug}`, { recursive: true });
  writeFileSync(`dist/${slug}/index.html`, html);
}

writeFileSync('dist/404.html', `<!doctype html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>Page Not Found | ${BRAND}</title>
<style>body{font-family:system-ui,sans-serif;text-align:center;padding:4rem 1rem;background:#F4F9FF;color:#051A24}a{color:#051A24}</style></head>
<body><h1>Page not found</h1><p>That page does not exist.</p>
<p><a href="/">Go to the homepage</a> | <a href="/contact-us/">Get a free estimate</a> | <a href="tel:+12103808066">(210) 380-8066</a></p></body></html>
`);
console.log(`prerender-head: ${PAGES.length} pages + 404`);
