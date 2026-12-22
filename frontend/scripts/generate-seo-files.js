// Runs before `vite build` (see package.json "build" script). Writes
// public/sitemap.xml from the same structured product data the site
// renders from, so it lands in dist/ automatically when Vite copies
// public/ verbatim. This is a pure client-rendered SPA (no server-side
// rendering), so a build-time static sitemap is the practical approach —
// it's regenerated fresh on every build.
//
// Only pages that are actually indexable go in here.
//
// The catalogue — Towels, Linen, Collections and every category and
// product page under them — used to be excluded and marked <SEO
// noindex>, to keep this site from competing with the old
// kiranglobalexports.com, which already ranked for those exact product
// keywords. That call was reversed: this site is the one being ranked
// now, so the noindex came off and the routes are listed below.
//
// Two consequences worth knowing. Both sites now target the same
// product keywords, so which page Google prefers is out of our hands
// until the old site redirects here or points its canonical tags this
// way. And catalogue pages read the API at runtime, so they carry real
// content for a crawler only because the deploy workflow prerenders
// them (see src/data/deployRoutes.js) — a route listed here that the
// workflow does not render would submit an empty shell.
//
// The legal pages keep their noindex and are deliberately NOT listed:
// a URL that is in the sitemap and noindex at the same time is
// reported as an error in Search Console, which is noise in exactly
// the report used to check on everything else.
//
// Market pages (/australia, /usa, ...) are added dynamically below by
// fetching the live list of ACTIVE markets from the production API —
// activating a new market in /hq is what gets it into the sitemap, no
// code change needed. If that fetch fails (network blip in the build
// container), this warns and continues with the static list only rather
// than failing the whole build — a transient miss here self-corrects on
// the next successful deploy, whereas hard-failing every build over one
// bad network call would block unrelated fixes too.

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { siteConfig } from '../src/data/config.js';
import { CONSOLIDATED_UPDATES } from '../src/data/consolidatedUpdates.js';
import { isThinUpdate } from '../src/data/thinUpdates.js';
import { SEO_LANDING_ROUTES, getLandingPageGroups } from '../src/data/seoLandingPages.js';
import { TOWEL_CATEGORY_ROUTES, TOWEL_PRODUCT_ROUTES, DEPLOY_ROUTES } from '../src/data/deployRoutes.js';
import { linenProducts } from '../src/data/linenCatalog.js';
import {
  DEFAULT_LOCALE,
  HREFLANG,
  isLocalizedPage,
  LOCALIZED_GUIDES,
  LOCALIZED_LANDING_PAGES,
  LOCALIZED_PAGES,
  PARTLY_LOCALIZED_PAGES,
  localizedPageUrl,
  pageLocales,
  PREFIXED_LOCALES,
} from '../src/data/localeRoutes.js';
import { LANDING_TRANSLATIONS } from '../src/data/landingTranslations/index.js';
import { GUIDE_TRANSLATIONS } from '../src/data/guideTranslations/index.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outPath = path.join(__dirname, '../public/sitemap.xml');
const llmsPath = path.join(__dirname, '../public/llms.txt');

// The published guides, kept from the sitemap fetch so llms.txt can name and
// summarise them without asking the API twice.
let publishedUpdates = [];

// Derived the same way the deploy workflow derives what it renders, so a
// product added to the catalogue is listed here and prerendered without
// either list being edited.
const LINEN_CATEGORY_ROUTES = [
  ...new Set(linenProducts.map((item) => `/linen/${item.subcategory}`)),
];
const LINEN_PRODUCT_ROUTES = linenProducts.map(
  (item) => `/linen/${item.subcategory}/${item.slug}`
);

