// Short posts written in /hq that target the same search as a landing
// page. Each one competed with the page it duplicates: for "towel supplier
// USA" Google saw the /export page, the /usa market page and two 500-word
// posts saying much the same, and ranked none of them well. Three of them
// were exact copies ("-2" slugs).
//
// The post stays online (it is linked from social posts and the updates
// list), but its canonical names the landing page, it leaves the sitemap
// and llms.txt, and it opens with a link to that page. Search signals for
// the topic then gather on one page instead of being split.
//
// Plain JavaScript with no imports, because generate-seo-files.js reads it
// in Node as well. A new /hq post that repeats a landing page's topic
// belongs here too; a genuine guide (a question the landing page does not
// answer) does not.

export const CONSOLIDATED_UPDATES = {
  // USA
  'bath-towel-exports-to-the-usa-cotton-bath-towels-for-importers-and-hotels': '/export/usa-cotton-towel-supplier',
  'cotton-towels-and-linen-for-importers-in-the-usa': '/export/usa-cotton-towel-supplier',
  // Canada
  'terry-towel-exports-to-canada-cotton-terry-towels-for-importers-and-hotels': '/export/canada-cotton-towel-supplier',
  'cotton-towels-and-linen-for-importers-in-canada': '/export/canada-cotton-towel-supplier',
  // Australia (one post published twice)
  'spa-and-hotel-towel-supplier-for-australia': '/export/australia-cotton-towel-supplier',
  'spa-and-hotel-towel-supplier-for-australia-2': '/export/australia-cotton-towel-supplier',
  // Poland (one post published twice, plus a second post)
  'hotel-towel-exports-to-poland-cotton-towels-for-hotels-and-distributors': '/export/poland-cotton-towel-supplier',
  'hotel-towel-exports-to-poland-cotton-towels-for-hotels-and-distributors-2': '/export/poland-cotton-towel-supplier',
  'cotton-towels-and-linen-for-importers-in-poland': '/export/poland-cotton-towel-supplier',
  // Norway (one post published twice)
  'bath-towel-exports-to-norway-cotton-bath-towels-for-importers-and-hotels': '/export/norway-cotton-towel-supplier',
  'bath-towel-exports-to-norway-cotton-bath-towels-for-importers-and-hotels-2': '/export/norway-cotton-towel-supplier',
  // Sweden
  'towel-exports-to-sweden-how-we-ship-cotton-towels-from-india': '/export/sweden-cotton-towel-supplier',
  // Finland has no /export page; its market page is the one to keep.
  'cotton-towels-and-linen-for-importers-in-finland': '/finland',
  // South America
  'towel-exports-to-south-america-brazil-chile-colombia-peru-and-argentina': '/export/south-america-cotton-towel-supplier',
  'cotton-towels-and-linen-for-importers-in-south-america': '/export/south-america-cotton-towel-supplier',
  // India manufacturer
  'towel-manufacturer-and-exporter-in-india-woven-in-solapur-since-1972': '/solutions/cotton-towel-manufacturer-india',
  'bath-towel-exports-from-india-cotton-bath-towels-for-importers-worldwide': '/solutions/cotton-towel-manufacturer-india',
  // Hotel and spa towels
  'spa-and-hotel-towel-supplier-in-india-for-buyers-worldwide': '/solutions/hotel-towel-manufacturer',
  // Zero twist (one of these had the landing page's exact title)
  'zero-twist-towel-manufacturer-in-india': '/solutions/zero-twist-towel-manufacturer',
  'zero-twist-cotton-towels-softer-faster-drying-terry-for-hotels-and-spas': '/solutions/zero-twist-towel-manufacturer',
  // Organic linen
  'organic-cotton-linen-from-karur-india-gots-certified-home-textiles': '/solutions/organic-cotton-linen-manufacturer',
  'gots-certified-organic-cotton-linen-now-available-for-importers': '/solutions/organic-cotton-linen-manufacturer',
  // Jaipur office
  'our-export-office-in-jaipur-your-contact-for-towels-and-linen-from-india': '/solutions/towel-exporter-jaipur',

  // December 2026 /hq posts (150-300 words each) that repeat a landing
  // page's search; two are "-2" copies of another post. The older
  // country posts with their own angle (Dubai bath mats, South America
  // pool season, zero twist spec for the USA) keep their own page.
  // India manufacturer
  'towel-manufacturers-in-india': '/solutions/cotton-towel-manufacturer-india',
  'terry-towel-exporters-in-india': '/solutions/cotton-towel-manufacturer-india',
  // Solapur
  'solapur-terry-towels-woven-in-india-s-towel-city-since-1972': '/solutions/solapur-towel-manufacturer',
  // Hotel towels
  'white-hotel-towel-manufacturer-in-india': '/solutions/hotel-towel-manufacturer',
  'towels-and-linen-for-vacation-rentals-from-india': '/solutions/hotel-towel-manufacturer',
  'towels-and-linen-for-vacation-rentals-from-india-2': '/solutions/hotel-towel-manufacturer',
  // Bulk / wholesale
  'hotel-towels-wholesale-supplier': '/solutions/bulk-hotel-towels',
  'wholesale-towels-from-india': '/solutions/bulk-hotel-towels',
  // Custom / private label
  'custom-towel-manufacturer-in-india': '/solutions/private-label-towel-manufacturer',
  // Bathrobes
  'cotton-bathrobe-manufacturer-in-india': '/solutions/bathrobe-manufacturer',
  'bathrobe-manufacturer-in-india-choosing-the-right-style': '/solutions/bathrobe-manufacturer',
  // Dobby border
  'hotel-border-towel-manufacturer-in-india': '/solutions/dobby-border-towel-manufacturer',
  // Organic linen
  'organic-cotton-bed-linen-wholesale': '/solutions/organic-cotton-linen-manufacturer',
  'bed-sheet-manufacturers-in-india-organic-cotton-made-to-spec': '/solutions/bed-sheet-manufacturer',
  'percale-vs-sateen-bed-linen-which-do-your-guests-want': '/solutions/bed-sheet-manufacturer',
  'organic-table-linen-exporter-in-india': '/solutions/organic-cotton-linen-manufacturer',
  // Kitchen towels, bath mats and beach towels (pages added 23 Dec 2026)
  'kitchen-towel-exporter-in-india-cotton-kitchen-towels-for-importers': '/solutions/kitchen-towel-manufacturer',
  'cotton-bath-mat-manufacturer-in-india': '/solutions/bath-mat-manufacturer',
  'beach-towel-exports-from-india-cotton-beach-and-pool-towels-for-importers': '/solutions/beach-towel-manufacturer',
  // Spa and salon, waffle and logo towels (pages added 25 Dec 2026)
  'spa-towels-wholesale': '/solutions/spa-towel-manufacturer',
  'salon-towel-supplier-in-india': '/solutions/spa-towel-manufacturer',
  'waffle-towel-manufacturer-in-india': '/solutions/waffle-towel-manufacturer',
  'jacquard-towels-in-india-woven-logo-vs-print-vs-embroidery': '/solutions/custom-logo-towels',
  // Bath, hand/face, bamboo and coloured towel pages (added 25 Dec 2026)
  'bath-sheet-manufacturer-in-india': '/solutions/bath-towel-manufacturer',
  'bamboo-check-towels-with-fringe-lightweight-quick-drying-made-in-india': '/solutions/bamboo-towel-manufacturer',
  'plain-dyed-cotton-towel-manufacturer-india-any-colour': '/solutions/coloured-towel-manufacturer',
  'coloured-bath-towels-wholesale-turquoise-teal-custom-shades-from-india': '/solutions/coloured-towel-manufacturer',
  // Country and city posts
  'terry-towel-supplier-for-new-york-hotels-importers-made-in-india': '/export/usa-cotton-towel-supplier',
  'bath-towel-supplier-for-london-hotels-retailers-made-in-india': '/export/uk-cotton-towel-supplier',
  'bamboo-kitchen-towel-manufacturer-exporter-to-the-uk': '/export/uk-cotton-towel-supplier',
  'bamboo-kitchen-towel-manufacturer-exporter-to-the-uk-2': '/export/uk-cotton-towel-supplier',
  'premium-digital-printed-towels-for-dubai-made-in-india': '/export/uae-cotton-towel-supplier',
  'beach-towel-exports-to-sydney-australia-made-in-india': '/export/australia-cotton-towel-supplier',
  'premium-spa-hotel-towels-manufacturer-and-exporter-to-japan': '/export/japan-cotton-towel-supplier',
};

/** The landing page a consolidated post points to, or null. */
export function consolidatedTarget(slug) {
  return CONSOLIDATED_UPDATES[slug] || null;
}
