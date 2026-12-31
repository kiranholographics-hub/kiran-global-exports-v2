// Which buyer guides (content-drafts/*.md, served at /updates/:slug) belong
// with which landing pages. One list, read both ways: an article shows its
// landing pages under "Related sourcing guides", and a landing page shows
// the articles that name it under "Further reading".
//
// Kept here rather than as links inside the article bodies because the
// body renderer deliberately has no inline links (see UpdateDetail.jsx).
// Titles must match the `title:` line of the draft they point at.

import { getSeoLandingPage } from './seoLandingPages.js';

const ARTICLE_GUIDES = [
  {
    slug: 'how-to-import-towels-from-india-step-by-step',
    title: 'How to import towels from India — a step-by-step plan for a first order',
    pages: [
      'solutions/cotton-towel-manufacturer-india',
      'solutions/towel-exporter-jaipur',
      'solutions/private-label-towel-manufacturer',
      'solutions/bulk-hotel-towels',
      'export/usa-cotton-towel-supplier',
      'export/uk-cotton-towel-supplier',
      'export/australia-cotton-towel-supplier',
      'export/canada-cotton-towel-supplier',
    ],
  },
  {
    slug: 'importing-towels-and-bed-linen-from-india-into-the-eu',
    title: 'Importing towels and bed linen from India into the EU — labels, product safety and duty',
    pages: [
      'export/germany-cotton-towel-supplier',
      'export/netherlands-cotton-towel-supplier',
      'export/france-cotton-towel-supplier',
      'export/spain-cotton-towel-supplier',
      'export/italy-cotton-towel-supplier',
      'export/sweden-cotton-towel-supplier',
      'export/denmark-cotton-towel-supplier',
      'export/poland-cotton-towel-supplier',
    ],
  },
  {
    slug: 'hotel-bed-linen-percale-or-sateen-and-thread-count',
    title: 'Hotel bed linen — percale or sateen, and what thread count actually tells you',
    pages: [
      'solutions/organic-cotton-linen-manufacturer',
      'solutions/hotel-towel-manufacturer',
      'solutions/bulk-hotel-towels',
      'solutions/hotel-towels-supplier-what-to-check',
    ],
  },
  {
    slug: 'what-to-send-a-towel-manufacturer-when-you-ask-for-a-quote',
    title: 'What to send a towel manufacturer when you ask for a quote',
    pages: [
      'solutions/cotton-towel-manufacturer-india',
      'solutions/private-label-towel-manufacturer',
      'solutions/bulk-hotel-towels',
      'export/canada-cotton-towel-supplier',
      'export/south-korea-cotton-towel-supplier',
    ],
  },
  {
    slug: 'how-to-specify-a-hotel-towel',
    title: 'How to specify a hotel towel',
    pages: [
      'solutions/dobby-border-towel-manufacturer',
      'solutions/hotel-towel-manufacturer',
      'solutions/bulk-hotel-towels',
      'solutions/hotel-towels-supplier-what-to-check',
      'export/uae-cotton-towel-supplier',
      'export/saudi-arabia-cotton-towel-supplier',
      'export/qatar-cotton-towel-supplier',
      'export/france-cotton-towel-supplier',
      'solutions/bath-mat-manufacturer',
      'solutions/bath-towel-manufacturer',
      'solutions/hand-face-towels-wholesale',
      'solutions/hotel-linen-supplier',
      'solutions/white-towel-manufacturer',
    ],
  },
  {
    slug: 'zero-twist-ringspun-waffle-which-towel-construction-suits-which-buyer',
    title: 'Zero twist, ringspun, waffle: which towel construction suits which buyer',
    pages: [
      'solutions/zero-twist-towel-manufacturer',
      'solutions/dobby-border-towel-manufacturer',
      'solutions/hotel-towel-manufacturer',
      'solutions/hotel-pool-towels',
      'export/denmark-cotton-towel-supplier',
      'export/italy-cotton-towel-supplier',
      'export/israel-cotton-towel-supplier',
      'solutions/kitchen-towel-manufacturer',
      'solutions/waffle-towel-manufacturer',
      'solutions/spa-towel-manufacturer',
      'solutions/bath-towel-manufacturer',
      'solutions/one-side-terry-towel-manufacturer',
      'solutions/luxury-towel-manufacturer',
    ],
  },
  {
    slug: 'what-fob-actually-means-when-buying-towels-from-india',
    title: "What FOB actually means when you're buying towels from India",
    pages: [
      'solutions/cotton-towel-manufacturer-india',
      'solutions/bulk-hotel-towels',
      'export/south-africa-cotton-towel-supplier',
      'export/chile-cotton-towel-supplier',
      'export/south-america-cotton-towel-supplier',
    ],
  },
  {
    slug: 'oeko-tex-gots-bsci-iso-what-each-certification-actually-means',
    title: 'OEKO-TEX, GOTS, BSCI, ISO: what each certification actually means for you',
    pages: [
      'solutions/hotel-towels-supplier-what-to-check',
      'solutions/organic-cotton-linen-manufacturer',
      'solutions/cotton-towel-manufacturer-india',
      'export/germany-cotton-towel-supplier',
      'export/sweden-cotton-towel-supplier',
      'solutions/bed-sheet-manufacturer',
    ],
  },
  {
    slug: 'hotel-towel-gsm-guide',
    title: '400 GSM vs 500 GSM vs 600 GSM towels — which is right for a hotel?',
    pages: [
      'solutions/bulk-hotel-towels',
      'solutions/hotel-towel-manufacturer',
      'export/uae-cotton-towel-supplier',
      'export/qatar-cotton-towel-supplier',
      'export/poland-cotton-towel-supplier',
      'export/peru-cotton-towel-supplier',
      'solutions/bath-towel-manufacturer',
      'solutions/hand-face-towels-wholesale',
      'solutions/luxury-towel-manufacturer',
      'solutions/hotel-linen-supplier',
      'solutions/white-towel-manufacturer',
    ],
  },
  {
    slug: 'cotton-towels-for-hotels-spas-salons',
    title: 'How to choose cotton towels for hotels, spas and salons',
    pages: [
      'solutions/hotel-towel-manufacturer',
      'solutions/bathrobe-manufacturer',
      'solutions/hotel-pool-towels',
      'export/spain-cotton-towel-supplier',
      'export/mexico-cotton-towel-supplier',
      'export/colombia-cotton-towel-supplier',
      'solutions/spa-towel-manufacturer',
    ],
  },
  {
    slug: 'lab-dip-and-colour-matching-explained',
    title: 'What is a lab dip? Colour matching explained',
    pages: [
      'solutions/hotel-towel-manufacturer',
      'solutions/private-label-towel-manufacturer',
      'solutions/bulk-hotel-towels',
      'export/japan-cotton-towel-supplier',
      'export/saudi-arabia-cotton-towel-supplier',
      'export/france-cotton-towel-supplier',
      'solutions/kitchen-towel-manufacturer',
      'solutions/bath-mat-manufacturer',
      'solutions/custom-logo-towels',
      'solutions/coloured-towel-manufacturer',
      'solutions/hand-face-towels-wholesale',
      'solutions/bed-sheet-manufacturer',
    ],
  },
  {
    slug: 'reading-a-pre-shipment-sample-properly',
    title: 'Reading a pre-shipment sample properly',
    pages: [
      'solutions/hotel-towels-supplier-what-to-check',
      'solutions/bulk-hotel-towels',
      'solutions/dobby-border-towel-manufacturer',
      'solutions/hotel-towel-manufacturer',
    ],
  },
  {
    slug: 'private-label-vs-white-label',
    title: 'Private label vs white label — what is actually being customised',
    pages: [
      'solutions/private-label-towel-manufacturer',
      'export/denmark-cotton-towel-supplier',
      'export/italy-cotton-towel-supplier',
      'export/south-korea-cotton-towel-supplier',
    ],
  },
  {
    slug: 'container-loading-for-towels',
    title: 'Container loading for towels — what actually decides what fits',
    pages: [
      'solutions/bulk-hotel-towels',
      'solutions/cotton-towel-manufacturer-india',
      'export/new-zealand-cotton-towel-supplier',
      'export/netherlands-cotton-towel-supplier',
      'export/south-america-cotton-towel-supplier',
      'solutions/beach-towel-manufacturer',
    ],
  },
  {
    slug: 'organic-cotton-vs-conventional-quotation',
    title: 'What changes in a quotation when a buyer asks for organic cotton',
    pages: [
      'solutions/organic-cotton-linen-manufacturer',
      'export/sweden-cotton-towel-supplier',
      'export/germany-cotton-towel-supplier',
      'solutions/bed-sheet-manufacturer',
      'solutions/table-linen-manufacturer',
    ],
  },
  {
    slug: 'what-sample-first-actually-protects-against',
    title: 'What "sample-first" actually protects a buyer from, and what it cannot',
    pages: [
      'solutions/hotel-towels-supplier-what-to-check',
      'solutions/private-label-towel-manufacturer',
      'solutions/bulk-hotel-towels',
      'solutions/cotton-towel-manufacturer-india',
    ],
  },
  {
    slug: 'keeping-a-towel-reorder-consistent',
    title: 'Keeping a reorder consistent — what to keep on file, and what to ask before a second order',
    pages: [
      'solutions/hotel-towel-manufacturer',
      'solutions/bulk-hotel-towels',
      'solutions/private-label-towel-manufacturer',
      'solutions/hotel-towels-supplier-what-to-check',
      'export/japan-cotton-towel-supplier',
      'export/oman-cotton-towel-supplier',
      'export/netherlands-cotton-towel-supplier',
      'export/canada-cotton-towel-supplier',
      'solutions/bath-mat-manufacturer',
      'solutions/coloured-towel-manufacturer',
    ],
  },
  {
    slug: 'importing-cotton-towels-from-india-into-the-us',
    title: 'Importing cotton towels from India into the US — what the importer of record handles',
    pages: [
      'export/usa-cotton-towel-supplier',
      'solutions/cotton-towel-manufacturer-india',
      'solutions/private-label-towel-manufacturer',
      'solutions/beach-towel-manufacturer',
      'solutions/kitchen-towel-manufacturer',
    ],
  },
  {
    slug: 'terry-vs-woven-towels',
    title: 'Terry vs woven towels — what the construction difference actually changes',
    pages: [
      'solutions/hotel-towel-manufacturer',
      'solutions/hotel-pool-towels',
      'solutions/bathrobe-manufacturer',
      'solutions/zero-twist-towel-manufacturer',
      'export/spain-cotton-towel-supplier',
      'export/brazil-cotton-towel-supplier',
      'solutions/kitchen-towel-manufacturer',
      'solutions/bath-mat-manufacturer',
      'solutions/waffle-towel-manufacturer',
      'solutions/one-side-terry-towel-manufacturer',
      'solutions/jacquard-towel-manufacturer',
    ],
  },
  {
    slug: 'reading-a-towel-spec-sheet',
    title: 'Reading a towel spec sheet — what each line is actually promising',
    pages: [
      'solutions/hotel-towel-manufacturer',
      'solutions/bulk-hotel-towels',
      'solutions/private-label-towel-manufacturer',
      'solutions/hotel-towels-supplier-what-to-check',
      'export/japan-cotton-towel-supplier',
      'export/south-korea-cotton-towel-supplier',
    ],
  },
  {
    slug: 'what-a-certificate-of-origin-proves',
    title: 'What a certificate of origin does and does not prove',
    pages: [
      'solutions/cotton-towel-manufacturer-india',
      'export/australia-cotton-towel-supplier',
      'export/norway-cotton-towel-supplier',
      'export/usa-cotton-towel-supplier',
      'export/uk-cotton-towel-supplier',
    ],
  },
  {
    slug: 'briefing-private-label-packaging',
    title: 'Briefing packaging for a private label towel order — what to decide before the sample',
    pages: [
      'solutions/private-label-towel-manufacturer',
      'solutions/cotton-towel-manufacturer-india',
      'export/usa-cotton-towel-supplier',
      'export/uk-cotton-towel-supplier',
      'export/canada-cotton-towel-supplier',
      'solutions/kitchen-towel-manufacturer',
      'solutions/beach-towel-manufacturer',
      'solutions/cushion-cover-manufacturer',
      'solutions/apron-manufacturer',
    ],
  },
  {
    slug: 'payment-terms-importing-towels-from-india',
    title: 'Payment terms for importing towels from India — T/T, letter of credit and collection compared',
    pages: [
      'solutions/cotton-towel-manufacturer-india',
      'solutions/bulk-hotel-towels',
      'solutions/private-label-towel-manufacturer',
      'export/usa-cotton-towel-supplier',
    ],
  },
  {
    slug: 'towel-minimum-order-quantity-explained',
    title: 'Towel MOQ explained — what sets a minimum order and what can lower it',
    pages: [
      'solutions/private-label-towel-manufacturer',
      'solutions/cotton-towel-manufacturer-india',
      'solutions/bulk-hotel-towels',
      'solutions/dobby-border-towel-manufacturer',
      'export/usa-cotton-towel-supplier',
    ],
  },
  {
    slug: 'export-documents-for-a-towel-shipment-from-india',
    title: 'Export documents for a towel shipment from India — what each one is for and what must match',
    pages: [
      'solutions/cotton-towel-manufacturer-india',
      'solutions/bulk-hotel-towels',
      'export/norway-cotton-towel-supplier',
      'export/uk-cotton-towel-supplier',
      'export/usa-cotton-towel-supplier',
    ],
  },
  {
    slug: 'receiving-a-container-of-towels-what-to-check-on-arrival',
    title: 'Receiving a container of towels from India — what to check on arrival and how to raise a problem',
    pages: [
      'solutions/cotton-towel-manufacturer-india',
      'solutions/bulk-hotel-towels',
      'solutions/hotel-towels-supplier-what-to-check',
      'export/usa-cotton-towel-supplier',
      'export/uk-cotton-towel-supplier',
    ],
  },
  {
    slug: 'compare-towel-quotations-like-for-like',
    title: 'How to compare two towel quotations like for like — weight, price basis and landed cost',
    pages: [
      'solutions/cotton-towel-manufacturer-india',
      'solutions/bulk-hotel-towels',
      'solutions/hotel-towels-supplier-what-to-check',
      'solutions/private-label-towel-manufacturer',
      'export/usa-cotton-towel-supplier',
    ],
  },
  {
    slug: 'pre-shipment-inspection-for-a-towel-order',
    title: 'Pre-shipment inspection for a towel order — what an AQL inspection checks and how to read the result',
    pages: [
      'solutions/cotton-towel-manufacturer-india',
      'solutions/bulk-hotel-towels',
      'solutions/hotel-towels-supplier-what-to-check',
      'solutions/private-label-towel-manufacturer',
      'export/usa-cotton-towel-supplier',
    ],
  },
  {
    slug: 'towel-defects-explained-and-how-to-classify-them',
    title: 'Towel defects explained — slubs, missing pile, oil marks and shade variation, and how to classify them',
    pages: [
      'solutions/hotel-towels-supplier-what-to-check',
      'solutions/bulk-hotel-towels',
      'solutions/cotton-towel-manufacturer-india',
      'solutions/private-label-towel-manufacturer',
      'export/uk-cotton-towel-supplier',
    ],
  },
  {
    slug: 'why-new-towels-dont-absorb-and-how-to-specify-absorbency',
    title: "Why new towels don't absorb well — and how to specify and test towel absorbency",
    pages: [
      'solutions/hotel-towels-supplier-what-to-check',
      'solutions/bulk-hotel-towels',
      'solutions/zero-twist-towel-manufacturer',
      'solutions/hotel-towel-manufacturer',
      'solutions/cotton-towel-manufacturer-india',
    ],
  },
  {
    slug: 'terry-towel-pile-loops-pick-count-and-pile-height',
    title: 'Terry towel pile explained — loops, pick count and pile height, and what they change',
    pages: [
      'solutions/hotel-towels-supplier-what-to-check',
      'solutions/bulk-hotel-towels',
      'solutions/zero-twist-towel-manufacturer',
      'solutions/hotel-towel-manufacturer',
      'solutions/cotton-towel-manufacturer-india',
    ],
  },
  {
    slug: 'yarn-dyed-or-piece-dyed-towels-what-the-dyeing-method-changes',
    title: 'Yarn-dyed or piece-dyed towels — what the dyeing method changes for stripes, borders and solid colours',
    pages: [
      'solutions/hotel-towels-supplier-what-to-check',
      'solutions/private-label-towel-manufacturer',
      'solutions/dobby-border-towel-manufacturer',
      'solutions/hotel-pool-towels',
      'solutions/cotton-towel-manufacturer-india',
      'solutions/coloured-towel-manufacturer',
      'solutions/jacquard-towel-manufacturer',
      'solutions/white-towel-manufacturer',
    ],
  },
  {
    slug: 'how-many-towels-does-a-hotel-need-par-levels-and-quantity',
    title: 'How many towels does a hotel need? Par levels and a worked quantity calculation',
    pages: [
      'solutions/bulk-hotel-towels',
      'solutions/hotel-towels-supplier-what-to-check',
      'solutions/hotel-towel-manufacturer',
      'solutions/hotel-pool-towels',
      'solutions/cotton-towel-manufacturer-india',
      'solutions/hotel-linen-supplier',
      'solutions/white-towel-manufacturer',
    ],
  },
  {
    slug: 'bamboo-towels-what-the-label-must-say',
    title: 'Bamboo towels — what the label must say, and what a bamboo-cotton blend changes',
    pages: [
      'solutions/private-label-towel-manufacturer',
      'solutions/cotton-towel-manufacturer-india',
      'export/usa-cotton-towel-supplier',
      'export/canada-cotton-towel-supplier',
      'export/uk-cotton-towel-supplier',
      'solutions/bamboo-towel-manufacturer',
    ],
  },
  {
    slug: 'logo-on-towels-woven-embroidered-or-heat-transfer',
    title: 'Putting a logo on towels — woven, embroidered or heat-transfer, and how to choose',
    pages: [
      'solutions/private-label-towel-manufacturer',
      'solutions/hotel-towel-manufacturer',
      'solutions/bulk-hotel-towels',
      'solutions/hotel-pool-towels',
      'solutions/dobby-border-towel-manufacturer',
      'solutions/beach-towel-manufacturer',
      'solutions/custom-logo-towels',
      'solutions/jacquard-towel-manufacturer',
      'solutions/apron-manufacturer',
    ],
  },
  {
    slug: 'cotton-origin-names-on-a-towel-quote',
    title: 'Egyptian, Pima, Supima or Indian cotton towels — what the cotton name on a quote tells you',
    pages: [
      'solutions/cotton-towel-manufacturer-india',
      'solutions/hotel-towel-manufacturer',
      'solutions/hotel-towels-supplier-what-to-check',
      'solutions/private-label-towel-manufacturer',
      'export/usa-cotton-towel-supplier',
      'solutions/luxury-towel-manufacturer',
    ],
  },
  {
    slug: 'choosing-an-incoterm-for-a-towel-container',
    title: 'Choosing an Incoterm for a towel container — FOB, FCA, CFR, CIF and DAP compared',
    pages: [
      'solutions/cotton-towel-manufacturer-india',
      'solutions/bulk-hotel-towels',
      'solutions/private-label-towel-manufacturer',
      'export/usa-cotton-towel-supplier',
      'export/uae-cotton-towel-supplier',
    ],
  },
  {
    slug: 'how-to-read-a-towel-test-report',
    title: 'How to read a towel test report — which tests to ask for and what the report must show',
    pages: [
      'solutions/cotton-towel-manufacturer-india',
      'solutions/hotel-towels-supplier-what-to-check',
      'solutions/bulk-hotel-towels',
      'solutions/hotel-towel-manufacturer',
      'export/germany-cotton-towel-supplier',
    ],
  },
  {
    slug: 'hs-code-for-towels-what-the-code-covers-and-how-to-confirm-it',
    title: 'Towel HS code: 6302.60 for cotton terry towels',
    pages: [
      'solutions/cotton-towel-manufacturer-india',
      'export/usa-cotton-towel-supplier',
      'export/uk-cotton-towel-supplier',
      'export/germany-cotton-towel-supplier',
      'export/netherlands-cotton-towel-supplier',
    ],
  },
  {
    slug: 'verify-a-towel-exporter-in-india-before-you-pay',
    title: "How to verify a towel exporter in India before you pay — a buyer's checklist",
    pages: [
      'solutions/cotton-towel-manufacturer-india',
      'solutions/hotel-towels-supplier-what-to-check',
      'solutions/private-label-towel-manufacturer',
      'export/usa-cotton-towel-supplier',
      'export/uk-cotton-towel-supplier',
    ],
  },
  {
    slug: 'hotel-towel-replacement-cycles',
    title: 'Hotel towel replacement cycles — how often towels are rebought, and why it matters when you specify',
    pages: [
      'solutions/hotel-towel-manufacturer',
      'solutions/bulk-hotel-towels',
      'solutions/hotel-towels-supplier-what-to-check',
      'export/uae-cotton-towel-supplier',
    ],
  },
  {
    slug: 'how-to-choose-hotel-bathrobes',
    title: 'How to choose hotel bathrobes: collar, fabric, weight, size',
    pages: [
      'solutions/bathrobe-manufacturer',
      'solutions/hotel-towel-manufacturer',
      'solutions/private-label-towel-manufacturer',
      'export/uae-cotton-towel-supplier',
      'solutions/spa-towel-manufacturer',
    ],
  },
  {
    slug: 'combed-carded-ringspun-cotton-towel-yarn',
    title: 'Combed, carded or ringspun: what towel yarn changes',
    pages: [
      'solutions/cotton-towel-manufacturer-india',
      'solutions/zero-twist-towel-manufacturer',
      'solutions/hotel-towel-manufacturer',
      'solutions/private-label-towel-manufacturer',
      'solutions/luxury-towel-manufacturer',
    ],
  },
  {
    slug: 'where-towels-and-linen-are-made-in-india',
    title: 'Where towels are made in India: Solapur, Karur, Panipat',
    pages: [
      'solutions/cotton-towel-manufacturer-india',
      'solutions/solapur-towel-manufacturer',
      'solutions/towel-exporter-jaipur',
      'solutions/organic-cotton-linen-manufacturer',
      'solutions/bathrobe-manufacturer',
      'solutions/bed-sheet-manufacturer',
      'solutions/table-linen-manufacturer',
      'solutions/cushion-cover-manufacturer',
      'solutions/hotel-linen-supplier',
    ],
  },
  {
    slug: 'terry-towel-manufacturing-process',
    title: 'Terry towel manufacturing process — from yarn to carton, and what to check at each stage',
    pages: [
      'solutions/cotton-towel-manufacturer-india',
      'solutions/solapur-towel-manufacturer',
      'solutions/bath-towel-manufacturer',
      'solutions/one-side-terry-towel-manufacturer',
      'solutions/hotel-towel-manufacturer',
    ],
  },
  {
    slug: 'towel-labelling-requirements-uk-eu',
    title: 'Towel labelling requirements for the UK and EU — fibre content, care symbols and GPSR details',
    pages: [
      'solutions/private-label-towel-manufacturer',
      'solutions/custom-logo-towels',
      'solutions/bath-towel-manufacturer',
      'solutions/hand-face-towels-wholesale',
      'export/uk-cotton-towel-supplier',
      'export/germany-cotton-towel-supplier',
      'export/netherlands-cotton-towel-supplier',
      'export/france-cotton-towel-supplier',
    ],
  },
  {
    slug: 'what-do-hotels-use-to-get-towels-white',
    title: 'What do hotels use to get towels white? The wash process, and what the towel must be built for',
    pages: [
      'solutions/white-towel-manufacturer',
      'solutions/hotel-towel-manufacturer',
      'solutions/bulk-hotel-towels',
      'solutions/hotel-pool-towels',
      'solutions/zero-twist-towel-manufacturer',
    ],
  },
  {
    slug: 'why-do-new-towels-shed-lint',
    title: 'Why do new towels shed lint? Causes and what to specify',
    pages: [
      'solutions/bath-towel-manufacturer',
      'solutions/hotel-towel-manufacturer',
      'solutions/coloured-towel-manufacturer',
      'solutions/luxury-towel-manufacturer',
      'solutions/zero-twist-towel-manufacturer',
    ],
  },
];