const STATIC_ROUTES = [
  { path: '', priority: '1.0' },
  { path: '/about', priority: '0.8' },
  { path: '/custom', priority: '0.7' },
  { path: '/export', priority: '0.7' },
  // A free calculator for importers (src/pages/TowelCalculator.jsx).
  { path: '/tools/towel-container-calculator', priority: '0.7' },
  // A free quotation comparison tool (src/pages/QuoteComparison.jsx).
  { path: '/tools/towel-quotation-comparison', priority: '0.7' },
  // A glossary of towel terms (src/pages/TowelGlossary.jsx).
  { path: '/resources/towel-glossary', priority: '0.7' },
  { path: '/contact', priority: '0.9' },
  // Standalone static microsite page (not a React route) — see
  // frontend/public/oshibori/index.html and the matching copy step in
  // deploy.yml's packaging job.
  { path: '/oshibori', priority: '0.6' },
  // Search-led landing pages — these are the pages we actively want
  // ranking for sourcing queries, so they sit just under /contact.
  ...SEO_LANDING_ROUTES.map((route) => ({ path: route, priority: '0.8' })),
  // Catalogue. Listing pages above their categories, categories above
  // individual products — the priority is only a hint about which of our
  // own pages matters more to us, not a ranking lever.
  { path: '/towels', priority: '0.8' },
  { path: '/linen', priority: '0.8' },
  { path: '/collections', priority: '0.7' },
  ...TOWEL_CATEGORY_ROUTES.map((route) => ({ path: route, priority: '0.7' })),
  ...LINEN_CATEGORY_ROUTES.map((route) => ({ path: route, priority: '0.7' })),
  ...TOWEL_PRODUCT_ROUTES.map((route) => ({ path: route, priority: '0.6' })),
  ...LINEN_PRODUCT_ROUTES.map((route) => ({ path: route, priority: '0.6' })),
];

// process.env, not import.meta.env — this is a plain Node script run
// outside Vite's transform pipeline, so it reads the raw environment
// variable the build container sets rather than Vite's client-side
// injected version.
const API_BASE = process.env.VITE_API_URL || 'https://api.kiranglobal-exports.com';

// The deploy sets REQUIRE_API. A local build can do without the API and
// just leave guides and market pages out of the sitemap, but a deploy that
// did the same would upload a sitemap without them, and the upload removes
// pages the build no longer has. So for a deploy a missing API is an error.

// Three tries, five seconds apart: the API has refused a deploy runner with
// a 403 that was gone a few minutes later, and with REQUIRE_API set a
// single refusal would otherwise fail the whole deploy.
// AbortSignal.timeout: a slow/unresponsive API (as opposed to one that
// refuses the connection outright) would otherwise hang this fetch — and
// the build step calling it — indefinitely, since plain fetch has no
// default timeout of its own.
async function fetchJson(apiPath) {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(`${API_BASE}${apiPath}`, { signal: AbortSignal.timeout(30_000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      // Two deploys on 2026-12-16 failed here with "fetch failed" while the
      // API answered normally from elsewhere: the runner's connection drops
      // now and then. Five tries over about a minute and a quarter.
      if (attempt >= 5) throw err;
      console.warn(`[generate-seo-files] ${apiPath}: ${err.message}, retrying (${attempt}/4)`);
      await new Promise((resolve) => setTimeout(resolve, 5_000 * 2 ** (attempt - 1)));
    }
  }
}

// Published updates, the same way: /hq is where they are written, so the
// list only exists in the database. Without this an article could be
// published and sit there with nothing telling Google it exists.
async function fetchUpdateRoutes() {
  try {
    // A post that repeats a landing page's topic names that page as its
    // canonical (src/data/consolidatedUpdates.js), so it is left out here:
    // a sitemap lists only the canonical URLs. A post too short to be
    // indexed (src/data/thinUpdates.js) is noindex, so it is left out too.
    const updates = (await fetchJson('/api/updates?limit=500'))
      .filter((u) => !CONSOLIDATED_UPDATES[u.slug] && !isThinUpdate(u));
    publishedUpdates = updates;
    if (!updates.length) return [];
    // lastmod is only ever a date the article really changed on: the
    // record's own updatedAt (falling back to publishedAt). Google ignores
    // a lastmod it finds to be unreliable, so static pages — which have no
    // such date — are left without one rather than stamped with build day.
    const toDate = (value) => {
      const d = new Date(value);
      return Number.isNaN(d.getTime()) ? null : d.toISOString().slice(0, 10);
    };
    const dated = updates.map((u) => ({
      slug: u.slug,
      lastmod: toDate(u.updatedAt) || toDate(u.publishedAt),
    }));
    const newest = dated.map((u) => u.lastmod).filter(Boolean).sort().pop() || null;
    return [
      { path: '/updates', priority: '0.6', lastmod: newest },
      ...dated.map((u) => ({
        path: `/updates/${u.slug}`,
        priority: '0.6',
        lastmod: u.lastmod,
      })),
    ];
  } catch (err) {
    if (process.env.REQUIRE_API) throw new Error(`could not fetch updates (${err.message})`);
    console.warn(`[generate-seo-files] could not fetch updates (${err.message}) — sitemap will omit them this build.`);
    return [];
  }
}

async function fetchActiveMarketRoutes() {
  try {
    const markets = await fetchJson('/api/markets/public');
    return markets.map((m) => ({ path: `/${m.slug}`, priority: '0.7' }));
  } catch (err) {
    if (process.env.REQUIRE_API) throw new Error(`could not fetch active markets (${err.message})`);
    console.warn(`[generate-seo-files] could not fetch active markets (${err.message}) — sitemap will omit market pages this build.`);
    return [];
  }
}

// A translated page is listed once per language, each entry naming every
// language version (the same set its <link rel="alternate" hreflang> tags
// carry — see SEO.jsx), at the slashed URL the server actually answers on.
function localizedEntries(route, priority, lastmod) {
  const path = route || '/';
  const locales = pageLocales(path);
  const alternates = [
    ...locales.map((code) => ({
      hreflang: HREFLANG[code],
      href: localizedPageUrl(siteConfig.siteUrl, path, code),
    })),
    {
      hreflang: 'x-default',
      href: localizedPageUrl(siteConfig.siteUrl, path, DEFAULT_LOCALE),
    },
  ];
  const links = alternates
    .map((a) => `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}"/>`)
    .join('\n');
  return locales.map(
    (code) =>
      `  <url>\n    <loc>${localizedPageUrl(siteConfig.siteUrl, path, code)}</loc>\n${links}${
        lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ''
      }\n    <priority>${priority}</priority>\n  </url>`
  );
}

// public/.htaccess redirects every untranslated page under a language
// prefix to its English URL, and it cannot import localeRoutes.js, so it
// carries its own copy of both lists. A page translated here but not added
// there would be redirected away from its own sitemap entry; fail the build
// instead of shipping that.
function checkHtaccessLocales() {
  const htaccess = readFileSync(path.join(__dirname, '../public/.htaccess'), 'utf-8');
  const pages = /RewriteCond \$2 !\^\(([^)]+)\)/.exec(htaccess)?.[1].split('|').sort();
  const prefixes = /RewriteRule \^\(([a-z|]+)\)\/\(\.\+\)\$/.exec(htaccess)?.[1].split('|').sort();
  const wantPages = LOCALIZED_PAGES.filter((p) => p !== '/').map((p) => p.slice(1)).sort();
  const wantPrefixes = [...PREFIXED_LOCALES].sort();
  const landing = /RewriteCond \$1\/\$2 !\^\(([^)]+)\)/.exec(htaccess)?.[1].split('|').sort();
  const wantLanding = Object.entries(PARTLY_LOCALIZED_PAGES)
    .flatMap(([page, locales]) => locales.map((locale) => `${locale}${page}`))
    .sort();
  if (
    String(pages) !== String(wantPages) ||
    String(prefixes) !== String(wantPrefixes) ||
    String(landing) !== String(wantLanding)
  ) {
    throw new Error(
      `public/.htaccess language redirect is out of step with src/data/localeRoutes.js:\n` +
        `  pages    .htaccess [${pages}] vs localeRoutes [${wantPages}]\n` +
        `  prefixes .htaccess [${prefixes}] vs localeRoutes [${wantPrefixes}]\n` +
        `  landing  .htaccess [${landing}] vs localeRoutes [${wantLanding}]`
    );
  }

  // And every translated page needs its copy, and no copy may sit there
  // unlisted (it would never be served).
  const listed = (pages) =>
    Object.entries(pages)
      .flatMap(([page, locales]) => locales.map((locale) => `${locale}${page}`))
      .sort();
  const haveLanding = Object.entries(LANDING_TRANSLATIONS)
    .flatMap(([locale, { pages: copy }]) => Object.keys(copy).map((key) => `${locale}/${key}`))
    .sort();
  const haveGuides = Object.entries(GUIDE_TRANSLATIONS)
    .flatMap(([locale, { guides }]) => Object.keys(guides).map((slug) => `${locale}/updates/${slug}`))
    .sort();
  for (const [name, have, want] of [
    ['landingTranslations', haveLanding, listed(LOCALIZED_LANDING_PAGES)],
    ['guideTranslations', haveGuides, listed(LOCALIZED_GUIDES)],
  ]) {
    if (String(have) !== String(want)) {
      throw new Error(
        `src/data/${name} is out of step with localeRoutes.js:\n` +
          `  copy   [${have}]\n  listed [${want}]`
      );
    }
  }
}