export function getLandingPagesForArticle(articleSlug) {
  const guide = ARTICLE_GUIDES.find((g) => g.slug === articleSlug);
  if (!guide) return [];
  return guide.pages
    .map((key) => {
      const [section, slug] = key.split('/');
      const page = getSeoLandingPage(section, slug);
      return page && { href: `/${key}`, label: page.seoTitle };
    })
    .filter(Boolean);
}

// Free tools that go with an article, shown beside its related sourcing
// guides. Kept apart from ARTICLE_GUIDES, which maps articles to landing
// pages, so the tool page is not mistaken for one.
const ARTICLE_TOOLS = {
  'container-loading-for-towels': ['towel-container-calculator'],
  'hotel-towel-gsm-guide': ['towel-container-calculator'],
  'towel-minimum-order-quantity-explained': ['towel-container-calculator'],
  'compare-towel-quotations-like-for-like': ['towel-quotation-comparison', 'towel-container-calculator'],
  'what-fob-actually-means-when-buying-towels-from-india': ['towel-quotation-comparison'],
  'what-to-send-a-towel-manufacturer-when-you-ask-for-a-quote': ['towel-container-calculator'],
  'how-many-towels-does-a-hotel-need-par-levels-and-quantity': ['towel-container-calculator'],
};

const TOOLS = {
  'towel-container-calculator': {
    href: '/tools/towel-container-calculator',
    label: 'Free tool: towel container loading and weight calculator',
  },
  'towel-quotation-comparison': {
    href: '/tools/towel-quotation-comparison',
    label: 'Free tool: towel quotation comparison',
  },
};

export function getToolsForArticle(articleSlug) {
  return (ARTICLE_TOOLS[articleSlug] || []).map((key) => TOOLS[key]);
}

export function getArticlesForLandingPage(section, slug) {
  const key = `${section}/${slug}`;
  return ARTICLE_GUIDES
    .filter((g) => g.pages.includes(key))
    .map((g) => ({ href: `/updates/${g.slug}`, label: g.title }));
}