// llms.txt: a plain-text map of the site for AI assistants and the tools
// that feed them (llmstxt.org). It is built from the same data as the pages
// and the sitemap, so it cannot drift from them, and it says nothing the
// pages do not already say. No AI provider has confirmed that it reads this
// file; it costs nothing to publish and makes the site's structure explicit.
function buildLlmsTxt() {
  const site = siteConfig.siteUrl;
  const link = (href) => `${site}${href.endsWith('/') ? href : `${href}/`}`;
  const groups = getLandingPageGroups();
  const oneLine = (text) => String(text || '').replace(/\s+/g, ' ').trim();
  const item = (title, href, note) => `- [${title}](${link(href)})${note ? `: ${oneLine(note)}` : ''}`;

  const lines = [
    `# ${siteConfig.brandName}`,
    '',
    '> International exporter and supplier of premium towels and linen from India, serving hospitality, retail and private-label buyers worldwide.',
    '',
    `Based in Jaipur, Rajasthan, India. Email ${siteConfig.contact.email}. Buyers send the product, size, GSM and quantity they need, and the export team replies with an FOB quotation.`,
    '',
    '## Start here',
    item('Contact the export team', '/contact', 'Send a specification and quantity for an FOB quotation.'),
    item('Towels', '/towels', 'The towel catalogue.'),
    item('Linen', '/linen', 'The linen catalogue.'),
    item('Export capability', '/export', 'Sourcing guides by destination and by requirement, and the free tools.'),
    '',
    '## Free tools',
    item(
      'Towel container loading and weight calculator',
      '/tools/towel-container-calculator',
      'Cartons per 20ft, 40ft and 40ft high-cube container from the carton size; towel weight from size and GSM, including pounds per dozen.'
    ),
    item(
      'Towel quotation comparison tool',
      '/tools/towel-quotation-comparison',
      'Puts two towel quotations on one basis: weight of one towel, price per piece whether quoted per piece, dozen or kilogram, and FOB against CIF.'
    ),
    item(
      'Towel glossary',
      '/resources/towel-glossary',
      'Plain-English definitions of the terms on towel quotations, spec sheets and shipping documents: GSM, terry, pile, ring-spun, lab dip, AQL, FOB and more.'
    ),
    '',
    '## Sourcing guides by destination',
    ...groups.export.map((p) => item(p.label, p.href, p.blurb)),
    '',
    '## Sourcing guides by requirement',
    ...groups.solutions.map((p) => item(p.label, p.href, p.blurb)),
  ];

  if (publishedUpdates.length) {
    lines.push('', '## Buyer guides');
    publishedUpdates.forEach((u) => lines.push(item(u.title, `/updates/${u.slug}`, u.excerpt)));
  }
  return `${lines.join('\n')}\n`;
}

async function main() {
  checkHtaccessLocales();
  const [marketRoutes, updateRoutes] = await Promise.all([
    fetchActiveMarketRoutes(),
    fetchUpdateRoutes(),
  ]);
  const routes = [...STATIC_ROUTES, ...marketRoutes, ...updateRoutes];

  // A page in the sitemap that the deploy does not render and ship is a link
  // to a 404. Every static route here must be in DEPLOY_ROUTES, apart from
  // the home page and the standalone /oshibori page, which the workflow
  // copies in on their own.
  const shipped = new Set(DEPLOY_ROUTES);
  const unshipped = STATIC_ROUTES.map((r) => r.path).filter(
    (route) => route && route !== '/oshibori' && !shipped.has(route)
  );
  if (unshipped.length) {
    throw new Error(
      `in the sitemap but not in DEPLOY_ROUTES (src/data/deployRoutes.js), so the deploy would never ship them: ${unshipped.join(', ')}`
    );
  }

  // .htaccess 301-redirects every prerendered route to its trailing-slash
  // form to keep one canonical URL per page (see the matching note in
  // SEO.jsx) — a sitemap entry without the slash would just send Google
  // through that redirect on every crawl instead of naming the final URL.
  const withTrailingSlash = (route) => (!route || route === '/' ? '/' : `${route.replace(/\/+$/, '')}/`);

  const entries = routes.flatMap(({ path: route, priority, lastmod }) =>
    isLocalizedPage(route || '/')
      ? localizedEntries(route, priority, lastmod)
      : [
          `  <url>\n    <loc>${siteConfig.siteUrl}${withTrailingSlash(route)}</loc>${
            lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ''
          }\n    <priority>${priority}</priority>\n  </url>`,
        ]
  );

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`;

  writeFileSync(outPath, xml, 'utf-8');
  console.log(`[generate-seo-files] wrote ${entries.length} indexable URLs to public/sitemap.xml`);

  writeFileSync(llmsPath, buildLlmsTxt(), 'utf-8');
  console.log('[generate-seo-files] wrote public/llms.txt');
}

main();
