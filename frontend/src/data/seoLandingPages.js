// Hand-written copy for the search-led landing pages under /export/* and
// /solutions/* (rendered by frontend/src/pages/SeoLandingPage.jsx).
//
// Deliberately static and backend-free, unlike the market pages under
// /:marketSlug: these are prerendered in CI where no API is reachable, so
// anything fetched at build time would ship as an empty shell to crawlers.
//
// These pages answer a different search intent from the market pages —
// "who manufactures this" rather than "who exports to my country" — so the
// copy is deliberately about the mill, the specification and the
// certifications, not about trade agreements and ports. Where a country
// page and a market page would otherwise say the same thing, the market
// page owns the trade framing and links here for the sourcing detail.
//
// Every claim below must already be true elsewhere on this site (mill,
// certifications, product range, process). Country-specific detail is
// limited to public geography (major ports) and publicly documented trade
// facts, always phrased so the export team confirms specifics per order.

import { LANDING_TRANSLATIONS } from './landingTranslations/index.js';

/* ── Shared blocks ─────────────────────────────── */

export const CAPABILITIES = [
  {
    title: 'One mill, not a broker chain',
    body: 'Towels are made at our manufacturing partner V P Mundada in Solapur, weaving since 1972. Quotations and shipment come FOB direct from the mill, so your commercial relationship is with the people running the looms.',
  },
  {
    title: 'Specification fixed before production',
    body: 'GSM, size, colour, border, weave and packaging are set to your specification, and nothing enters bulk production until you have approved a physical sample.',
  },
  {
    title: 'Certified production floor',
    body: 'The mill holds OEKO-TEX STANDARD 100, OEKO-TEX MADE IN GREEN, OEKO-TEX STeP, ISO 9001:2015, GRS and BSCI certification. Organic cotton linen is made by our partner Cotonex in Karur under GOTS Version 7.0.',
  },
  {
    title: 'Repeat orders that match',
    body: 'Colour is approved by lab dip before bulk dyeing and every batch is checked against the approved sample, so your second container matches your first.',
  },
  {
    title: 'Export paperwork prepared',
    body: 'Certificates of origin, packing lists and the compliance documentation your customs broker asks for are prepared as a standard part of every order.',
  },
];

export const PRODUCT_RANGE = [
  'Bath towels & bath sheets',
  'Hand towels & face towels',
  'Hotel and border towels',
  'Zero-twist towels',
  'Vat-dyed towels',
  'Waffle & jacquard towels',
  'Pool & beach towels',
  'Bath mats',
  'Bathrobes',
];

const MOQ_FAQ = {
  q: 'What is the minimum order quantity?',
  a: 'MOQ varies by product and customisation level — for standard ranges it is typically container-load based, and for private label it depends on the finish. Tell us the product and market and our export team will confirm the exact figure.',
};

const MATCH_FAQ = {
  q: 'Can you match a towel we already buy from another supplier?',
  a: 'Yes — send a photograph or a physical reference and we will develop a matching specification (GSM, construction, border, colour) and quote against it before you commit to anything.',
};

const SAMPLE_FAQ = {
  q: 'Can we see a sample before ordering?',
  a: 'Always. Samples are developed to your specification and approved by you before bulk production begins — that is the standard sequence on every order, not an extra step you have to ask for.',
};

// Linen product pages: made by Cotonex, not the towel mill, so they must
// not inherit CAPABILITIES (which names V P Mundada and its certificates).
const LINEN_CAPABILITIES = [
  {
    title: 'A named linen partner',
    body: 'Linen is made by our partner Cotonex in Karur, Tamil Nadu, named on our About page, not hidden behind "our manufacturing partners".',
  },
  {
    title: 'Organic when you need it',
    body: 'Cotonex is certified to GOTS Version 7.0 by Bureau Veritas (licence GOTS-BVIN0317). Organic is quoted only on products inside the certificate scope, and never on towels.',
  },
  {
    title: 'Specification before production',
    body: 'Size, weave, finish, colour and packing are set to your brief, and a physical sample is approved by you before bulk production.',
  },
  {
    title: 'Towels and linen, one enquiry',
    body: 'Buyers sourcing towels from our Solapur mill can add linen through the same export team, quoted and documented as the separate product it is.',
  },
];

/* ── Per-page copy ─────────────────────────────── */

const PAGES = {
  'export/usa-cotton-towel-supplier': {
    section: 'export',
    eyebrow: 'United States',
    seoTitle: 'Cotton Towel Supplier for US Importers',
    seoDescription:
      'Cotton towel supplier for US importers and hotels — ringspun towels made at our partner mill in Solapur, sample-first, FOB, FTC-compliant labelling.',
    heading: 'Cotton towel supplier for United States importers.',
    lead: 'Bath towels, hotel towels, bathrobes and bath mats in 100% cotton ringspun, made to your approved specification at our partner mill in Solapur and shipped FOB direct — with fibre-content and country-of-origin labelling prepared to FTC standards.',
    intro: [
      'Most US importers reach an Indian towel through two or three intermediaries, and every one of them sits between you and the loom that decides whether your reorder matches. We supply from one place: our manufacturing partner V P Mundada in Solapur, weaving since 1972. You buy cotton bath towels, hotel towels, bathrobes and bath mats at mill prices, FOB, and when a specification question comes up it is answered by the people running the production floor rather than relayed down a chain.',
      'What US buyers usually need settled first is labelling and consistency. Fibre content, country of origin and care instructions are prepared to FTC standards, your own artwork goes onto woven labels and packaging, and colour is fixed by lab dip before bulk dyeing so the second container matches the first. For retail programmes, hotel groups and private-label brands alike, nothing enters bulk production until a physical sample has been in your hands and approved.',
    ],
    buyers: [
      'Importers and wholesale distributors stocking bath towels and bath sheets',
      'Hotel groups, resorts and hospitality supply companies',
      'Retail and e-commerce brands running private-label towel lines',
      'Spa, gym and healthcare buyers ordering to a fixed specification',
    ],
    faqs: [
      {
        q: 'Which US ports do you ship to?',
        a: 'We coordinate FOB shipment to major US ports including Los Angeles/Long Beach, New York/New Jersey, Savannah and Houston; your freight forwarder handles the onward leg from origin.',
      },
      {
        q: 'Will the labelling meet US requirements?',
        a: 'Fibre content, country of origin and care labelling are prepared to FTC standards as part of the order. Send us your own label artwork and we will apply it to the approved specification.',
      },
      {
        q: 'Can our RN number go on the label instead of yours?',
        a: 'Yes — FTC rules let the label identify a US company by name or RN number rather than the manufacturer. Send it with your label artwork; labels are sewn in during production, so it needs to be agreed with the specification.',
      },
      {
        q: 'Which HTS code do cotton towels come under?',
        a: 'Cotton terry towels are classified under HTS heading 6302.60; bathrobes are apparel and fall under a different chapter. Your customs broker confirms the full ten-digit codes, and we describe each product plainly on the invoice to make that straightforward.',
      },
      {
        q: 'Who files the ISF, and what do you provide for it?',
        a: 'The Importer Security Filing is made by you or your customs broker at least 24 hours before the container is loaded in India. We send the details that come from our side — manufacturer name and address, container stuffing location and country of origin — once the order is confirmed.',
      },
      {
        q: 'What import duty applies?',
        a: 'Duty depends on the classification and on the tariff measures in force when the goods enter the US, which have changed several times recently — your customs broker confirms the current rate. Under FOB, duty is paid by the importer; our price covers the goods loaded at the Indian port.',
      },
      MOQ_FAQ,
      MATCH_FAQ,
      SAMPLE_FAQ,
    ],
    relatedMarket: { href: '/usa', label: 'Exporting to the United States' },
  },

  'export/canada-cotton-towel-supplier': {
    section: 'export',
    eyebrow: 'Canada',
    seoTitle: 'Cotton Towel Supplier for Canadian Importers',
    seoDescription:
      'Cotton towel supplier for Canadian importers and hotels — towels made at our partner mill in Solapur, sample-first, FOB, bilingual EN/FR labelling.',
    heading: 'Cotton towel supplier for Canadian importers.',
    lead: 'Terry bath towels, hotel ranges, bathrobes and bath mats in 100% cotton ringspun, produced against an approved sample at our partner mill in Solapur and shipped FOB direct — with bilingual English/French fibre labelling prepared for the Canadian market.',
    intro: [
      'Canadian importers buying cotton towels from India usually have two problems that have nothing to do with the towel itself: bilingual labelling and repeat-order consistency. We handle both as part of the order. English and French fibre-content and care labelling is prepared with the shipment, and colour is approved by lab dip before bulk dyeing so a reorder matches what is already on your shelves or in your linen room.',
      'The towels themselves — terry bath towels, hotel and border ranges, bathrobes and bath mats — are woven at our manufacturing partner V P Mundada in Solapur and quoted FOB direct from the mill. You are not buying through a trading chain, so the specification you approve on the sample is the specification the looms are set to.',
      'One Canadian labelling detail catches out first-time importers: the dealer identity. Under the Textile Labelling and Advertising Regulations, towels carry a permanent label showing the generic fibre names and percentages in English and French, and the dealer is identified either by name and postal address or by a CA identification number, the letters CA followed by five digits. Only Canadian dealers can hold a CA number, so if you have one, send it and it goes on the label in place of an address.',
    ],
    buyers: [
      'Importers and distributors supplying Canadian retail and hospitality',
      'Hotel groups and resort operators ordering in bulk',
      'Private-label and e-commerce brands needing bilingual packaging',
      'Institutional buyers in spa, fitness and healthcare',
    ],
    faqs: [
      {
        q: 'Which Canadian ports do you ship to?',
        a: 'We coordinate FOB shipment to major Canadian ports including Vancouver, Montreal, Halifax and Toronto via inland routing; your freight forwarder handles the onward leg from origin.',
      },
      {
        q: 'Can labels be supplied in both English and French?',
        a: 'Yes — bilingual English/French fibre-content and care labelling is prepared as part of the order, and your own brand artwork can be applied to the same specification.',
      },
      {
        q: 'What is a CA number, and does it go on our towels?',
        a: 'A CA identification number is issued by Canada’s Competition Bureau to Canadian manufacturers, importers and sellers of textile products: the letters CA and five digits. It can replace your name and postal address on the permanent label. Send us your number, or your name and address, and it is printed on the label next to the bilingual fibre content.',
      },
      MOQ_FAQ,
      MATCH_FAQ,
      SAMPLE_FAQ,
    ],
    relatedMarket: { href: '/canada', label: 'Exporting to Canada' },
  },

  'export/australia-cotton-towel-supplier': {
    section: 'export',
    eyebrow: 'Australia',
    seoTitle: 'Cotton Towel Supplier for Australian Importers',
    seoDescription:
      'Cotton towel supplier for Australian importers and hotels — towels made at our partner mill in Solapur, sample-first, FOB, duty-free under ECTA.',
    heading: 'Cotton towel supplier for Australian importers.',
    lead: 'Bath towels, pool and beach ranges, bathrobes and bath mats in 100% cotton ringspun, made to an approved sample at our partner mill in Solapur — with most Indian-made terry textiles now entering Australia duty-free under the India-Australia Economic Cooperation and Trade Agreement.',
    intro: [
      'Since the India-Australia Economic Cooperation and Trade Agreement took effect in December 2022, the large majority of Indian textile exports enter Australia duty-free — which is what has made buying cotton towels direct from an Indian mill worth doing rather than routing through a third country. We quote FOB from our manufacturing partner V P Mundada in Solapur and confirm the applicable tariff line for your specific product before you commit.',
      'Australian demand skews towards pool and beach ranges alongside the usual bath programmes, and both are built the same way here: GSM, size, colour and border set to your specification, a physical sample approved before bulk, and lab-dip colour approval so a repeat order matches. Bath towels, bath sheets, bathrobes and bath mats can all be produced to a matched specification for the same property or the same retail line.',
      'Care labelling is the Australian requirement buyers ask about most. The Consumer Goods (Care Labelling) Information Standard 2023 is a mandatory standard covering clothing and household textiles, and it allows care instructions in English, in the internationally recognised care symbols, or both. The care label is printed to that standard and to your artwork, and checked on the sample before bulk. The duty benefit under the trade agreement depends on origin, so the certificate of origin is prepared with each shipment.',
    ],
    buyers: [
      'Importers and wholesalers supplying Australian retail',
      'Hotels, resorts, pools and holiday-park operators',
      'Surf, beach and lifestyle brands running private-label ranges',
      'Spa, gym and aged-care buyers ordering to specification',
    ],
    faqs: [
      {
        q: 'Which Australian ports do you ship to?',
        a: 'We coordinate FOB shipment to major Australian ports including Sydney, Melbourne, Brisbane and Fremantle; your freight forwarder handles the onward leg from origin.',
      },
      {
        q: 'Do Indian towels attract import duty in Australia?',
        a: 'For most categories, no — since the India-Australia Economic Cooperation and Trade Agreement took effect in December 2022, the large majority of India’s textile exports enter Australia duty-free. We will confirm the applicable tariff line for your specific product before you order.',
      },
      {
        q: 'Is a care label required on towels sold in Australia?',
        a: 'Household textiles fall under Australia’s mandatory care labelling standard, the Consumer Goods (Care Labelling) Information Standard 2023. Care instructions can be given in English, with the international care symbols, or both. We prepare the label to the standard and your artwork, and you approve it on the sample.',
      },
      MOQ_FAQ,
      MATCH_FAQ,
      SAMPLE_FAQ,
    ],
    relatedMarket: { href: '/australia', label: 'Exporting to Australia' },
  },

  'export/south-africa-cotton-towel-supplier': {
    section: 'export',
    eyebrow: 'South Africa',
    seoTitle: 'Cotton Towel Supplier for South African Importers',
    seoDescription:
      'Cotton towel supplier for South African importers and hotels — ringspun towels made at our partner mill in Solapur, FOB, documentation prepared.',
    heading: 'Cotton towel supplier for South African importers.',
    lead: 'Bath towels, hotel ranges, bathrobes and bath mats in 100% cotton ringspun, made against an approved sample at our partner mill in Solapur and shipped FOB direct to South African importers, retail groups and hospitality buyers.',
    intro: [
      'South African importers and hotel groups buying cotton towels from India are usually weighing an Indian mill against a domestic or Chinese supplier on landed cost and on whether the quality holds through a second and third order. Our answer to the second half is process rather than promise: a physical sample approved before bulk, lab-dip colour approval before bulk dyeing, and every batch checked against the approved sample.',
      'Towels are woven at our manufacturing partner V P Mundada in Solapur, weaving since 1972, and quoted FOB direct. Bath towels, hotel and border ranges, bathrobes and bath mats are built to your GSM, size, colour and border. Certificate of origin, commercial invoice, packing list and supporting compliance documents are prepared with each shipment so your clearing agent is not waiting on paperwork at Durban or Cape Town.',
      'South Africa is strict about labels on imported textiles. Section 24(5) of the Consumer Protection Act and its labelling regulation require every imported textile to carry a permanently attached label showing the country of origin, the fibre content and care instructions, to the South African national standards. SARS can detain consignments that do not comply, so a missing or temporary label can hold up a whole container at the port. The permanent label, with the country of origin, fibre content and care instructions, is sewn in at the mill and approved on the sample.',
    ],
    buyers: [
      'Importers and wholesale distributors supplying South African retail',
      'Hotel groups, lodges and resort operators',
      'Retail and private-label brands developing own-brand towel lines',
      'Spa, gym and healthcare institutional buyers',
    ],
    faqs: [
      {
        q: 'Which South African ports do you ship to?',
        a: 'We coordinate FOB shipment to major South African ports including Durban, Cape Town and Gqeberha (Port Elizabeth); your freight forwarder and clearing agent handle the onward leg.',
      },
      {
        q: 'What documentation is provided for customs clearance?',
        a: 'Certificate of origin, commercial invoice, packing list and the supporting compliance documentation your clearing agent asks for are prepared as a standard part of every shipment.',
      },
      {
        q: 'What must the label on imported towels show in South Africa?',
        a: 'Under the Consumer Protection Act, imported textiles must carry a permanently attached label stating the country of origin, the fibre content and care instructions. We sew in a permanent label with all three, to your artwork, and you approve it on the sample before bulk production.',
      },
      MOQ_FAQ,
      MATCH_FAQ,
      SAMPLE_FAQ,
    ],
  },

  'export/south-america-cotton-towel-supplier': {
    section: 'export',
    eyebrow: 'South America',
    seoTitle: 'Cotton Towel Supplier for South American Importers',
    seoDescription:
      'Cotton towel supplier for importers and distributors across South America — ringspun towels made at our partner mill in Solapur, sample-first, FOB direct.',
    heading: 'Cotton towel supplier for South American importers.',
    lead: 'Bath towels, beach and pool ranges, bathrobes and bath mats in 100% cotton ringspun, produced to an approved specification at our partner mill in Solapur and shipped FOB direct to importers and distributors across South America.',
    intro: [
      'Distributors across Brazil, Argentina, Peru, Chile and Colombia typically carry several towel ranges at once, and the risk in buying from a new mill is that the ranges stop matching each other between shipments. Because colour is approved by lab dip before bulk dyeing and every batch is checked against the approved sample, a single order can combine several specifications and still arrive consistent — and so can the reorder six months later.',
      'Cotton bath towels, beach and pool ranges, bathrobes and bath mats are woven at our manufacturing partner V P Mundada in Solapur and quoted FOB direct from the mill, with certificate of origin, commercial invoice and packing list prepared as a standard part of every shipment.',
    ],
    buyers: [
      'Importers and distributors carrying multiple towel ranges',
      'Hotel, resort and beach-club operators',
      'Retail chains and private-label brands',
      'Wholesalers supplying regional hospitality markets',
    ],
    faqs: [
      {
        q: 'Which South American ports do you ship to?',
        a: 'We coordinate FOB shipment to major regional ports including Santos, Buenos Aires, Callao and Cartagena; your freight forwarder handles routing and the onward leg from origin.',
      },
      {
        q: 'Can you support distributors carrying several ranges?',
        a: 'Yes — a single order can combine multiple specifications, and because colour is lab-dip approved before bulk dyeing, repeat shipments stay consistent across your range.',
      },
      MOQ_FAQ,
      MATCH_FAQ,
      SAMPLE_FAQ,
    ],
    relatedMarket: { href: '/south-america', label: 'Exporting to South America' },
  },

  'export/uae-cotton-towel-supplier': {
    section: 'export',
    eyebrow: 'United Arab Emirates',
    seoTitle: 'Hotel Linen & Towel Supplier for UAE Hotels & Importers',
    seoDescription:
      'Hotel towels, bathrobes and bed and table linen from India for UAE hotel groups and importers: sample-first, FOB direct to Jebel Ali or Khalifa Port.',
    heading: 'Hotel towel and linen supplier for the United Arab Emirates.',
    lead: 'Hotel towels, bath ranges, pool towels and bathrobes in 100% cotton ringspun, made to an approved sample at our partner mill in Solapur — built for UAE hospitality groups, importers and private-label brands, shipped FOB direct.',
    intro: [
      'The UAE buys towels at hospitality volumes, and the specification that matters is the one that survives an industrial laundry — not the one that feels best in a showroom. For hotel groups in Dubai and Abu Dhabi we usually build ringspun terry for the volume programme, with vat-dyed colour that holds through repeated commercial washing rather than greying out over a season — and keep zero-twist for suites and spas, where softness matters more than wash count.',
      'Production is at our manufacturing partner V P Mundada in Solapur, weaving since 1972, and quotations are FOB direct to Jebel Ali, Khalifa Port or Sharjah. The India-UAE Comprehensive Economic Partnership Agreement, in force since May 2022, lowered duty on a large share of Indian textile exports — we confirm the applicable tariff line for your product before you order. Hotel towels, bath ranges, pool towels and bathrobes can be produced to one matched specification across a property.',
      'Many UAE buyers are looking for a hotel linen supplier rather than a towel supplier: one source for the towels, the bathrobes and the bed and table linen that goes with them. We quote both. Towels and bathrobes are made at V P Mundada, and bed sheets, pillow covers, tablecloths and napkins are made by our linen partner Cotonex in Karur, with one export team handling the specification, samples and shipment for both. Our hotel linen page explains how the two are specified together.',
    ],
    buyers: [
      'Hotel groups, resorts and hospitality supply companies',
      'Importers and distributors serving the UAE and wider Gulf',
      'Private-label and retail brands',
      'Spa, pool, gym and serviced-apartment operators',
    ],
    faqs: [
      {
        q: 'Do you supply hotel bed linen as well as towels?',
        a: 'Yes. Bed sheets, pillow covers, tablecloths and napkins are made by our linen partner Cotonex in Karur and can be quoted with your towels in one enquiry. Send the sheet sizes, thread count and weave you use alongside the towel specification.',
      },
      {
        q: 'Which UAE ports do you ship to?',
        a: 'We coordinate FOB shipment to major UAE ports including Jebel Ali (Dubai), Khalifa Port (Abu Dhabi) and Sharjah; your freight forwarder handles the onward leg from origin.',
      },
      {
        q: 'How does the India-UAE trade agreement affect duty?',
        a: 'The India-UAE Comprehensive Economic Partnership Agreement, in force since May 2022, lowered duty on a large share of Indian textile exports. We will confirm the applicable tariff line for your specific product with you before you order.',
      },
      MOQ_FAQ,
      MATCH_FAQ,
      SAMPLE_FAQ,
    ],
  },

  'export/saudi-arabia-cotton-towel-supplier': {
    section: 'export',
    eyebrow: 'Saudi Arabia',
    seoTitle: 'Hotel Linen & Towel Supplier for Saudi Arabia',
    seoDescription:
      'Hotel towels, bathrobes and bed linen from India for Saudi hotel groups and importers: sample-first, colour fixed by lab dip, FOB to Jeddah and Dammam.',
    heading: 'Hotel towel and linen supplier for Saudi Arabia.',
    lead: 'Hotel towels, bath ranges, bathrobes and bath mats in 100% cotton ringspun, produced against an approved sample at our partner mill in Solapur and shipped FOB direct to Saudi importers, hospitality groups and retail buyers.',
    intro: [
      'Saudi hospitality buying runs to scale — hotel groups, serviced apartments and institutional contracts ordering the same towel repeatedly for years. That makes consistency the specification, so colour is approved by lab dip before bulk dyeing and every batch is checked against the sample you approved, which is what lets a shipment two years from now match the towels already in service.',
      'Cotton bath towels, hotel and border ranges, bathrobes and bath mats are woven at our manufacturing partner V P Mundada in Solapur and quoted FOB direct to Jeddah Islamic Port or King Abdulaziz Port in Dammam. Certificate of origin, commercial invoice, packing list and the supporting conformity documentation your clearing agent asks for are prepared with each shipment.',
      'For a hotel or serviced-apartment programme the towels are usually only half the order. Bed sheets, pillow covers and table linen are made by our linen partner Cotonex in Karur and can be quoted in the same enquiry, specified to your colour standard and approved on samples before bulk. One export team handles both, so a property can be supplied from one source. Our hotel linen page sets out how the two are specified.',
    ],
    buyers: [
      'Hotel groups, resorts and serviced-apartment operators',
      'Importers and wholesale distributors supplying Saudi retail',
      'Institutional and contract buyers in healthcare and education',
      'Private-label and retail brands',
    ],
    faqs: [
      {
        q: 'Can you supply bed linen for Saudi hotels as well as towels?',
        a: 'Yes. Bed sheets, pillow covers and table linen are made by our linen partner Cotonex in Karur and quoted with the towels in one enquiry. Tell us the sheet sizes, thread count and weave your properties use.',
      },
      {
        q: 'Which Saudi ports do you ship to?',
        a: 'We coordinate FOB shipment to major Saudi ports including Jeddah Islamic Port and King Abdulaziz Port in Dammam; your freight forwarder and clearing agent handle the onward leg.',
      },
      {
        q: 'What documentation do you prepare for Saudi clearance?',
        a: 'Certificate of origin, commercial invoice, packing list and the supporting conformity documentation your clearing agent requires are prepared with each shipment. Tell us what your agent needs and we will confirm it before dispatch.',
      },
      MOQ_FAQ,
      MATCH_FAQ,
      SAMPLE_FAQ,
    ],
  },

  'export/israel-cotton-towel-supplier': {
    section: 'export',
    eyebrow: 'Israel',
    seoTitle: 'Cotton Towel Supplier for Israeli Importers',
    seoDescription:
      'Cotton towel supplier for Israeli importers and hotels — ringspun towels made at our partner mill in Solapur, sample-first, FOB to Haifa and Ashdod.',
    heading: 'Cotton towel supplier for Israeli importers.',
    lead: 'Bath towels, hotel ranges, bathrobes and bath mats made to your specification at our partner mill in Solapur and shipped FOB direct to Haifa and Ashdod — for Israeli importers, hotel groups and retail buyers.',
    intro: [
      'Israel\'s hotel sector runs from business properties in Tel Aviv to resort hotels along the Red Sea in Eilat, and both buy on the same basis: a specification that holds up to repeated commercial laundering, not just a good first impression. Colour is approved by lab dip before bulk dyeing and every batch is checked against the sample you approved, so a reorder a year later still matches what is already in service.',
      'Towels are woven at our manufacturing partner V P Mundada in Solapur, under OEKO-TEX STANDARD 100, MADE IN GREEN and STeP, ISO 9001:2015, GRS and amfori BSCI certification, and quoted FOB direct — not through a trading chain. A physical sample is approved before anything goes to bulk production.',
      'Israeli marking rules come from the Consumer Protection (Marking of Goods) Order. Imported goods are marked with the country of origin, the manufacturer and the Israeli importer, in Hebrew. For some product groups the Hebrew marking may be added after the goods arrive, while for others it must be on the goods before they leave the country of origin, so confirm with your importer which applies to your towels. Where it has to be done at origin, the Hebrew label text you supply is printed at the mill and approved on the sample, so the shipment does not wait for relabelling in Haifa or Ashdod.',
    ],
    buyers: [
      'Hotel groups and resort operators',
      'Importers and distributors supplying Israeli retail',
      'Spa and wellness operators',
      'Private-label and retail brands',
    ],
    faqs: [
      {
        q: 'Which Israeli ports do you ship to?',
        a: 'We coordinate FOB shipment to Haifa and Ashdod, Israel\'s two main container ports; your freight forwarder handles routing and the onward leg from origin.',
      },
      {
        q: 'Can labels and packaging be printed in Hebrew?',
        a: 'Yes. Send the Hebrew label text and your packaging artwork and we print them on the woven labels and packaging, laid out right to left as supplied. You approve a proof, and the labelled sample, before bulk production.',
      },
      {
        q: 'Who must be named on towels imported into Israel?',
        a: 'Israel’s Marking of Goods Order requires imported goods to show the country of origin, the manufacturer and the Israeli importer, in Hebrew. Send us your importer details and Hebrew text, and they are printed on the label or packaging before shipment if your importer needs the marking done at origin.',
      },
      MOQ_FAQ,
      MATCH_FAQ,
      SAMPLE_FAQ,
    ],
  },

  'export/uk-cotton-towel-supplier': {
    section: 'export',
    eyebrow: 'United Kingdom',
    seoTitle: 'Cotton Towel Supplier for UK Importers',
    seoDescription:
      'Cotton towel supplier for UK importers and hotels — towels made to spec at our partner mill in Solapur, sample-first, FOB, UK fibre labelling prepared.',
    heading: 'Cotton towel supplier for United Kingdom importers.',
    lead: 'Bath towels, hotel ranges, bathrobes and bath mats built to your specification at our partner mill in Solapur and shipped FOB direct — with fibre-content and care labelling prepared for the UK market.',
    intro: [
      'Since leaving the EU the UK sets its own import and labelling rules, which is the part most buyers want settled before anything else. Fibre-content and care labelling is prepared for the UK market as part of the order, and the certificate of origin, commercial invoice and packing list your customs broker asks for are prepared with every shipment rather than chased afterwards.',
      'The towels themselves are made to your brief — GSM, size, colour, border, weave and packaging — at our manufacturing partner V P Mundada in Solapur, weaving since 1972. Nothing goes to bulk until you have approved a physical sample, and colour is fixed by lab dip before bulk dyeing, so the container after this one matches this one.',
      'Duty changed in 2026. The India–UK Comprehensive Economic and Trade Agreement entered into force on 15 July 2026, and cotton towels and other textile made-ups that meet its rules of origin can now enter the UK at zero duty. The preference has to be claimed: your customs broker needs the commodity code, the origin evidence the agreement asks for and invoices that agree with it, so the origin paperwork is prepared with the shipment. On the label, the Textile Products (Labelling and Fibre Composition) Regulations 2012 require the fibre composition to be shown in English, and the business placing the goods on the UK market is responsible for it, so it is printed to your artwork and checked on the sample.',
    ],
    buyers: [
      'Importers and wholesale distributors supplying UK retail',
      'Hotel groups, serviced apartments and hospitality suppliers',
      'Retail and e-commerce brands running own-label towel ranges',
      'Spa, gym and healthcare buyers ordering to specification',
    ],
    faqs: [
      {
        q: 'Which UK ports do you ship to?',
        a: 'We coordinate FOB shipment to major UK ports including Felixstowe, Southampton, London Gateway and Liverpool; your freight forwarder handles routing and the onward leg from origin.',
      },
      {
        q: 'Does the labelling meet UK requirements?',
        a: 'Fibre content, care instructions and country of origin are prepared for the UK market as part of the order, and your own brand artwork can be applied to the same specification. Tell us what your retailer or buyer requires and we will confirm it before production.',
      },
      {
        q: 'Do towels from India still pay import duty in the UK?',
        a: 'Not when the preference is claimed. Since the India–UK Comprehensive Economic and Trade Agreement entered into force on 15 July 2026, cotton towels that meet its rules of origin can be imported at zero duty. Your broker confirms the commodity code and claims the preference; we supply the origin documentation with the shipment.',
      },
      MOQ_FAQ,
      MATCH_FAQ,
      SAMPLE_FAQ,
    ],
  },

  'export/germany-cotton-towel-supplier': {
    section: 'export',
    eyebrow: 'Germany',
    seoTitle: 'Cotton Towel Supplier for German Importers',
    seoDescription:
      'Cotton towel supplier for German importers and hotels — OEKO-TEX, BSCI, ISO 9001 certified production, sample-first, FOB to Hamburg and Bremerhaven.',
    heading: 'Cotton towel supplier for German importers.',
    lead: 'Bath towels, hotel ranges, bathrobes and bath mats made to your specification at our partner mill in Solapur — produced under OEKO-TEX, BSCI and ISO 9001:2015 certification and shipped FOB direct.',
    intro: [
      'German buyers ask for supply-chain evidence earlier and in more detail than most, and increasingly they are required to. The mill holds OEKO-TEX STANDARD 100, OEKO-TEX MADE IN GREEN, OEKO-TEX STeP, ISO 9001:2015, GRS and amfori BSCI certification, and our organic cotton linen is made under GOTS Version 7.0 — the documentation your compliance team will ask for exists before you ask for it, not after.',
      'Production itself is straightforward: GSM, size, colour, border, weave and packaging to your brief, a physical sample approved before bulk, and lab-dip colour approval before bulk dyeing so a repeat order matches. Goods are REACH and GPSR compliant, and fibre-content and care labelling is prepared in German.',
    ],
    buyers: [
      'Importers and wholesale distributors supplying German retail',
      'Hotel groups, resorts and hospitality linen suppliers',
      'Retail and private-label brands with supply-chain reporting duties',
      'Spa, wellness and healthcare institutional buyers',
    ],
    faqs: [
      {
        q: 'Which German ports do you ship to?',
        a: 'We coordinate FOB shipment to Hamburg and Bremerhaven, and to Rotterdam or Antwerp where your forwarder prefers to route inland from there; the onward leg is handled by your freight forwarder.',
      },
      {
        q: 'What supply-chain documentation can you provide?',
        a: 'OEKO-TEX STANDARD 100, MADE IN GREEN and STeP, ISO 9001:2015, GRS and amfori BSCI certification for the mill, GOTS Version 7.0 for organic cotton linen, plus REACH and GPSR compliance. Tell us what your compliance team needs and we will confirm what can be supplied before you order.',
      },
      MOQ_FAQ,
      MATCH_FAQ,
      SAMPLE_FAQ,
    ],
  },

  'export/netherlands-cotton-towel-supplier': {
    section: 'export',
    eyebrow: 'Netherlands',
    seoTitle: 'Cotton Towel Supplier for Dutch Importers',
    seoDescription:
      'Cotton towel supplier for Dutch importers and EU distributors — towels made to spec at our Solapur partner mill, FOB to Rotterdam, REACH/GPSR compliant.',
    heading: 'Cotton towel supplier for Netherlands importers.',
    lead: 'Bath towels, hotel ranges, bathrobes and bath mats built to your specification at our partner mill in Solapur and shipped FOB direct to Rotterdam — for importers and distributors supplying the Netherlands and the wider EU.',
    intro: [
      'A lot of what lands at Rotterdam does not stay in the Netherlands. Dutch buyers are often distributors serving customers across the EU, which makes consistency the specification: a range that looks slightly different from one container to the next becomes a complaint from every customer at once. Colour is approved by lab dip before bulk dyeing and every batch is checked against the approved sample, so a single order can carry several specifications and still arrive matched — and so can the reorder.',
      'Goods are REACH and GPSR compliant, and fibre-content and care labelling is prepared in Dutch or in whichever EU languages your customers need. The towels are woven at our manufacturing partner V P Mundada in Solapur and quoted FOB direct from the mill.',
      'Two EU rules shape the label and the paperwork. Under the Textile Regulation (EU) No 1007/2011, the fibre composition has to be given in the language of each member state where the towels are sold, so a Dutch distributor supplying Germany and France needs Dutch, German and French. And since 13 December 2024 the General Product Safety Regulation requires an economic operator established in the EU to be responsible for every consumer product, with its name and postal and electronic address on the product, its packaging or an accompanying document. For most Dutch importers that operator is the importer itself, so send us the details and they go on the label or packaging.',
    ],
    buyers: [
      'Importers and distributors supplying the Netherlands and the EU',
      'Hotel groups, resorts and hospitality linen suppliers',
      'Retail and private-label brands',
      'Spa, wellness and institutional buyers',
    ],
    faqs: [
      {
        q: 'Which Dutch ports do you ship to?',
        a: 'We coordinate FOB shipment to Rotterdam, Europe\'s largest container port, and to Amsterdam where your forwarder prefers it; the onward leg across the EU is handled by your freight forwarder.',
      },
      {
        q: 'Can you supply labelling for several EU markets in one order?',
        a: 'Yes — fibre-content and care labelling can be prepared in the languages your customers require, and a single order can combine specifications for several markets. Tell us the destination markets and we will confirm the labelling before production.',
      },
      {
        q: 'Whose name goes on the towels under the GPSR?',
        a: 'The economic operator established in the EU that is responsible for the product, usually the importer. Its name or trade mark and its postal and electronic contact details must appear on the product, its packaging or a document that goes with it. Send us yours and it is printed on the label or packaging.',
      },
      MOQ_FAQ,
      MATCH_FAQ,
      SAMPLE_FAQ,
    ],
  },

  'export/france-cotton-towel-supplier': {
    section: 'export',
    eyebrow: 'France',
    seoTitle: 'Cotton Towel Supplier for French Importers',
    seoDescription:
      'Cotton towel supplier for French importers and hotels — towels made to spec at our partner mill in Solapur, sample-first, FOB to Le Havre and Marseille.',
    heading: 'Cotton towel supplier for French importers.',
    lead: 'Bath towels, hotel ranges, bathrobes and bath mats made to your specification at our partner mill in Solapur and shipped FOB direct — with French fibre-content and care labelling prepared for the order.',
    intro: [
      'French hospitality buys towels the way it buys everything else for a room: to a specification that has to hold across every property in the group, for years. That is a manufacturing problem more than a sourcing one. Colour is approved by lab dip before bulk dyeing and every batch is checked against the sample you approved, so the towels that arrive for a second property match the ones already in service at the first.',
      'Fibre-content and care labelling is prepared in French, goods are REACH and GPSR compliant, and the certificate of origin, commercial invoice and packing list your clearing agent asks for are prepared with each shipment. Production is at our manufacturing partner V P Mundada in Solapur, weaving since 1972, quoted FOB direct from the mill.',
      'Towels sold to households in France also fall under the French extended producer responsibility scheme for clothing, household linen and footwear, run by the eco-organisation Refashion. The business that places them on the French market registers with the scheme, and each product carries the Triman logo with its sorting information (Info-tri); a packaged product can need a second Triman for the packaging. As elsewhere in the EU, the General Product Safety Regulation requires the name and contact details of an EU-based responsible operator on the product or its packaging. Send us your Triman artwork and operator details and they are printed with the French labelling.',
    ],
    buyers: [
      'Hotel groups, resorts and hospitality linen suppliers',
      'Importers and wholesale distributors supplying French retail',
      'Retail and private-label brands',
      'Spa, thalasso and wellness operators',
    ],
    faqs: [
      {
        q: 'Which French ports do you ship to?',
        a: 'We coordinate FOB shipment to Le Havre, Marseille-Fos and Dunkerque; your freight forwarder handles routing and the onward leg from origin.',
      },
      {
        q: 'Is labelling prepared in French?',
        a: 'Yes — fibre content, care instructions and country of origin are prepared in French as part of the order, and your own brand artwork is applied to the same specification.',
      },
      {
        q: 'Do towels sold in France need the Triman logo?',
        a: 'Towels sold to households fall under the French textile scheme run by Refashion, which requires the Triman logo and its sorting information on the product. The French importer or brand registers with the scheme and supplies the artwork; we print it with the French labelling and you approve it on the sample.',
      },
      MOQ_FAQ,
      MATCH_FAQ,
      SAMPLE_FAQ,
    ],
  },


  'export/spain-cotton-towel-supplier': {
    section: 'export',
    eyebrow: 'Spain',
    seoTitle: 'Cotton Towel Supplier for Spanish Importers & Hotels',
    seoDescription:
      'Cotton towel supplier for Spanish hotel groups and importers — pool, beach and bath ranges made to spec in Solapur, FOB to Valencia and Barcelona.',
    heading: 'Cotton towel supplier for Spain.',
    lead: 'Pool and beach towels, hotel bath ranges, bathrobes and bath mats made to your specification at our partner mill in Solapur and shipped FOB direct — built for Spanish resort and hospitality volumes.',
    intro: [
      'Spanish hospitality runs on pool and beach towels in quantities most markets never touch, and they fail differently from bath towels: sun, chlorine and daily industrial washing pull colour out of a poorly dyed towel within a season. Vat-dyed cotton is the usual answer, and colour is approved by lab dip before bulk dyeing so a mid-season top-up matches the towels already at the poolside.',
      'Bath ranges, bathrobes and bath mats can be produced to one matched specification for the same property. Fibre-content and care labelling is prepared in Spanish, goods are REACH and GPSR compliant, and everything is woven at our manufacturing partner V P Mundada in Solapur and quoted FOB direct.',
    ],
    buyers: [
      'Hotel groups, resorts and beach clubs',
      'Importers and distributors supplying Spanish hospitality',
      'Retail and private-label brands',
      'Spa, wellness and holiday-apartment operators',
    ],
    faqs: [
      {
        q: 'Which Spanish ports do you ship to?',
        a: 'We coordinate FOB shipment to Valencia, Barcelona, Algeciras and Bilbao; your freight forwarder handles routing and the onward leg from origin.',
      },
      {
        q: 'Will pool towel colour survive a season of sun and chlorine?',
        a: 'Vat-dyed cotton is what we usually recommend for pool and beach programmes precisely because it holds colour through sun exposure and repeated commercial washing. Tell us the colours you need and we will develop lab dips for your approval before bulk.',
      },
      MOQ_FAQ,
      MATCH_FAQ,
      SAMPLE_FAQ,
    ],
  },

  'export/italy-cotton-towel-supplier': {
    section: 'export',
    eyebrow: 'Italy',
    seoTitle: 'Cotton Towel Supplier for Italian Importers',
    seoDescription:
      'Cotton towel supplier for Italian importers and hotels — jacquard, waffle and bordered towels made to design in Solapur, FOB to Genoa and La Spezia.',
    heading: 'Cotton towel supplier for Italian importers.',
    lead: 'Jacquard, waffle, bordered and plain cotton towels developed to your design at our partner mill in Solapur — for Italian retail brands, hotel groups and distributors, shipped FOB direct.',
    intro: [
      'Italian buyers tend to arrive with a design rather than a product code, which is the kind of brief this mill is set up for. Jacquard and dobby patterns are woven in, not printed, so the design holds through the wash instead of fading out of step with the towel; waffle and one-side-terry constructions are available where the look matters as much as the absorbency.',
      'Send a drawing, a photograph or a towel you already buy, and we will develop a matching specification — construction, border, GSM, colour — and quote against it before you commit. Colour is approved by lab dip before bulk dyeing, labelling is prepared in Italian, and goods are REACH and GPSR compliant.',
      'Italy adds a packaging rule of its own. Since 1 January 2023, under Legislative Decree 116/2020, all packaging placed on the Italian market must identify its material with the code set by EU Decision 97/129/EC, and packaging that reaches consumers must also tell them, in Italian, how to dispose of it; in some cases that information can sit behind a QR code or a website. For a retail towel range this touches the polybag, the belly band, the gift box and the carton, so send us the CONAI-style marking your brand uses, or tell us the packaging and we will set out the materials for you to mark.',
    ],
    buyers: [
      'Retail and private-label brands developing own designs',
      'Hotel groups, resorts and hospitality linen suppliers',
      'Importers and wholesale distributors',
      'Spa and wellness operators',
    ],
    faqs: [
      {
        q: 'Which Italian ports do you ship to?',
        a: 'We coordinate FOB shipment to Genoa, La Spezia, Livorno and Trieste; your freight forwarder handles routing and the onward leg from origin.',
      },
      {
        q: 'Can you weave our own jacquard design?',
        a: 'Yes — jacquard and dobby designs are developed to your artwork and woven into the towel rather than printed on it. Send the design and we will produce a sample for your approval before any bulk production begins.',
      },
      {
        q: 'What must the packaging of towels sold in Italy show?',
        a: 'Under Italy’s environmental labelling rules for packaging, in force since 1 January 2023, every packaging component must carry its material identification code, and consumer packaging must give disposal instructions in Italian. Tell us the packaging you need and we list its materials, so your marking can be printed on it before shipment.',
      },
      MOQ_FAQ,
      MATCH_FAQ,
      SAMPLE_FAQ,
    ],
  },

  'export/sweden-cotton-towel-supplier': {
    section: 'export',
    eyebrow: 'Sweden',
    seoTitle: 'Cotton Towel Supplier for Swedish Importers',
    seoDescription:
      'Cotton towel supplier for Swedish importers and hotels — OEKO-TEX certified towels made at our partner mill in Solapur, FOB direct to Gothenburg.',
    heading: 'Cotton towel supplier for Swedish importers.',
    lead: 'Bath towels, hotel ranges, bathrobes and bath mats made to your specification at our partner mill in Solapur — produced under OEKO-TEX and BSCI certification and shipped FOB direct to Gothenburg.',
    intro: [
      'Swedish buyers ask about the mill before they ask about the towel, and they ask for it in writing. The certification exists: OEKO-TEX STANDARD 100, MADE IN GREEN and STeP, ISO 9001:2015, GRS and amfori BSCI at our manufacturing partner V P Mundada in Solapur, and GOTS Version 7.0 for organic cotton linen through our partner Cotonex in Karur.',
      'Beyond the paperwork, the commercial relationship is direct — quotations and shipment come FOB from the mill, not through a trading chain — so a question about the dyehouse or the working conditions is answered by the people running the floor. Labelling is prepared in Swedish, and goods are REACH and GPSR compliant.',
      'In the Nordic market an ecolabel can decide the order. The Nordic Swan Ecolabel has product criteria for textiles that include home textiles such as towels, and separate criteria for textile services, the laundries that supply hotels and restaurants; under those, a licensed laundry has to buy most of its textiles ecolabelled or compliant with OEKO-TEX STANDARD 100. If your towels go into a Swan-licensed laundry or onto the shelf as an ecolabelled product, tell us which criteria and documents your licence asks for at the quotation stage, and we will confirm what can be supplied against them before you commit.',
    ],
    buyers: [
      'Importers and distributors supplying Swedish retail',
      'Hotel groups, spa and hospitality linen suppliers',
      'Retail and private-label brands with sustainability reporting',
      'Institutional and contract buyers',
    ],
    faqs: [
      {
        q: 'Which Swedish ports do you ship to?',
        a: 'We coordinate FOB shipment to Gothenburg, the largest port in Scandinavia, and to Stockholm, Helsingborg or Malmo where your forwarder prefers; the onward leg is handled by your freight forwarder.',
      },
      {
        q: 'Can you supply organic or recycled cotton?',
        a: 'Organic cotton linen is made by our partner Cotonex in Karur under GOTS Version 7.0, and the towel mill holds Global Recycled Standard certification. Tell us which standard your programme needs and we will confirm what can be supplied against it.',
      },
      {
        q: 'Our hotel laundry holds the Nordic Swan Ecolabel. What do we need from a towel supplier?',
        a: 'A Swan-licensed textile service has to buy most of its textiles ecolabelled or compliant with OEKO-TEX STANDARD 100, and keep the evidence. Send us the requirement and the documents your licence needs, and we confirm, before you order, which can be provided for the towels you want.',
      },
      MOQ_FAQ,
      MATCH_FAQ,
      SAMPLE_FAQ,
    ],
    relatedMarket: { href: '/sweden', label: 'Exporting to Sweden' },
  },

  'export/norway-cotton-towel-supplier': {
    section: 'export',
    eyebrow: 'Norway',
    seoTitle: 'Cotton Towel Supplier for Norwegian Importers',
    seoDescription:
      'Cotton towel supplier for Norwegian importers and hotel groups — towels made to spec at our partner mill in Solapur, sample-first, FOB direct to Oslo.',
    heading: 'Cotton towel supplier for Norwegian importers.',
    lead: 'Bath towels, hotel ranges, bathrobes and bath mats made to your specification at our partner mill in Solapur and shipped FOB direct to Norway, with the documentation your customs agent needs prepared for each shipment.',
    intro: [
      'Norway sits outside the EU customs union, so a shipment clears differently from one going to Sweden or Denmark next door — and the paperwork is where that difference shows up. Certificate of origin, commercial invoice, packing list and the supporting compliance documentation your customs agent asks for are prepared as a standard part of every shipment, not assembled after the container has sailed.',
      'The towels are made to your brief at our manufacturing partner V P Mundada in Solapur, weaving since 1972, under OEKO-TEX, ISO 9001:2015, GRS and amfori BSCI certification. A physical sample is approved before bulk, and colour is fixed by lab dip before bulk dyeing so repeat orders match.',
      'The trade terms changed in 2025. The India–EFTA Trade and Economic Partnership Agreement, signed in New Delhi in March 2024, entered into force on 1 October 2025, and Norway is one of its four EFTA members. The EFTA states cut or removed duty on most tariff lines for goods originating in India, some at once and some over a period of years, so the rate for your towels depends on their tariff code and on the agreement\'s schedule. The preference is claimed with proof that the goods meet the rules of origin, which is why the origin documentation is prepared with each shipment and your customs agent confirms the rate before you order.',
    ],
    buyers: [
      'Importers and distributors supplying Norwegian retail',
      'Hotel groups, resorts and hospitality linen suppliers',
      'Retail and private-label brands',
      'Spa, wellness and institutional buyers',
    ],
    faqs: [
      {
        q: 'Which Norwegian ports do you ship to?',
        a: 'We coordinate FOB shipment to Oslo, and to Gothenburg or Hamburg where your forwarder prefers to route overland from there; the onward leg is handled by your freight forwarder.',
      },
      {
        q: 'Does Norway being outside the EU change anything for us?',
        a: 'It changes the clearance paperwork rather than the product. Certificate of origin, commercial invoice, packing list and supporting compliance documentation are prepared for each shipment — tell us what your customs agent requires and we will confirm it before dispatch.',
      },
      {
        q: 'Does the India–EFTA agreement lower duty on towels imported into Norway?',
        a: 'It can. The India–EFTA Trade and Economic Partnership Agreement has been in force since 1 October 2025 and cuts or removes duty on most tariff lines for goods originating in India, some immediately and some in stages. Your customs agent confirms the current rate for the towel\'s tariff code and claims the preference; we supply the origin documentation it needs.',
      },
      MOQ_FAQ,
      MATCH_FAQ,
      SAMPLE_FAQ,
    ],
    relatedMarket: { href: '/norway', label: 'Exporting to Norway' },
  },

  'export/denmark-cotton-towel-supplier': {
    section: 'export',
    eyebrow: 'Denmark',
    seoTitle: 'Cotton Towel Supplier for Danish Importers',
    seoDescription:
      'Cotton towel supplier for Danish importers and design-led retail brands — OEKO-TEX certified towels made in Solapur, FOB direct to Aarhus and Copenhagen.',
    heading: 'Cotton towel supplier for Danish importers.',
    lead: 'Bath towels, waffle and bordered ranges, bathrobes and bath mats developed to your specification at our partner mill in Solapur — under OEKO-TEX certification, shipped FOB direct.',
    intro: [
      'Danish retail buys textiles on design and on provenance, usually in that order, and expects both to be verifiable. Weave, border, colour and finish are developed to your brief rather than picked from a range — waffle, dobby border, jacquard, zero-twist — and the mill\'s OEKO-TEX STANDARD 100, MADE IN GREEN and STeP certification, along with ISO 9001:2015, GRS and amfori BSCI, is the provenance side of that answered in documents rather than assurances.',
      'A physical sample is approved before bulk on every order, and colour is fixed by lab dip before bulk dyeing so the second production run matches the first. Labelling is prepared in Danish, and goods are REACH and GPSR compliant.',
      'Producer responsibility for textiles is coming to Denmark. The EU adopted rules in 2025 that require every member state to set up extended producer responsibility for textiles, and Danish business organisations expect the national rules to be sent for consultation in 2026 and put before the Folketing in spring 2027. When they apply, the company that first places towels on the Danish market, usually the importer or brand, will have to register and pay into a scheme for their collection and recycling. Nothing changes on the towel itself yet, but labelling, fibre content and product data kept per article will make the registration easier, so they are prepared with each order.',
    ],
    buyers: [
      'Design-led retail and private-label brands',
      'Importers and distributors supplying Danish retail',
      'Hotel groups, spa and hospitality operators',
      'Institutional and contract buyers',
    ],
    faqs: [
      {
        q: 'Which Danish ports do you ship to?',
        a: 'We coordinate FOB shipment to Aarhus and Copenhagen, and to Hamburg or Gothenburg where your forwarder prefers to route from there; the onward leg is handled by your freight forwarder.',
      },
      {
        q: 'Can you develop a towel to our own design?',
        a: 'Yes — weave, border, GSM, colour and finish are built to your brief, and a physical sample is developed for your approval before any bulk production. Send a design, a reference product or a towel you already buy and we will quote against it.',
      },
      {
        q: 'Will Danish producer responsibility for textiles affect towels we import?',
        a: 'It is expected to. EU rules adopted in 2025 require Denmark to introduce extended producer responsibility for textiles, with the Danish rules expected to go before the Folketing in spring 2027. The importer or brand that places towels on the Danish market will then register and pay into a scheme; we supply the fibre content and product data per article that registration asks for.',
      },
      MOQ_FAQ,
      MATCH_FAQ,
      SAMPLE_FAQ,
    ],
  },


  'export/japan-cotton-towel-supplier': {
    section: 'export',
    eyebrow: 'Japan',
    seoTitle: 'Cotton Towel Supplier for Japanese Importers',
    seoDescription:
      'Cotton towel supplier for Japanese importers and hotels — OEKO-TEX certified towels made to approved sample in Solapur, FOB to Tokyo and Yokohama.',
    heading: 'Cotton towel supplier for Japanese importers.',
    lead: 'Bath towels, hotel ranges, bathrobes and bath mats produced against an approved sample at our partner mill in Solapur and shipped FOB direct — for Japanese importers, hospitality groups and retail brands.',
    intro: [
      'Japanese buyers judge a supplier on the third shipment, not the first. Anyone can make a good sample; the question is whether production two years from now still matches it. That is why colour is approved by lab dip before bulk dyeing and every batch is checked against the approved sample — and why nothing enters bulk production before you have had a physical sample in your hands and said yes to it.',
      'Orders often start small and grow, and that is a normal way to begin here rather than something to apologise for: a first order at trial volume tells you more about a mill than any certificate. The mill holds OEKO-TEX STANDARD 100, MADE IN GREEN and STeP, ISO 9001:2015, GRS and amfori BSCI certification, and quotations come FOB direct from the mill, not through a trading chain.',
    ],
    buyers: [
      'Importers and trading companies supplying Japanese retail',
      'Hotel groups, ryokan and hospitality linen suppliers',
      'Retail and private-label brands',
      'Spa, onsen and wellness operators',
    ],
    faqs: [
      {
        q: 'Which Japanese ports do you ship to?',
        a: 'We coordinate FOB shipment to Tokyo, Yokohama, Kobe, Osaka and Nagoya; your freight forwarder handles routing and the onward leg from origin.',
      },
      {
        q: 'Can we start with a trial order before committing to volume?',
        a: 'Yes, and it is a sensible way to begin. Tell us the specification and the trial quantity you have in mind and our export team will confirm what is workable for that product before you order.',
      },
      MOQ_FAQ,
      MATCH_FAQ,
      SAMPLE_FAQ,
    ],
  },

  'export/south-korea-cotton-towel-supplier': {
    section: 'export',
    eyebrow: 'South Korea',
    seoTitle: 'Cotton Towel Supplier for South Korean Importers',
    seoDescription:
      'Cotton towel supplier for Korean importers and hotels — OEKO-TEX certified towels made to spec at our Solapur partner mill, FOB to Busan and Incheon.',
    heading: 'Cotton towel supplier for South Korean importers.',
    lead: 'Bath towels, hotel ranges, bathrobes and bath mats made to your specification at our partner mill in Solapur and shipped FOB direct to Busan and Incheon — for Korean importers, hospitality groups and retail brands.',
    intro: [
      'Korean hospitality and retail both move quickly on ranges, which puts the pressure on development time rather than on price alone. Send a reference product or a brief and we will develop a matching specification — GSM, construction, border, colour — and quote against it before you commit to anything, with a physical sample approved before bulk.',
      'Production is at our manufacturing partner V P Mundada in Solapur, weaving since 1972, under OEKO-TEX STANDARD 100, MADE IN GREEN and STeP, ISO 9001:2015, GRS and amfori BSCI certification. Colour is approved by lab dip before bulk dyeing, so when a range reorders it matches what is already on the shelf.',
    ],
    buyers: [
      'Importers and distributors supplying Korean retail',
      'Hotel groups, resorts and hospitality linen suppliers',
      'Retail, e-commerce and private-label brands',
      'Spa, jjimjilbang and wellness operators',
    ],
    faqs: [
      {
        q: 'Which Korean ports do you ship to?',
        a: 'We coordinate FOB shipment to Busan, one of the world\'s largest container ports, and to Incheon; your freight forwarder handles routing and the onward leg from origin.',
      },
      {
        q: 'How quickly can you develop a sample from our reference?',
        a: 'Development time depends on the construction and whether new colours need lab dips. Send the reference and we will confirm a realistic sample timeline along with the quotation, rather than promising a date before we have seen it.',
      },
      MOQ_FAQ,
      MATCH_FAQ,
      SAMPLE_FAQ,
    ],
  },

  'export/new-zealand-cotton-towel-supplier': {
    section: 'export',
    eyebrow: 'New Zealand',
    seoTitle: 'Cotton Towel Supplier for New Zealand Importers',
    seoDescription:
      'Cotton towel supplier for New Zealand importers and hotels — bath, pool and beach ranges made to spec in Solapur, FOB direct to Auckland and Tauranga.',
    heading: 'Cotton towel supplier for New Zealand importers.',
    lead: 'Bath towels, pool and beach ranges, bathrobes and bath mats made to your specification at our partner mill in Solapur and shipped FOB direct to New Zealand.',
    intro: [
      'New Zealand orders are usually smaller than Australian ones and the freight leg is longer, which makes what goes into a container matter more than how often one ships. A single order can combine several specifications — bath, pool and beach, bathrobes, bath mats — so a season\'s range travels together instead of arriving in pieces across three shipments.',
      'Everything is built to your brief at our manufacturing partner V P Mundada in Solapur, with a physical sample approved before bulk and lab-dip colour approval before bulk dyeing, so next season\'s repeat matches this one. Certificate of origin, commercial invoice and packing list are prepared with each shipment.',
      'Two New Zealand consumer information standards apply to textiles sold to consumers: the Consumer Information Standards (Care Labelling) Regulations 2000, which make care labels mandatory for many new textile goods including household fabrics, and the Consumer Information Standards (Fibre Content Labelling) Regulations 2000. The Commerce Commission enforces both, so the care and fibre-content labels are printed to them as part of the order and checked on the sample. New Zealand and Australian labelling share AS/NZS standards, so if your range is sold in both countries, tell us and the labels can be planned for both from the start.',
    ],
    buyers: [
      'Importers and wholesale distributors supplying NZ retail',
      'Hotels, lodges, motels and holiday-park operators',
      'Surf, beach and lifestyle brands running private label',
      'Spa, gym and aged-care buyers',
    ],
    faqs: [
      {
        q: 'Which New Zealand ports do you ship to?',
        a: 'We coordinate FOB shipment to Auckland, Tauranga and Lyttelton; your freight forwarder handles routing and the onward leg from origin.',
      },
      {
        q: 'Can we combine several products in one shipment?',
        a: 'Yes — a single order can carry several specifications across bath, pool, beach, robes and mats. Because colour is lab-dip approved before bulk dyeing, the whole range still arrives consistent with what you approved.',
      },
      {
        q: 'What labels do towels need in New Zealand?',
        a: 'Towels and other household textiles sold to consumers generally need a care label under the Consumer Information Standards (Care Labelling) Regulations 2000 and fibre-content labelling under the Consumer Information Standards (Fibre Content Labelling) Regulations 2000. Both are printed to your artwork and approved on the sample.',
      },
      MOQ_FAQ,
      MATCH_FAQ,
      SAMPLE_FAQ,
    ],
  },

  'export/poland-cotton-towel-supplier': {
    section: 'export',
    eyebrow: 'Poland',
    seoTitle: 'Cotton Towel Supplier for Polish Importers',
    seoDescription:
      'Cotton towel supplier for Polish importers and hotels — ringspun towels made at our partner mill in Solapur, sample-first, FOB, EU-standard documentation.',
    heading: 'Cotton towel supplier for Polish importers.',
    lead: 'Bath towels, hotel ranges, bathrobes and bath mats in 100% cotton ringspun, made to your specification at our partner mill in Solapur and shipped FOB direct to Polish importers, distributors and hospitality buyers.',
    intro: [
      "Poland's hotel and hospitality sector has expanded faster than its neighbours over the last decade, and a fair share of that growth is in mid-market and business hotels rather than five-star flagships — which puts a premium on towels that hold a consistent standard across a large property count rather than a single showpiece property. As an EU member state, Poland sits in the same regulatory framework as our existing German, Dutch and French buyers, so the same certification and documentation set already answers most compliance questions before they're asked.",
      "Towels are woven at our manufacturing partner V P Mundada in Solapur, weaving since 1972, and quoted FOB direct. Bath towels, hotel and border ranges, bathrobes and bath mats are built to your GSM, size, colour and border, with a physical sample approved and colour fixed by lab dip before anything goes to bulk — the sequence that keeps a hundred-property rollout consistent rather than assembled from whatever shipped closest to on time.",
      'For goods sold to consumers in Poland, language is the rule to plan for. The Act on the Polish Language requires information addressed to consumers, such as the name of the product, instructions and warranty terms, to be given in Polish, and the EU Textile Regulation adds that the fibre composition must appear in the language of the member state where the towel is sold. Hotel and hospitality orders bought for a property\'s own use are a different case from retail, so tell us how the towels will be sold and the labels and packaging are planned accordingly, with Polish text supplied by you or your importer.',
    ],
    buyers: [
      'Importers and distributors supplying Polish and Central European retail',
      'Hotel groups and property management companies running multiple sites',
      'Retail and private-label brands developing own-brand towel lines',
      'Spa, wellness and healthcare institutional buyers',
    ],
    faqs: [
      {
        q: 'Does EU membership change anything about how you document a shipment to Poland?',
        a: 'The compliance documentation is the same set we prepare for our German, Dutch and French shipments — certificate of origin, commercial invoice, packing list and supporting paperwork — since Poland sits in the same EU regulatory framework as those markets.',
      },
      {
        q: 'Can you support a rollout across multiple properties at once?',
        a: 'Yes — one order can be built to a single specification and shipped as one consignment, with colour fixed by lab dip so every property in the rollout receives the same standard rather than a batch-to-batch drift.',
      },
      {
        q: 'Do labels for towels sold in Poland have to be in Polish?',
        a: 'For towels sold to consumers, yes: Polish law requires consumer information in Polish, and EU rules require the fibre composition in the language of the country of sale. Send the Polish text, or have your importer approve ours, and it is printed on the label and packaging before bulk production.',
      },
      MOQ_FAQ,
      MATCH_FAQ,
      SAMPLE_FAQ,
    ],
    relatedMarket: { href: '/poland', label: 'Exporting to Poland' },
  },

  'export/qatar-cotton-towel-supplier': {
    section: 'export',
    eyebrow: 'Qatar',
    seoTitle: 'Hotel Linen & Towel Supplier for Qatar Hotels',
    seoDescription:
      'Hotel towels, bathrobes and bed linen from India for Qatar hotel groups and importers: five-star specifications, sample-first, FOB direct to Hamad Port.',
    heading: 'Hotel towel and linen supplier for Qatar.',
    lead: 'Bath towels, hotel ranges, bathrobes and bath mats in 100% cotton ringspun, made to your specification at our partner mill in Solapur and shipped FOB direct to Qatar.',
    intro: [
      "Qatar has been building hotel capacity faster than almost anywhere else in the Gulf over the past several years, and a lot of that new supply sits at the upper end — five-star and luxury properties where guests notice towel quality specifically, not just whether one was provided. That raises the bar on GSM, hand-feel and colour consistency compared with a budget or mid-market programme, and it's worth specifying accordingly rather than defaulting to a standard hospitality spec.",
      'Qatar is a member of the Gulf Cooperation Council alongside the UAE and Saudi Arabia, both existing export markets for us, so the certification and compliance documentation we already prepare for those shipments — OEKO-TEX, ISO, BSCI, certificate of origin — covers the same ground here. Production is at our manufacturing partner V P Mundada in Solapur, weaving since 1972, with FOB shipment coordinated to Hamad Port.',
      'At the upper end, the bed linen is judged as closely as the towels. Bed sheets, pillow covers, tablecloths and napkins are made by our linen partner Cotonex in Karur and can be quoted with the towels in one enquiry: percale or sateen, the thread count and the colour are agreed on samples before bulk, as they are for the towels. Our hotel linen page explains how the two are specified together.',
    ],
    buyers: [
      'Luxury and five-star hotel groups and resort operators',
      'Importers and distributors supplying Qatari hospitality',
      'Private-label brands developing branded guest amenity ranges',
      'Spa and wellness operators within hotel and resort properties',
    ],
    faqs: [
      {
        q: 'Can you meet the specification expected at a five-star property?',
        a: "Yes — GSM, yarn and finish are built to your brief rather than a fixed standard hospitality spec, and a physical sample is approved before bulk so you can confirm hand-feel and weight match what a luxury property expects before committing.",
      },
      {
        q: 'Do you supply hotel bed linen for Qatar as well as towels?',
        a: 'Yes. Bed sheets, pillow covers, tablecloths and napkins are made by our linen partner Cotonex in Karur and can be quoted with your towels in one enquiry. Send the sheet sizes, weave and thread count your properties use.',
      },
      {
        q: 'Which port do you ship to for Qatar?',
        a: 'FOB shipment is coordinated to Hamad Port; your freight forwarder confirms routing and the onward leg to your warehouse or property.',
      },
      MOQ_FAQ,
      MATCH_FAQ,
      SAMPLE_FAQ,
    ],
  },

  'export/oman-cotton-towel-supplier': {
    section: 'export',
    eyebrow: 'Oman',
    seoTitle: 'Cotton Towel Supplier for Oman Importers & Hotels',
    seoDescription:
      'Cotton towel supplier for Oman hotel groups and importers — ringspun towels made at our partner mill in Solapur, sample-first, FOB to Sohar and Salalah.',
    heading: 'Cotton towel supplier for Oman importers and hotels.',
    lead: 'Bath towels, hotel ranges, bathrobes and bath mats in 100% cotton ringspun, made to your specification at our partner mill in Solapur and shipped FOB direct to Oman.',
    intro: [
      "Oman's tourism sector has been growing more deliberately than its Gulf neighbours — fewer mega-developments, more mid-size resorts and heritage properties — which tends to favour buyers who want a mill relationship they can reorder from consistently over several years rather than a one-off bulk purchase for a single opening. That consistency is largely a colour and batch-tracking question: lab-dip approval before bulk dyeing, and every batch checked against what you approved originally.",
      "As a member of the Gulf Cooperation Council alongside the UAE, Saudi Arabia and Qatar, Oman sits in a regulatory environment our export documentation already covers. Towels are woven at our manufacturing partner V P Mundada in Solapur, weaving since 1972, and quoted FOB direct with shipment coordinated to Sohar or Salalah depending on your onward routing.",
    ],
    buyers: [
      'Resort, heritage and boutique hotel operators',
      'Importers and distributors supplying Omani hospitality and retail',
      'Private-label brands developing own-brand towel ranges',
      'Spa and wellness operators',
    ],
    faqs: [
      {
        q: 'Which ports do you ship to for Oman?',
        a: 'FOB shipment is coordinated to Sohar or Salalah depending on your preferred routing; your freight forwarder confirms which suits your onward leg.',
      },
      {
        q: 'Can we reorder years later and still match the original order?',
        a: "Yes — colour is fixed by lab dip before bulk dyeing and every batch is checked against the sample you originally approved, which is what keeps a reorder placed years later matching what's already in service.",
      },
      MOQ_FAQ,
      MATCH_FAQ,
      SAMPLE_FAQ,
    ],
  },

  'export/brazil-cotton-towel-supplier': {
    section: 'export',
    eyebrow: 'Brazil',
    seoTitle: 'Cotton Towel Supplier for Brazilian Importers',
    seoDescription:
      'Cotton towel supplier for Brazilian importers and hotel groups — ringspun towels made at our partner mill in Solapur, sample-first, FOB direct to Santos.',
    heading: 'Cotton towel supplier for Brazilian importers.',
    lead: 'Bath towels, beach and pool ranges, bathrobes and bath mats in 100% cotton ringspun, made to your specification at our partner mill in Solapur and shipped FOB direct to Brazil.',
    intro: [
      "Brazil is the largest single hospitality and retail market in South America, and buyers here are as likely to be sourcing beach and pool ranges as bath programmes — Brazil's own coastline drives a genuinely large domestic pool-towel and beach-towel category alongside standard hotel bath ranges, which is worth specifying separately since the colour and weight decisions for each are different (striped or patterned for pool and beach, matched-set consistency for bath).",
      "Brazil is a founding member of Mercosur, the regional trade bloc it shares with Argentina, Uruguay and Paraguay. Towels are woven at our manufacturing partner V P Mundada in Solapur and quoted FOB direct, with shipment coordinated to Santos — Brazil's principal container port — and certificate of origin, commercial invoice and packing list prepared as standard.",
    ],
    buyers: [
      'Importers and distributors supplying Brazilian retail and hospitality',
      'Hotel, resort and beach-club operators',
      'Retail chains and private-label brands',
      'Spa and wellness operators',
    ],
    faqs: [
      {
        q: 'Which Brazilian port do you ship to?',
        a: 'FOB shipment is coordinated to Santos, Brazil’s principal container port; your freight forwarder handles routing and the onward leg from there.',
      },
      {
        q: 'Can you supply beach and pool towels alongside a hotel bath programme?',
        a: 'Yes — both can be produced to a matched or separately specified colourway in the same order, with striped or patterned colourways generally recommended for pool and beach use since they hide chlorine and sun staining better than solid white.',
      },
      MOQ_FAQ,
      MATCH_FAQ,
      SAMPLE_FAQ,
    ],
    relatedMarket: { href: '/south-america', label: 'Exporting to South America' },
  },

  'export/mexico-cotton-towel-supplier': {
    section: 'export',
    eyebrow: 'Mexico',
    seoTitle: 'Cotton Towel Supplier for Mexican Importers & Resorts',
    seoDescription:
      'Cotton towel supplier for Mexican resorts and hotel groups — ringspun towels made at our partner mill in Solapur, sample-first, FOB direct to Manzanillo.',
    heading: 'Cotton towel supplier for Mexican importers and resorts.',
    lead: 'Bath towels, pool and beach ranges, bathrobes and bath mats in 100% cotton ringspun, made to your specification at our partner mill in Solapur and shipped FOB direct to Mexico.',
    intro: [
      "Mexico's resort corridor — Cancun, the Riviera Maya, Los Cabos and Puerto Vallarta among others — runs some of the highest towel turnover of any hospitality market we quote for, since pool and beach towels there are used once per lounger session rather than reused across a stay. That volume makes colourway the first decision rather than an afterthought: striped or patterned pool towels visibly outlast solid white against chlorine and sun exposure, which matters more at resort-scale turnover than it does for a standard city hotel.",
      "Mexico is part of the USMCA trade agreement alongside the United States and Canada, both existing export markets for us. Towels are woven at our manufacturing partner V P Mundada in Solapur, weaving since 1972, and quoted FOB direct, with shipment coordinated to Manzanillo, Mexico's principal Pacific container port.",
    ],
    buyers: [
      'Resort groups and beach-club operators along Mexico’s coastal corridors',
      'Importers and distributors supplying Mexican retail and hospitality',
      'Private-label brands developing resort-branded amenity ranges',
      'Spa and wellness operators within resort properties',
    ],
    faqs: [
      {
        q: 'Which Mexican port do you ship to?',
        a: 'FOB shipment is coordinated to Manzanillo, Mexico’s principal Pacific container port; your freight forwarder confirms routing and the onward leg to your destination.',
      },
      {
        q: 'What colourway do you recommend for a resort pool programme?',
        a: 'Striped or patterned colourways over solid white, since resort-scale turnover means more chlorine and sun exposure per towel than a standard hotel sees, and pattern hides that staining far better than white does.',
      },
      MOQ_FAQ,
      MATCH_FAQ,
      SAMPLE_FAQ,
    ],
  },

  'export/chile-cotton-towel-supplier': {
    section: 'export',
    eyebrow: 'Chile',
    seoTitle: 'Cotton Towel Supplier for Chilean Importers',
    seoDescription:
      'Cotton towel supplier for Chilean importers and hotels — ringspun towels made at our partner mill in Solapur, sample-first, FOB direct to San Antonio.',
    heading: 'Cotton towel supplier for Chilean importers.',
    lead: 'Bath towels, hotel ranges, bathrobes and bath mats in 100% cotton ringspun, made to your specification at our partner mill in Solapur and shipped FOB direct to Chile.',
    intro: [
      "Chilean distributors buying towels from India are usually comparing an Indian mill against options from China or Brazil on landed cost first, and on whether quality holds through a second and third order second — which is exactly where a supplier's process, not its price list, ends up mattering. Lab-dip colour approval before bulk dyeing and batch checking against the original sample are what keep a reorder placed a year later matching the one already on the shelf.",
      'Chile is a member of the Pacific Alliance alongside Mexico, Colombia and Peru — all export markets for us. Towels are woven at our manufacturing partner V P Mundada in Solapur, weaving since 1972, and quoted FOB direct, with shipment coordinated to San Antonio, Chile’s principal container port.',
    ],
    buyers: [
      'Importers and distributors supplying Chilean retail and hospitality',
      'Hotel groups and resort operators',
      'Retail chains and private-label brands',
      'Spa and wellness institutional buyers',
    ],
    faqs: [
      {
        q: 'Which Chilean port do you ship to?',
        a: 'FOB shipment is coordinated to San Antonio, Chile’s principal container port; your freight forwarder handles routing and the onward leg from there.',
      },
      {
        q: 'How do you compare on landed cost against a Chinese or Brazilian supplier?',
        a: 'We quote FOB direct from the mill so you can build the landed cost comparison yourself with your own freight rates — what we can tell you directly is the process behind the price: sample-first, lab-dip colour approval, and batch checking against what you approved.',
      },
      MOQ_FAQ,
      MATCH_FAQ,
      SAMPLE_FAQ,
    ],
  },

  'export/colombia-cotton-towel-supplier': {
    section: 'export',
    eyebrow: 'Colombia',
    seoTitle: 'Cotton Towel Supplier for Colombian Importers',
    seoDescription:
      'Cotton towel supplier for Colombian importers and hotels — ringspun towels made at our partner mill in Solapur, sample-first, FOB to Cartagena.',
    heading: 'Cotton towel supplier for Colombian importers.',
    lead: 'Bath towels, pool and beach ranges, bathrobes and bath mats in 100% cotton ringspun, made to your specification at our partner mill in Solapur and shipped FOB direct to Colombia.',
    intro: [
      "Cartagena's hotel and resort sector has grown into one of the more established hospitality markets on Colombia's coast, and buyers there tend to need both a bath-towel programme for rooms and a separate pool or beach specification for the waterfront side of the property — two different colour and weight decisions under one order rather than one specification stretched to cover both jobs.",
      'Colombia is a member of the Pacific Alliance alongside Mexico, Chile and Peru. Towels are woven at our manufacturing partner V P Mundada in Solapur, weaving since 1972, and quoted FOB direct, with shipment coordinated to Cartagena, Colombia’s principal Caribbean container port.',
    ],
    buyers: [
      'Hotel and resort operators along Colombia’s Caribbean coast',
      'Importers and distributors supplying Colombian retail and hospitality',
      'Retail chains and private-label brands',
      'Spa and wellness operators',
    ],
    faqs: [
      {
        q: 'Which Colombian port do you ship to?',
        a: 'FOB shipment is coordinated to Cartagena, Colombia’s principal Caribbean container port; your freight forwarder confirms routing and the onward leg from there.',
      },
      {
        q: 'Can a bath and pool towel programme be ordered together?',
        a: 'Yes — they are usually specified separately even within one order, since a bath programme is built for matched-set consistency while a pool or beach range is usually better in a striped or patterned colourway to handle chlorine and sun exposure.',
      },
      MOQ_FAQ,
      MATCH_FAQ,
      SAMPLE_FAQ,
    ],
  },

  'export/peru-cotton-towel-supplier': {
    section: 'export',
    eyebrow: 'Peru',
    seoTitle: 'Cotton Towel Supplier for Peruvian Importers',
    seoDescription:
      'Cotton towel supplier for Peruvian importers and hotel groups — ringspun towels made at our partner mill in Solapur, sample-first, FOB direct to Callao.',
    heading: 'Cotton towel supplier for Peruvian importers.',
    lead: 'Bath towels, hotel ranges, bathrobes and bath mats in 100% cotton ringspun, made to your specification at our partner mill in Solapur and shipped FOB direct to Peru.',
    intro: [
      "Peru's hospitality demand runs across two quite different property types — city hotels in Lima serving business travel, and the tourism circuit around Cusco and the Sacred Valley serving a completely different guest — and a specification that works for one doesn't automatically suit the other. Altitude properties around Cusco run smaller, more boutique operations where a consistent matched set across a modest room count matters more than volume pricing.",
      'Peru is a member of the Pacific Alliance alongside Mexico, Chile and Colombia. Towels are woven at our manufacturing partner V P Mundada in Solapur, weaving since 1972, and quoted FOB direct, with shipment coordinated to Callao, Peru’s principal container port near Lima.',
    ],
    buyers: [
      'City hotels and business-travel properties in Lima',
      'Boutique hotels and lodges on the Cusco and Sacred Valley tourism circuit',
      'Importers and distributors supplying Peruvian retail and hospitality',
      'Private-label brands and spa operators',
    ],
    faqs: [
      {
        q: 'Which Peruvian port do you ship to?',
        a: 'FOB shipment is coordinated to Callao, Peru’s principal container port near Lima; your freight forwarder handles routing and the onward leg from there.',
      },
      {
        q: 'Can a small boutique property still get a matched specification?',
        a: "Yes — order size doesn't change the process. A physical sample is approved before bulk regardless of quantity, so even a modest room count gets the same matched-set consistency a larger property would.",
      },
      MOQ_FAQ,
      MATCH_FAQ,
      SAMPLE_FAQ,
    ],
  },

  'solutions/cotton-towel-manufacturer-india': {
    section: 'solutions',
    eyebrow: 'Sourcing from India',
    // "Manufacturer" and "exporter" are searched about equally for this —
    // covering both here, rather than picking one, is why both appear.
    seoTitle: 'Cotton Terry Towel Manufacturer & Exporter in India',
    seoDescription:
      'Cotton towel manufacturer and exporter in Solapur since 1972 — OEKO-TEX, ISO, BSCI certified, plus GOTS organic linen via our Karur partner.',
    heading: 'Cotton towel manufacturer in India.',
    lead: 'Bath towels, hotel ranges, bathrobes and bath mats made to your specification at our partner mill in Solapur — one of India\'s oldest towel-weaving centres — and shipped FOB direct from Nhava Sheva or Mundra to importers worldwide.',
    intro: [
      'Solapur has been a towel-weaving city for longer than most of the mills operating there today, and ours is one of them: V P Mundada has been weaving in Solapur since 1972. That matters to a buyer evaluating India as a source, not just this one supplier, because a manufacturing cluster this established means depth — trained weaving and finishing labour, dyehouses built for cotton terry specifically, and a supply chain used to producing at export volume, not a single factory operating in isolation.',
      'India also grows a large share of the world\'s cotton, which is the other half of why buyers evaluate it as a source in the first place — raw material proximity keeps cost and lead time more predictable than importing cotton to weave elsewhere. What we add on top of that is process: a physical sample approved before bulk, colour fixed by lab dip before bulk dyeing, and certification — OEKO-TEX STANDARD 100, MADE IN GREEN and STeP, ISO 9001:2015, GRS and amfori BSCI at the towel mill — that answers the compliance questions a first-time buyer from India usually has before anything else.',
      'Cotton is not one product here, either. Towels are woven at V P Mundada in Solapur; organic cotton bed and table linen is made by our partner Cotonex in Karur under GOTS Version 7.0 — a separate certification, for a separate line, and one worth naming correctly rather than folding into the towel mill\'s certifications as if it were the same claim.',
    ],
    buyers: [
      'Importers and distributors opening a new supply line from India',
      'Retail and hospitality brands diversifying their supplier base',
      'Private-label brands looking for a mill rather than a trading company',
      'Buyers already importing from India who want to add towels to an existing supply chain',
    ],
    faqs: [
      {
        q: 'Why do so many towel buyers source from India?',
        a: 'Raw cotton availability, weaving expertise concentrated in established manufacturing clusters like Solapur, and export infrastructure built specifically around textile shipments all keep FOB pricing competitive without a compromise on certification or process — which is why India remains one of the largest towel-exporting countries rather than a low-cost alternative to something better made elsewhere.',
      },
      {
        q: 'Which Indian ports do you ship from?',
        a: 'FOB shipment is coordinated from Nhava Sheva (JNPT) near Mumbai and from Mundra in Gujarat, the two ports handling the large majority of India\'s containerised textile exports; your freight forwarder confirms routing and the onward leg to your destination.',
      },
      {
        q: 'Which countries do you currently export to?',
        a: 'North America (the USA, Canada and Mexico), Europe (the UK, Germany, the Netherlands, France, Spain, Italy, Sweden, Norway, Denmark and Poland), the Middle East (the UAE, Saudi Arabia, Qatar and Oman), Asia-Pacific (Japan, South Korea, New Zealand and Australia), South Africa, and South America (including Brazil, Chile, Colombia and Peru). Container-load FOB shipping from Nhava Sheva or Mundra reaches all of these on standard commercial routes — see the sourcing guide for your own country for the specifics that differ by destination, like labelling and customs documentation.',
      },
      {
        q: 'What is the difference between a towel manufacturer and a towel exporter?',
        a: 'The manufacturer weaves the towel; the exporter handles everything around the shipment — quotation, documentation, freight coordination and communication with you. Kiran Global Exports exports towels woven at our manufacturing partner V P Mundada in Solapur, and quotes and ships FOB direct from that mill, so the mill is named and not hidden behind a chain of traders.',
      },
      {
        q: 'Where in India are towels made?',
        a: 'Textile production in India is concentrated in a few clusters — Solapur in Maharashtra, where our partner mill has been weaving since 1972, is one of the oldest towel-weaving centres, and other home-textile centres include Karur in Tamil Nadu and Panipat in Haryana. Which one suits your order depends on the product; tell us what you need and we will say plainly whether it is something our mill makes.',
      },
      {
        q: 'Do we deal with the mill directly, or through a trading company?',
        a: 'Directly. Kiran Global Exports quotes and ships FOB from our manufacturing partner V P Mundada in Solapur, so a specification question is answered by the people running the production floor, not relayed through an intermediary.',
      },
      {
        q: 'Can we also source organic cotton linen from India through you?',
        a: 'Yes — bed and table linen in organic cotton is made by our partner Cotonex in Karur, certified under GOTS Version 7.0. It ships alongside a towel order or on its own, quoted and documented separately since it is a different certification from the towel mill\'s.',
      },
      {
        q: 'How do I actually request a quotation?',
        a: 'Send us the product, an approximate quantity and your destination port — a reference product or photo helps if you already buy something similar elsewhere. We reply with a proposed specification and, once you confirm it, a physical sample follows before anything goes to bulk. For a container-load order, see our bulk hotel towels page for how packing and lead time are confirmed at that volume.',
      },
      MOQ_FAQ,
      MATCH_FAQ,
      SAMPLE_FAQ,
    ],
  },

  'solutions/hotel-towel-manufacturer': {
    section: 'solutions',
    eyebrow: 'Hospitality',
    seoTitle: 'Hotel Towel Manufacturer & Supplier in India',
    seoDescription:
      'Hotel towel manufacturer for resorts and hospitality distributors — ringspun, zero-twist and vat-dyed ranges matched to your laundry, made in Solapur.',
    heading: 'Hotel towel manufacturer for hospitality buyers.',
    lead: 'Towels specified around how they will be washed. For hotels and resorts we build ringspun terry for high-volume commercial laundering, zero-twist for suites and spas where softness leads, and vat-dyed colour that holds through repeated washing — made to a consistent GSM at our partner mill in Solapur and supplied in bulk.',
    intro: [
      'A hotel towel fails in one of three ways: the pile mats down, the white goes grey, or the colour drifts so the third order no longer matches the first two. All three are decided at the mill, not in the linen room. We build hospitality ranges around that — ringspun terry where the pile has to survive high-volume commercial laundering, zero-twist where softness on first touch matters more than wash count, vat-dyed colour for retention through industrial laundering, and a dobby border woven in rather than printed, so housekeeping can tell a hand towel from a bath towel from a bath mat at a glance in a stack.',
      'Everything is produced at our manufacturing partner V P Mundada in Solapur, weaving since 1972, to one consistent GSM across repeat orders. A full property set — bath towels and bath sheets, hand and face towels, pool and beach towels, bath mats and bathrobes — can be made to a single matched specification, and lab-dip colour approval before bulk dyeing is what keeps a reorder matching what is already in service.',
    ],
    buyers: [
      'Hotel groups, resorts and boutique properties',
      'Hospitality linen distributors and contract suppliers',
      'Spa, pool, gym and wellness operators',
      'Serviced apartments, cruise and healthcare linen buyers',
    ],
    faqs: [
      {
        q: 'Which towels do you recommend for hotel use?',
        a: 'It depends on how they will be washed. Ringspun terry is the workhorse for high-volume commercial laundering; zero-twist is softer and more absorbent but rewards gentler handling, so it suits suites, spas and boutique properties; vat-dyed colour is the choice for anything coloured. Tell us your laundry set-up and we will recommend against it.',
      },
      {
        q: 'Can you supply a full hospitality set, not just bath towels?',
        a: 'Yes — bath towels and bath sheets, hand and face towels, pool and beach towels, bath mats and bathrobes can all be produced to a matched specification for the same property.',
      },
      {
        q: 'Will a reorder match the towels we already have in service?',
        a: 'Colour is approved by lab dip before bulk dyeing and every batch is checked against the approved sample, so a later shipment matches the one already in your linen room.',
      },
      {
        q: 'What GSM should hotel towels be?',
        a: 'Most full-service hotels specify 500–600 GSM: it absorbs comfortably and holds up to repeated commercial laundering. 300–400 GSM dries faster and costs less to launder, which suits high-occupancy properties where laundry turnaround is tight; 600–900 GSM is the luxury and spa end. We confirm the GSM against a sample you have approved, together with the yarn and construction, rather than quote a number before we know how the towel will be used.',
      },
      {
        q: 'How many towels should a hotel order?',
        a: 'Work it out per product: rooms × towels per room × par level, where par is the number of complete sets that exist for each room at once. A par of around 3 (one set in the room, one in the laundry, one on the shelf) suits an on-site laundry; 4 or 5 suits an outsourced one. For example, 100 rooms with 2 bath towels each at a par of 3 is 600 bath towels, before an allowance for loss and rejects. Our guide to par levels works through a full example.',
      },
      {
        q: 'Which port do you ship from?',
        a: 'FOB shipment is coordinated from Nhava Sheva (JNPT) near Mumbai or from Mundra in Gujarat, whichever suits the mill and your destination; your freight forwarder confirms the routing and the onward leg.',
      },
      MOQ_FAQ,
      SAMPLE_FAQ,
    ],
    relatedMarket: { href: '/updates/how-many-towels-does-a-hotel-need-par-levels-and-quantity', label: 'How many towels does a hotel need? Par levels, worked through' },
  },

  'solutions/private-label-towel-manufacturer': {
    section: 'solutions',
    eyebrow: 'Private Label',
    seoTitle: 'Private Label Towel Manufacturer in India',
    seoDescription:
      'Private label towel manufacturer for retail brands — your specification, woven labels and branded packaging, made at our Solapur partner mill.',
    heading: 'Private label towel manufacturer.',
    lead: 'Your brand, your specification, made at the mill. GSM, size, colour, border, weave and packaging are built to your brief, finished with your woven labels and branded packaging, and confirmed by a physical sample before anything goes to bulk.',
    intro: [
      'Private label only works if the product is genuinely yours, not a stock towel with your label sewn on. GSM, size, colour, border design, weave and construction are all built to your brief, then finished with your woven labels, hang tags and branded packaging — so what reaches your customer carries your brand from the towel outward, and nothing identifies us.',
      'Send a brief, a reference product or a towel you already buy from another supplier, and we will develop a matching specification and quote against it before you commit to anything. Production is at our manufacturing partner V P Mundada in Solapur, weaving since 1972, under OEKO-TEX STANDARD 100, MADE IN GREEN, STeP, ISO 9001:2015, GRS and BSCI certification — the compliance evidence retail buyers increasingly ask to see before they list a line. A physical sample is approved before bulk on every order.',
    ],
    buyers: [
      'Retail chains and department stores building own-brand lines',
      'E-commerce and DTC brands launching a towel range',
      'Distributors and wholesalers supplying under their own label',
      'Hotel and spa brands wanting branded guest towels',
    ],
    faqs: [
      {
        q: 'What can be customised on a private-label order?',
        a: 'GSM, size, colour, border design, weave and construction, plus woven labels, hang tags and branded packaging. Send us a brief or a reference product and we will build the specification around it.',
      },
      {
        q: 'Do you produce under our own brand name?',
        a: 'Yes — the goods ship under your label and packaging. Your customers see your brand, not ours.',
      },
      {
        q: 'How can our logo go on the towel?',
        a: 'Three ways. Woven — a woven label, or the design woven into the cloth itself as a jacquard border or band — is the most durable. Embroidery sits in the middle and needs care on looped terry so the pile does not pucker. Heat-transfer is the cheapest and quickest to sample, and the first to show wear after repeated washing, so it suits a short run or a trial rather than a towel laundered every day.',
      },
      {
        q: 'What do you need from us to quote a private label range?',
        a: 'What the towel is for, the finished size, the weight (GSM) or the feel you want, the construction if you know it, the colours, the quantity, and how it will be branded and packed — labels, hang tags, packaging and carton marking. With those we can quote; without them we will ask, because each one changes the price.',
      },
      {
        q: 'Who decides what our retail labels say?',
        a: 'You do, as the brand owner, and the wording has to follow the rules of the country you sell in — fibre content, care instructions and any origin marking. We produce the labels to your artwork. If the range includes a bamboo blend, our guide on bamboo labelling sets out what the fibre has to be called in the US, Canada, the EU and the UK.',
      },
      MATCH_FAQ,
      MOQ_FAQ,
      SAMPLE_FAQ,
    ],
    relatedMarket: { href: '/custom', label: 'Custom & Private Label' },
  },

  'solutions/bulk-hotel-towels': {
    section: 'solutions',
    eyebrow: 'Bulk Orders',
    seoTitle: 'Bulk Hotel Towels Wholesale: GSM, Packing & Custom Orders',
    seoDescription:
      'Bulk hotel towels by the container load — GSM, packing and customisation explained, sample-first ordering, FOB shipping from our partner mill in Solapur.',
    heading: 'Bulk hotel towels, ordered right the first time.',
    lead: 'A container-load order behaves differently to a trial order — the sizing, packing and sampling sequence all change once quantity is real. Here is what to lock down before you place one, and how the process runs at our partner mill in Solapur.',
    intro: [
      "Buying towels by the container load is a different exercise to buying a case for a trial. Carton weight and packing efficiency start to matter — how many pieces fold into a standard carton, how that carton stacks in a container, and whether the size and fold you've specified actually uses the space efficiently or leaves a container part-empty on a fixed freight cost. None of this shows up on a small sample order, which is exactly why it's worth raising before the bulk order, not after the container is already booked.",
      'The sequence that protects a bulk order is the same one regardless of quantity, just with more at stake if a step is skipped: a physical sample approved first, colour fixed by lab dip before the bulk dyeing run, then production against the approved reference, followed by in-line quality checks before packing rather than only at the end. Skipping the lab-dip step on a large order is the single most common way a buyer ends up with a container of towels that technically match the sample but visibly do not sit right next to it.',
      'Customisation scales into bulk orders the same way it does into smaller ones — woven labels, hang tags, branded packaging and carton marking are all built into the production run rather than added afterward, which is both cheaper and more consistent than a separate branding pass on finished stock. Buyers building a private label range at bulk volume should also see our dedicated private-label page, which covers what can and cannot be customised in more depth.',
      'GSM matters more on a bulk order than on a trial, because it changes three costs at once. Most full-service hotels specify 500–600 GSM; 300–400 GSM dries faster and is cheaper to launder; 600–900 GSM is the luxury and spa end. A heavier towel also takes more space per piece, and for towels a container fills by volume long before it reaches its weight limit, so a 600 GSM range fits fewer pieces into the same container than a 400 GSM range of the same size. The GSM decision therefore moves the freight cost per piece as well as the laundry bill.',
    ],
    buyers: [
      'Hotel groups and procurement teams placing container-load orders',
      'Distributors and wholesalers restocking multiple properties',
      'Hospitality group purchasing organisations (GPOs)',
      'Contract linen suppliers sourcing for several client hotels at once',
    ],
    faqs: [
      {
        q: 'How is a bulk order packed for shipping?',
        a: "Towels are folded and cartoned to make efficient use of container space — carton size and fold are agreed as part of the specification, not decided after production, since changing them late affects how many cartons fit per container and therefore the freight cost per piece.",
      },
      {
        q: 'How long does a bulk order take from sample approval to shipment?',
        a: 'It depends on the quantity, the specification and current production scheduling, so we confirm a realistic timeline once we know the product and the volume — tell us both and we will give you a real date, not a general estimate.',
      },
      {
        q: 'Can a bulk order still be customised, or only standard stock?',
        a: 'Customisation is built into the production run itself — GSM, size, colour, border, woven labels and packaging are all specified upfront for the full order, the same way they would be for a smaller batch.',
      },
      {
        q: 'How many towels fit in a container?',
        a: 'It depends on the towel and the packing, so we confirm it against your specification rather than quote a general figure. A 20ft container holds roughly 33 cubic metres inside, a 40ft roughly 67 and a 40ft high-cube roughly 76. Towels fill a container by volume, so carton size, fold and compression and the GSM decide the count. Our free container calculator shows how those figures change what a container holds.',
      },
      {
        q: 'What GSM is usual for bulk hotel towels?',
        a: '500–600 GSM for most full-service hotels, 300–400 GSM where laundry turnaround is tight, and 600–900 GSM for luxury and spa properties. The number that goes on your specification is confirmed against an approved sample, together with the yarn and construction.',
      },
      MOQ_FAQ,
      MATCH_FAQ,
      SAMPLE_FAQ,
    ],
    relatedMarket: { href: '/custom', label: 'Custom & Private Label' },
  },

  'solutions/hotel-towels-supplier-what-to-check': {
    section: 'solutions',
    eyebrow: 'Buyer Checklist',
    seoTitle: 'Hotel Towels Supplier for Bulk Orders: What Buyers Should Check',
    seoDescription:
      'What to verify before committing to a hotel towels supplier — sampling process, certification proof and mill transparency.',
    heading: 'Choosing a hotel towels supplier: what to check before you commit.',
    lead: "Most hotel towel disappointments trace back to a question that was never asked before the first order, not a defect in the product itself. This is the checklist worth running through with any supplier — including us — before committing to a bulk order.",
    intro: [
      "A hotel towel supplier's website almost always looks credible. Product photos, certification logos, a professional tone — none of that tells you whether the person you're emailing actually controls production or is relaying your questions to someone else three steps removed. The questions below are the ones that surface that difference quickly, and they apply whether you're evaluating us or anyone else.",
      "Ask which mill actually produces the order, by name, and whether you can request a sample directly tied to that mill's current production rather than a stock reference sample that may be years old. A supplier who answers this specifically and quickly is usually working close to the factory floor; one who deflects to \"our manufacturing partners\" without naming one is often further from production than their marketing suggests.",
      "Ask how colour is approved before bulk dyeing runs, not after. Lab-dip approval — a small dyed swatch signed off before the full batch is dyed — is standard practice among suppliers who actually manage their own quality process. Its absence is one of the more reliable predictors of a reorder that doesn't quite match the first shipment.",
    ],
    buyers: [
      'First-time importers evaluating suppliers before an initial order',
      'Procurement teams running a formal supplier qualification process',
      'Buyers who have been burned by a mismatch between sample and bulk before',
      'Hotel groups switching suppliers and wanting to avoid repeating a past mistake',
    ],
    faqs: [
      {
        q: 'How do I know if a supplier actually owns or controls the factory?',
        a: "Ask them to name the mill directly and describe their relationship to it plainly — a direct manufacturing partner will answer this without hesitation. Kiran Global Exports works with manufacturing partners in India, principally V P Mundada in Solapur, and quotes and ships directly from that relationship rather than through an intermediary trading company.",
      },
      {
        q: 'What certifications should I actually ask to see, not just read about?',
        a: 'Ask for the current certificate, not a logo on a webpage — OEKO-TEX Standard 100 for the finished product is the baseline most hospitality buyers check first, alongside ISO 9001 for quality management and BSCI or an equivalent for social compliance. A supplier should be able to produce these on request without delay.',
      },
      {
        q: 'What is a reasonable sampling process before a bulk order?',
        a: 'A physical sample developed to your specification, approved by you before production starts, with colour fixed by lab dip ahead of the bulk dyeing run. If a supplier proposes skipping straight to bulk production to save time on a first order, treat that as a cost saving that usually gets paid back with interest on the reorder.',
      },
      {
        q: 'What is a warning sign in early conversations with a supplier?',
        a: "Vagueness on the things that should have a direct answer — which mill, what the sampling sequence looks like, which certifications are current — is a more useful signal than price. A supplier confident in their own process answers these directly; one relaying between you and someone else tends to answer around them.",
      },
      MOQ_FAQ,
      SAMPLE_FAQ,
    ],
  },

  'solutions/hotel-pool-towels': {
    section: 'solutions',
    eyebrow: 'Pool & Resort',
    seoTitle: 'Hotel Pool Towels Wholesale: Striped Resort Towels',
    seoDescription:
      'Wholesale hotel and resort pool towels from India — striped cotton terry that hides chlorine and sun wear, custom colours and woven branding, sample-first.',
    heading: 'Hotel pool towels: built for chlorine, sun and daily turnover.',
    lead: "A pool towel fails differently to every other towel in a hotel — usually by looking worn out long before it actually is. That gap between how it looks and how it performs is mostly a colour decision, not a fabric one, and it's the first thing worth getting right.",
    intro: [
      "Solid white is the default most first-time buyers reach for, and it's usually the wrong one for a pool programme specifically. Chlorine bleaches unevenly rather than all at once, so a white pool towel develops patchy, faded areas that read as dirty well before the fabric has actually worn out. Sunscreen and tanning oil leave marks that don't fully launder out of white cotton either. Striped and patterned colourways hide all three problems, which is why almost every established resort pool programme has moved away from solid white — the ones still using it are usually the newest programmes, not the most experienced ones.",
      'Cotton terry remains the right base fabric for the absorbency guests expect straight out of a pool, at a weight chosen for reasonable dry time rather than maximum plushness — pool towel turnover is higher than an in-room programme, since a towel is typically used once per lounger session rather than reused across a stay, which puts more pressure on laundry throughput than a standard guest-room order does. Sizing also differs from a bath towel: a pool towel is used lying on a lounger as much as for drying, so buyers tend to specify larger than an equivalent bath towel while keeping the weight moderate.',
      "Branding — resort logos, property names — needs to survive the same sun and chlorine exposure the towel does. Woven labels and jacquard borders hold up best in this specific environment; heat-transfer branding is usually the first element to crack or fade poolside, faster than it would on an indoor towel that never sees direct sun.",
    ],
    buyers: [
      'Resorts and hotels with pool or beach-club facilities',
      'Property groups replacing a pool towel programme that faded or bleached faster than expected',
      'Leisure and wellness operators buying pool towels alongside spa or gym linen',
      'Distributors supplying pool towel programmes to multiple resort clients',
    ],
    faqs: [
      {
        q: 'Why do most resort pool towels use stripes instead of solid white?',
        a: "Chlorine, sunscreen and sun exposure all show up faster and more visibly on solid white than on a striped or patterned colourway. The fabric underneath often still has plenty of service life left when a white towel starts looking tired — the colour choice, not the cotton, is usually what's actually failing.",
      },
      {
        q: 'Should a pool towel be the same weight as a bath towel?',
        a: "Not necessarily. Pool towels are laundered more often — typically once per lounger session — so a moderate weight that dries faster between uses often works better than a heavier bath-towel-grade fabric, even though pool towels are usually sized larger than an equivalent bath towel.",
      },
      {
        q: 'What branding method holds up best on a poolside towel?',
        a: 'Woven labels and jacquard borders survive sun and chlorine exposure better than heat-transfer branding, which tends to crack or fade first in a poolside environment specifically.',
      },
      {
        q: 'Can pool towels be supplied alongside a bath towel programme from the same order?',
        a: 'Yes — pool and beach towels can be produced to match a property’s existing bath towel programme in border, branding and quality standard, or specified separately if the pool programme needs a different colourway.',
      },
      {
        q: 'What size should a hotel pool towel be?',
        a: 'Larger than the bath towel in the room, because a pool towel is also laid over a sun lounger. The size is set to your brief and confirmed on quotation: measure the loungers you have, and state the finished size with a tolerance, since cotton terry shrinks slightly in its first washes.',
      },
      {
        q: 'Are the stripes woven or printed?',
        a: 'Ask this of any supplier, because it decides how the stripes age. A stripe woven from dyed yarn goes through the whole towel and cannot wash or peel off; a printed stripe sits on the surface. We confirm how your colourway will be made on the quotation and on the sample, before bulk.',
      },
      {
        q: 'What should we send for a pool towel quotation?',
        a: 'The colourway (a photo of a towel you like, or Pantone references for each stripe), the finished size, any logo and where it goes, quantity per colourway, how the towels should be packed, and the destination port. If the pool towels must match an existing bath towel programme, send one of those towels too.',
      },
      MOQ_FAQ,
      SAMPLE_FAQ,
    ],
    relatedMarket: { href: '/custom', label: 'Custom & Private Label' },
  },

  // The only page about the Cotonex line rather than the towel mill, so it
  // replaces the shared towel CAPABILITIES/PRODUCT_RANGE/meta with its own:
  // rendering "Towels are made at V P Mundada" under a GOTS heading would
  // be exactly the towel/organic blur this page exists to rule out.
  'solutions/organic-cotton-linen-manufacturer': {
    section: 'solutions',
    eyebrow: 'Organic Linen',
    seoTitle: 'Organic Cotton Linen Manufacturer, GOTS Certified',
    seoDescription:
      'GOTS Version 7.0 certified organic cotton linen from India — bed, table and home linen made by our partner Cotonex in Karur, certified by Bureau Veritas.',
    heading: 'Organic cotton linen, GOTS certified.',
    lead: 'Bed, table and home linen in 100% organic cotton, made by our partner Cotonex in Karur, Tamil Nadu, and certified to GOTS Version 7.0 by Bureau Veritas — a separate line from our towel range, with its own mill and its own certificate.',
    meta: [
      { label: 'GOTS Version 7.0' },
      { label: '100% Organic Cotton' },
      { label: 'Sample First' },
    ],
    intro: [
      '"Organic" is one of the most loosely used words in textile sourcing, and GOTS exists because of that. A GOTS-certified product is tracked from certified organic fibre through spinning, weaving, dyeing and finishing, with restricted chemical inputs at each stage and an independent auditor checking the chain — which is why a serious compliance team asks for the certificate itself, not a line on a website. Our organic linen is made by Cotonex in Karur, Tamil Nadu, certified to GOTS Version 7.0 by Bureau Veritas under licence GOTS-BVIN0317. The licence number is published here so it can be checked independently before you ask us anything.',
      'It is worth being exact about what that certificate covers. Cotonex\'s GOTS scope is home textiles, carried and worn accessories, outdoor and dyed fabrics — for our buyers, that means bed linen, table and dining linen, cushions, blankets and quilts, kitchen textiles and bags. It does not cover our towels. Towels are woven at a different mill, V P Mundada in Solapur, under OEKO-TEX, ISO, GRS and BSCI certification, and we do not describe them as organic. A buyer who needs both can source them through one enquiry, but they are quoted as two products with two sets of documentation, because that is what they are.',
      'Ordering follows the same sequence as everything else we supply: a specification agreed first, then a physical sample approved by you before bulk production starts. What can differ is timing. Certified organic fibre runs on its own supply calendar, so depending on the season and the quantity an organic order can take longer than a conventional one of the same size — we confirm a real timeline at quotation rather than assume it matches the towel line.',
    ],
    buyers: [
      'Retailers and brands building a certified organic home range',
      'Importers whose compliance team needs a GOTS certificate, not a claim',
      'Hotels and spas specifying organic bed or table linen',
      'Towel buyers adding organic linen through the same export team',
    ],
    capabilities: [
      {
        title: 'A named, certified partner',
        body: 'Organic linen is made by Cotonex in Karur, Tamil Nadu — named here, with its address on our About page, rather than hidden behind "our manufacturing partners".',
      },
      {
        title: 'A certificate you can check',
        body: 'GOTS Version 7.0, certified by Bureau Veritas under licence GOTS-BVIN0317. The licence number is public so your compliance team can verify it independently.',
      },
      {
        title: 'Scope stated, not stretched',
        body: 'The certificate covers home textiles, carried and worn accessories, outdoor and dyed fabrics. We quote organic only on products inside that scope — never on our towels, which are certified separately.',
      },
      {
        title: 'Sample before bulk',
        body: 'A physical sample is developed to your specification and approved by you before bulk production, exactly as on every other order we supply.',
      },
      {
        title: 'Towels and linen, one enquiry',
        body: 'Buyers sourcing towels from our Solapur mill can add organic linen through the same export team, quoted and documented as the separate product it is.',
      },
    ],
    rangeTitle: 'What the certified range covers.',
    range: [
      'Bed linen',
      'Table & dining linen',
      'Cushions & pillows',
      'Blankets & quilts',
      'Kitchen linen',
      'Aprons & gloves',
      'Woven fabrics',
      'Bags & totes',
    ],
    faqs: [
      {
        q: 'Who actually makes the organic linen?',
        a: 'Our partner Cotonex, in Karur, Tamil Nadu. Cotonex holds the GOTS Version 7.0 certificate (licence GOTS-BVIN0317, issued by Bureau Veritas); Kiran Global Exports works in partnership with them to quote, develop and supply the line to international buyers.',
      },
      {
        q: 'Are your towels organic or GOTS certified?',
        a: 'No. Our towels are made at a different mill, V P Mundada in Solapur, certified to OEKO-TEX STANDARD 100, MADE IN GREEN and STeP, ISO 9001:2015, GRS and amfori BSCI — not GOTS. If an organic-cotton towel is a requirement, that is currently outside our range, and we would rather say so than let the two certifications blur together.',
      },
      {
        q: 'Which products does the GOTS certificate cover?',
        a: 'Cotonex\'s certified scope is home textiles, carried accessories, worn accessories, outdoor and dyed fabrics. In practice that means bed linen, table and dining linen, cushions and pillows, blankets and quilts, kitchen textiles and bags. Tell us the product and we will confirm it sits inside the certified scope before quoting.',
      },
      {
        q: 'What documentation comes with an organic order?',
        a: 'Ask for what your compliance team needs — usually the GOTS scope certificate and a transaction certificate for the specific shipment. We confirm exactly what accompanies your order at quotation stage, so the paperwork is agreed before production rather than chased afterwards.',
      },
      {
        q: 'Does organic linen take longer than a conventional order?',
        a: 'It can. Certified organic fibre has its own supply calendar, and depending on the season and quantity that may lengthen the lead time. Tell us the product and volume and we will give you a realistic date rather than a general estimate.',
      },
      {
        q: 'Can organic linen ship with a towel order?',
        a: 'Yes — it can ship alongside a towel order or on its own. It is quoted and documented separately, since it comes from a different mill under a different certificate.',
      },
      {
        q: 'What is the minimum order quantity?',
        a: 'It depends on the product and the level of customisation. Tell us what you need and the destination, and our export team will confirm the figure for that specification.',
      },
      SAMPLE_FAQ,
    ],
    relatedMarket: { href: '/linen', label: 'Browse our linen collection' },
  },

  'solutions/zero-twist-towel-manufacturer': {
    section: 'solutions',
    eyebrow: 'Zero Twist',
    seoTitle: 'Zero Twist Towel Manufacturer in India',
    seoDescription:
      'Zero twist cotton towels for premium retail, spas and boutique hotels — a softer, faster-absorbing pile on a ring spun ground, made at our Solapur mill.',
    heading: 'Zero twist towel manufacturer.',
    lead: 'Zero twist cotton pile on a ring spun ground — noticeably softer and faster-absorbing than conventionally spun terry of the same weight, made to your specification at our partner mill in Solapur for premium retail, spa and boutique hospitality buyers.',
    meta: [
      { label: 'Mill Direct, FOB' },
      { label: 'Zero Twist Pile' },
      { label: 'Sample First' },
    ],
    intro: [
      'In zero twist yarn the cotton fibres are held together without the usual spinning twist, so more of the fibre surface meets the skin. The difference is felt immediately: the towel is softer in the hand than a conventionally spun towel of the same weight, it absorbs faster, and it dries quicker because the pile holds less water in the yarn core. Ours is built with a zero twist pile on a ring spun ground — the ground gives the towel its structure, and the pile is where the softness comes from.',
      'It is not the right towel for every programme, and it is worth saying so before anyone quotes. Untwisted pile is softer precisely because it is less tightly bound, which means it rewards gentler handling. For high-volume hotel laundry and industrial tunnel washing, ringspun terry is the better choice, and we will recommend it over zero twist for that use. Where zero twist earns its price is the first three seconds: premium retail, spas and wellness, boutique hotels and suites, gifting, and private-label ranges judged on hand-feel.',
      'Everything else is built to your brief at our manufacturing partner V P Mundada in Solapur, weaving since 1972: weight and size, piece-dyed colour with Pantone matching, woven or satin labels, heat transfer or embroidery, and packing from bulk cartons to individual polybags, belly bands or gift boxes. A physical sample is approved before bulk on every order.',
    ],
    buyers: [
      'Premium retail and e-commerce towel brands',
      'Spa and wellness operators',
      'Boutique hotels and suite programmes',
      'Private-label and gifting programmes',
    ],
    faqs: [
      {
        q: 'What is the difference between zero twist and ringspun towels?',
        a: 'Ringspun yarn is combed and twisted tightly before weaving, which helps the pile survive repeated washing. Zero twist pile skips that twist, so it is softer and absorbs faster at the same weight — but it is less tightly bound, and it rewards gentler handling.',
      },
      {
        q: 'Are zero twist towels suitable for hotel laundry?',
        a: 'For suites, spas and boutique properties with careful laundering, yes. For high-volume commercial laundry and tunnel washing, we recommend ringspun terry instead — it is built for wash count, and we would rather say so than sell the wrong towel.',
      },
      {
        q: 'Can zero twist towels be dyed to our colour?',
        a: 'Yes — they are piece dyed, with Pantone matching available. Colour is approved by lab dip before bulk dyeing, so a reorder matches the first shipment.',
      },
      {
        q: 'What branding and packaging options are available?',
        a: 'Woven or satin labels, heat transfer or embroidery for branding; bulk carton, individual polybag, belly band or gift box for packing. Tell us how the towel will be sold and we will propose the finish.',
      },
      MOQ_FAQ,
      MATCH_FAQ,
      SAMPLE_FAQ,
    ],
    relatedMarket: { href: '/towels/zero-twist', label: 'See our zero twist towels' },
  },

  'solutions/bathrobe-manufacturer': {
    section: 'solutions',
    eyebrow: 'Bathrobes',
    seoTitle: 'Cotton Bathrobe Manufacturer in India for Hotels & Spas',
    seoDescription:
      'Cotton bathrobe manufacturer in India for hotels, spas and retail — shawl or kimono collar, terry or waffle, custom sizing and embroidery, made in Solapur.',
    heading: 'Cotton bathrobe manufacturer.',
    lead: 'Terry and waffle cotton bathrobes for hotels, spas and retail brands — collar, construction, sizing and embroidery built to your brief at our partner mill in Solapur, and approved as a physical sample before bulk.',
    meta: [
      { label: 'Mill Direct, FOB' },
      { label: '100% Cotton' },
      { label: 'Sample First' },
    ],
    intro: [
      'Two decisions shape a bathrobe order more than anything else, and both are worth settling before price: collar style and base construction. A shawl collar sits flatter and reads as classic hotel; a kimono collar is lower-cost to produce and has become the standard for boutique and spa-positioned properties. The collar is also the part a guest notices first, so it is a positioning decision as much as a cost one.',
      'Construction decides how the robe actually performs. Terry gives more absorbency and more weight — the right choice for a genuine post-bath robe in a guest room. Waffle is lighter, dries faster and packs smaller, which is why spa and wellness programmes usually choose it: a robe worn between treatments and laundered constantly benefits more from dry time than from bulk. We walk through both trade-offs against your guest profile before you commit to a specification.',
      'Sizes run S to XL as standard with custom sizing available, in white, ivory or a custom colourway, finished with your embroidery and packaging. Bathrobes are produced at our manufacturing partner V P Mundada in Solapur alongside the towel range, so a property can specify robes, bath towels, hand towels and bath mats as one matched programme rather than sourcing robes separately.',
    ],
    buyers: [
      'Hotels and resorts supplying in-room robes',
      'Spa, wellness and gym operators',
      'Retail and e-commerce home brands',
      'Hospitality distributors supplying several properties',
    ],
    faqs: [
      {
        q: 'Should we choose a shawl collar or a kimono collar?',
        a: 'A shawl collar sits flatter and reads more classic-hotel; a kimono collar costs less to produce and is now the standard for boutique and spa properties. Tell us how the robe is positioned and we will recommend one.',
      },
      {
        q: 'Terry or waffle — which is better for a bathrobe?',
        a: 'Terry for absorbency and weight, as a genuine post-bath robe. Waffle for lighter weight, faster drying and smaller packing, which suits spas and wellness programmes with constant turnover.',
      },
      {
        q: 'What sizes and colours are available?',
        a: 'S to XL as standard, with custom sizing available, in white, ivory or a custom colourway on request.',
      },
      {
        q: 'Can bathrobes match our towel programme?',
        a: 'Yes — robes are made at the same mill as our towels, so collar, colour and embroidery can be specified alongside bath towels, hand towels and bath mats as one matched order.',
      },
      {
        q: 'What weight should a hotel bathrobe be?',
        a: 'First ask whether a quote means fabric GSM or the weight of the finished robe: GSM says nothing about how much fabric the pattern uses. As a common industry range, waffle robes are often specified at around 200 to 300 GSM and terry robes at around 350 to 500 GSM. Heavier feels generous on the hook but costs more per piece, per wash and per shipment, and may suit a warm climate less. We confirm the weight of your robe on quotation, against your brief.',
      },
      {
        q: 'One size or a size range for hotel rooms?',
        a: 'One generous size is the usual choice for in-room robes: it is the simplest for housekeeping and stock, but check it on a tall guest as well as an average one. A size range fits better and suits spas, retail and gift shops, though every size is another stock line to launder and reorder. Either way, state the finished measurements you expect, not only a size letter, because size letters differ between factories and countries.',
      },
      {
        q: 'Will a cotton bathrobe shrink in the laundry?',
        a: 'Cotton shrinks in its first washes, and commercial laundries wash hot. Give the finished measurements you need (length from shoulder to hem, chest width and sleeve length) with a tolerance, ask whether the measurements quoted are before or after washing, and wash the pre-shipment sample the way your laundry will before you approve it.',
      },
      {
        q: 'What should we send for a bathrobe quotation?',
        a: 'Where the robe is used (in-room, spa, pool or retail), the collar and fabric, the target weight and whether that is fabric GSM or robe weight, sizes with finished measurements, colour, the logo file with its size and position, how you want it packed, quantities per size and the destination port. Our guide to choosing hotel bathrobes walks through each decision.',
      },
      MOQ_FAQ,
      SAMPLE_FAQ,
    ],
    relatedMarket: { href: '/towels/bathrobe-spa', label: 'See our bathrobes & spa range' },
  },

  'solutions/kitchen-towel-manufacturer': {
    section: 'solutions',
    eyebrow: 'Kitchen Towels',
    seoTitle: 'Kitchen Towel Manufacturer in India: Terry & Waffle',
    seoDescription:
      'Cotton kitchen towels from India for importers, retail brands and food service — terry or waffle weave, custom colours, labels and packaging, sample-first.',
    heading: 'Kitchen towel manufacturer in India.',
    lead: 'Cotton kitchen towels in terry and waffle weave for importers, retail home brands and food-service suppliers — construction, colour, labels and packaging built to your brief at our partner mill in Solapur, and approved as a physical sample before bulk.',
    meta: [
      { label: 'Mill Direct, FOB' },
      { label: '100% Cotton' },
      { label: 'Sample First' },
    ],
    intro: [
      'A kitchen towel does one of two jobs, and the specification follows from which. Back-of-house, it dries dishes, handles hot cookware and meets grease every day, so it needs a heavier construction and a reinforced hem that survive daily commercial-kitchen washing. Front-of-house, it is a hand napkin used at the table, where a soft hand-feel and presentation matter as much as absorbency. We make both, so a restaurant group or a retail range can order them as one programme and keep the two visually consistent.',
      'Construction is the second decision. Waffle weave dries faster between uses, which is why busy commercial kitchens choose it; terry holds more water, which suits heavy spills and home use. Tell us how the towel will be used and washed and we will recommend one, or quote both side by side so you can compare them on a sample.',
      'The word itself changes by market. In the United States buyers usually say dish towel or kitchen towel; in the United Kingdom and Australia the usual word is tea towel, which there often means a flat-woven cloth for drying glassware. Our kitchen towels are terry and waffle constructions. If your range needs a flat weave, say so in the enquiry and we will confirm what can be made before we quote, rather than send a terry towel under another name.',
    ],
    buyers: [
      'Importers and distributors of kitchen textiles',
      'Retail and e-commerce home brands building kitchen ranges',
      'Restaurant, hotel and catering suppliers',
      'Private-label brands that need their own labels and packaging',
    ],
    faqs: [
      {
        q: 'Terry or waffle: which is better for a kitchen towel?',
        a: 'Waffle if fast turnaround between uses matters, as in a busy commercial kitchen: it dries faster. Terry if raw absorbency for heavy spills is the priority. Both are made in 100% cotton with a reinforced hem for daily washing.',
      },
      {
        q: 'Do you make tea towels?',
        a: 'Our kitchen towels are terry and waffle weave, which many buyers use as tea towels. In the UK a tea towel often means a flat-woven cloth instead; if that is what your range needs, tell us and we will confirm whether it can be made before quoting.',
      },
      {
        q: 'What colours and finishes are available?',
        a: 'White and ivory as standard, and a full colour range on request, with the shade approved by lab dip before bulk dyeing. Weave, colour, labels and packaging can all be set to your brief.',
      },
      {
        q: 'Can kitchen towels and napkins be ordered as one programme?',
        a: 'Yes. The back-of-house kitchen towel and the front-of-house kitchen napkin are made at the same mill, so both can be specified in one order with matching colours.',
      },
      {
        q: 'What should we send for a kitchen towel quotation?',
        a: 'Where the towel will be used, terry or waffle, the finished size, colours (a Pantone reference or a swatch), quantity per colour, how it should be packed (loose, in sets, banded or with retail labels) and the destination port.',
      },
      MOQ_FAQ,
      SAMPLE_FAQ,
    ],
    relatedMarket: { href: '/towels/kitchen', label: 'See our kitchen towel range' },
  },

  'solutions/bath-mat-manufacturer': {
    section: 'solutions',
    eyebrow: 'Bath Mats',
    seoTitle: 'Cotton Bath Mat Manufacturer in India for Hotels',
    seoDescription:
      'Tufted cotton bath mats from India for hotels, spas and home brands — non-slip backing, custom size and colour matched to your towels, sample-first.',
    heading: 'Cotton bath mat manufacturer in India.',
    lead: 'Tufted cotton bath mats with a non-slip backing for hotels, spas and retail home brands — size, colour, backing and packaging built to your brief at our partner mill in Solapur, and matched to the towels they will sit next to.',
    meta: [
      { label: 'Mill Direct, FOB' },
      { label: '100% Cotton Pile' },
      { label: 'Sample First' },
    ],
    intro: [
      'On a bath mat the cotton pile is rarely what fails first. The non-slip backing is: repeated commercial washing is harder on a rubber or latex backing than on the cotton face, and a backing that has started to crack or lose its grip is a problem a hotel notices immediately. So the specification worth settling first, for any hospitality order, is the backing type and how many wash cycles it is rated to survive, ahead of pile weight.',
      'The second is colour. A bath mat lies next to the bath towels, and a white that is a shade off reads as a mismatch in every bathroom. Our bath mats are developed alongside our bath towel ranges, so a property or a retail set can specify mats and towels as one programme with one colour standard, in white, ivory or a custom colourway.',
      'Bath mat means two different things in the trade. A tufted mat has a cotton pile on a backing and is what we make. A terry bath mat is a heavy towel-like mat without a backing, often used in hotels on top of a tiled floor. If you need the terry kind, say so in your enquiry and we will confirm the construction before quoting.',
    ],
    buyers: [
      'Hotels and resorts specifying bathroom sets',
      'Spa and wellness operators',
      'Retail and e-commerce home brands',
      'Importers and distributors of bathroom textiles',
    ],
    faqs: [
      {
        q: 'What fails first on a hotel bath mat?',
        a: 'Usually the non-slip backing, not the cotton pile. Commercial washing is harder on rubber or latex backings, so confirm the backing type and the number of wash cycles it is rated for before you compare prices.',
      },
      {
        q: 'Tufted or terry bath mat: what is the difference?',
        a: 'A tufted mat has a cotton pile on a non-slip backing, and is what we make. A terry bath mat is woven like a heavy towel and has no backing. Tell us which you need; for terry we confirm the construction before quoting.',
      },
      {
        q: 'Can the bath mats match our towels?',
        a: 'Yes. Mats are developed alongside our bath towel ranges, so colourways match order to order, and mats and towels can be specified together in one programme.',
      },
      {
        q: 'What sizes and colours are available?',
        a: 'Size is set to your brief and confirmed on quotation. Colours are white and ivory as standard, or a custom colourway on request, with private-label packaging available.',
      },
      {
        q: 'What should we tell you about our laundry?',
        a: 'The wash and dryer temperatures your laundry uses and how often a mat is changed. That decides which backing to choose, and it is the figure to check the backing against before bulk production.',
      },
      MOQ_FAQ,
      SAMPLE_FAQ,
    ],
    relatedMarket: { href: '/towels/bath-mats', label: 'See our bath mat range' },
  },

  'solutions/beach-towel-manufacturer': {
    section: 'solutions',
    eyebrow: 'Beach Towels',
    seoTitle: 'Beach Towel Manufacturer in India for Importers',
    seoDescription:
      'Cotton terry beach towels from India for retail brands, importers and promotional buyers — custom stripes, colours, size and branding, sample-first.',
    heading: 'Beach towel manufacturer in India.',
    lead: 'Cotton terry beach towels for retail brands, importers and promotional buyers — stripes, colourways, size and branding built to your brief at our partner mill in Solapur, and approved as a physical sample before bulk.',
    meta: [
      { label: 'Mill Direct, FOB' },
      { label: '100% Cotton Terry' },
      { label: 'Sample First' },
    ],
    intro: [
      'A beach towel bought for a shop shelf is a different product from a pool towel bought for a resort. The resort wants a towel that survives chlorine, sun and a laundry run after every lounger session, and our hotel pool towel page covers that. A retail or promotional buyer is selling a design: the stripes, the colours, the size it opens out to and how it is folded and labelled on the shelf. That is what this page is about.',
      'Design starts with the colourway. Stripes and solid colours are woven or dyed to your brief, and a pattern can be woven into the cloth itself as a jacquard, so it cannot crack, peel or wash out. Branding lasts longest when it is woven: a woven label or a jacquard border outlasts heat-transfer branding, which is usually the first thing to fade or crack in the sun. If your design needs a full-colour printed image, tell us, and we will confirm per design what can be made before we quote.',
      'Timing matters more than for any other towel, because beach towels sell in one season. Work back from the date the towels must be on the shelf: sample approval, production and the sea voyage all come before it, and we confirm the lead time on quotation. A buyer selling in the southern hemisphere, where summer runs from December to February, places the order while northern mills are busiest, so planning early pays twice.',
    ],
    buyers: [
      'Retail and e-commerce brands selling beach towels',
      'Importers and distributors supplying seasonal ranges',
      'Promotional and corporate gift buyers',
      'Private-label brands with their own designs',
    ],
    faqs: [
      {
        q: 'How is a retail beach towel different from a resort pool towel?',
        a: 'A resort pool towel is chosen to survive chlorine, sun and frequent laundering, usually in stripes that hide staining. A retail beach towel is chosen for its design, size and packaging. We make both in cotton terry; tell us which one you are buying.',
      },
      {
        q: 'Can you make custom stripes or a woven design?',
        a: 'Yes. Stripes, colourways, size and branding are made to your brief, and a pattern can be woven in as a jacquard rather than printed. Jacquard artwork has to be programmed into the loom, so it takes longer to sample than a stripe: allow for that in the season plan. Send artwork or a reference towel and we will develop a sample from it.',
      },
      {
        q: 'Which branding lasts longest on a beach towel?',
        a: 'Woven labels and jacquard borders. Heat-transfer branding is usually the first element to crack or fade in direct sun.',
      },
      {
        q: 'When should we order for the summer season?',
        a: 'Work back from the date the towels must reach your warehouse: allow for sample approval, production and sea freight, and add a margin. We confirm the lead time for your order on quotation, so ask for it before you fix the launch date.',
      },
      {
        q: 'What size should a beach towel be?',
        a: 'Beach towels are usually larger than bath towels, and the size is set to your brief and confirmed on quotation. State the finished size with a tolerance, because cotton terry shrinks slightly in its first washes.',
      },
      MOQ_FAQ,
      SAMPLE_FAQ,
    ],
    relatedMarket: { href: '/solutions/hotel-pool-towels', label: 'Buying for a resort? See hotel pool towels' },
  },

  'solutions/spa-towel-manufacturer': {
    section: 'solutions',
    eyebrow: 'Spa & Salon',
    seoTitle: 'Spa & Salon Towels Wholesale: Manufacturer in India',
    seoDescription:
      'Wholesale spa and salon towels from India — soft terry, waffle, hair-wrap towels, bath sheets, robes and terry gloves in one programme, sample-first.',
    heading: 'Spa and salon towels, wholesale from India.',
    lead: 'Towels for day spas, hotel spas, wellness centres and hair salons, made at our partner mill in Solapur — soft terry and waffle towels, hair-wrap towels, bath sheets, bathrobes and terry gloves that can be specified as one matching programme and approved as a physical sample before bulk.',
    meta: [
      { label: 'Mill Direct, FOB' },
      { label: '100% Cotton' },
      { label: 'Sample First' },
    ],
    intro: [
      'A spa towel is judged at close range. It is wrapped around bare skin straight out of a treatment, so softness and absorbency register in the first few seconds in a way that a hotel guest drying off after a shower rarely notices. That is why spas often choose a softer construction than a hotel would, such as zero-twist yarn or a waffle weave, and accept that it will not survive the very high wash counts of a full hotel laundry. Our zero-twist and waffle pages explain the trade-offs; the point here is to choose for the treatment room, not copy a hotel specification.',
      'A salon towel does a narrower job: it wraps wet hair and wipes product off a client’s shoulders, and the salon goes through dozens in a shift. Our hair spa towel is cut and finished for turban-style wrapping, narrower and lighter than a bath towel, with a lower-pile terry that grips damp hair. Because salons use colour, bleach and other treatments, many choose a mid-tone over white so that staining shows less. If your treatments include bleach or strong chemicals, tell us, and colourfastness is checked on the sample before bulk.',
      'Most spas buy more than one item, and the order is easier to run as one programme: treatment and hand towels, an oversized bath sheet (ours is 60 × 120 cm at 400 GSM), hair-wrap towels, bathrobes, and terry gloves for exfoliation, which are usually added to a towel or robe order rather than bought on their own. Made together, they share one colour standard, one branding method and one packing plan, which matters when a guest sees several of them in the same room.',
    ],
    buyers: [
      'Day spas, hotel spas and wellness centres',
      'Hair and beauty salons',
      'Distributors supplying spa and salon linen',
      'Spa and amenity brands building retail sets',
    ],
    faqs: [
      {
        q: 'What is the best towel construction for a spa?',
        a: 'It depends on what the guest should feel and how often the towel is washed. Zero-twist feels plushest but its pile wears faster under very frequent laundering; waffle dries fast and packs flat; ringspun terry is the most durable. Tell us the treatments and the laundry routine and we will propose one, with a sample to compare.',
      },
      {
        q: 'Do you make hair towels for salons?',
        a: 'Yes. Our hair spa towel is cut and finished for turban-style wrapping: narrower and lighter than a bath towel, with a lower-pile terry and a reinforced hem. It comes in white, sage or a custom colourway, with embroidered branding on request.',
      },
      {
        q: 'Are the towels bleach-proof?',
        a: 'We do not make a general bleach-proof claim. Tell us which chemicals your salon or spa uses and how the towels are washed; colour and shade are then checked on the sample before bulk, so you see how the towel behaves before you order.',
      },
      {
        q: 'Can towels, robes and gloves be ordered as one spa programme?',
        a: 'Yes. Spa towels, bath sheets, hair towels, bathrobes and terry gloves can be specified together with one colour standard and one branding method. Gloves are usually added to a towel or robe order, which also helps meet the minimum quantity.',
      },
      {
        q: 'What should we send for a spa or salon towel quotation?',
        a: 'Each item you need with its size, the feel you want (plush, light, quick-drying), colours, any logo and where it goes, quantity per item and colour, how the towels are laundered, and the destination port.',
      },
      MOQ_FAQ,
      SAMPLE_FAQ,
    ],
    relatedMarket: { href: '/towels/bathrobe-spa', label: 'See our bathrobe and spa range' },
  },

  'solutions/waffle-towel-manufacturer': {
    section: 'solutions',
    eyebrow: 'Waffle Towels',
    seoTitle: 'Waffle Towel Manufacturer in India: Wholesale & Custom',
    seoDescription:
      'Cotton waffle weave towels from India for spas, retail brands and kitchens — fast-drying, flat-packing, custom size, colour and branding, sample-first.',
    heading: 'Waffle towel manufacturer in India.',
    lead: 'Cotton waffle weave towels for spas, wellness and retail home brands, and waffle kitchen towels for food service — size, colour, branding and packaging built to your brief at our partner mill in Solapur, and approved as a physical sample before bulk.',
    meta: [
      { label: 'Mill Direct, FOB' },
      { label: '100% Cotton' },
      { label: 'Sample First' },
    ],
    intro: [
      'The honeycomb grid of a waffle weave is not just a texture. It exposes more of the fabric to the air than a flat weave or a terry loop pile does, which is why a waffle towel dries faster on the line and folds flatter in a spa cabinet, a gym bag or a retail box. What it gives up is absorbency per square centimetre, because there is less pile to hold water. So waffle is the right towel where dry time and pack size matter more than maximum absorbency, and the wrong one for a heavy-use hotel bath programme, where terry is still the better choice.',
      'There are two waffle constructions to choose between. A full waffle weave is light and flat on both sides. A one-side waffle terry has a waffle face and a terry back, which keeps some of the absorbency of terry while still drying faster. Tell us how the towel will be used and we will recommend one, or quote both so you can compare them on a sample.',
      'The same weave is used in kitchens, where a waffle towel turns around faster between uses than terry, so a busy commercial kitchen often prefers it. Our kitchen towel page covers that range. For spa and retail ranges, waffle towels can be made in white, ivory or a custom colourway, with labels and packaging to your brief.',
    ],
    buyers: [
      'Spa and wellness operators',
      'Retail and e-commerce home brands',
      'Restaurant and food-service suppliers (waffle kitchen towels)',
      'Importers and distributors of cotton towels',
    ],
    faqs: [
      {
        q: 'Are waffle towels better than terry towels?',
        a: 'Not better, different. Waffle dries faster and packs flatter; terry holds more water. Choose waffle where quick drying and pack size matter, such as spas, travel and kitchen use, and terry for heavy-use hotel bathrooms.',
      },
      {
        q: 'What is a one-side waffle terry towel?',
        a: 'A towel with a waffle face on one side and terry on the other. It keeps more absorbency than a full waffle weave while still drying faster than a full terry towel.',
      },
      {
        q: 'Do you make waffle kitchen towels and tea towels?',
        a: 'Yes, our kitchen towel range includes waffle weave, which dries faster between uses in a busy kitchen. See the kitchen towel page for that range.',
      },
      {
        q: 'What colours and branding are available?',
        a: 'White and ivory as standard, or a custom colourway on request, with the shade approved before bulk dyeing. Size, colour, branding and packaging are set to your brief.',
      },
      {
        q: 'What should we send for a waffle towel quotation?',
        a: 'Full waffle or one-side waffle terry, the finished size, colours, any logo or label, quantity per size and colour, how the towels should be packed, and the destination port.',
      },
      MOQ_FAQ,
      SAMPLE_FAQ,
    ],
    relatedMarket: { href: '/towels/waffle', label: 'See our waffle towel range' },
  },

  'solutions/custom-logo-towels': {
    section: 'solutions',
    eyebrow: 'Logo Towels',
    seoTitle: 'Custom Logo Towels in Bulk: Woven, Embroidered, Jacquard',
    seoDescription:
      'Custom logo towels in bulk from India for hotels, clubs, gyms and corporate buyers — woven label, embroidery, jacquard or heat transfer, sample-first.',
    heading: 'Custom logo towels in bulk.',
    lead: 'Cotton towels carrying your logo for hotels, resorts, clubs, gyms and corporate buyers — the branding method, towel, colour and packing chosen to your brief at our partner mill in Solapur, and approved as a physical sample before bulk.',
    meta: [
      { label: 'Mill Direct, FOB' },
      { label: '100% Cotton Terry' },
      { label: 'Sample First' },
    ],
    intro: [
      'There are four ways to put a logo on a towel, and they are not interchangeable. A woven label is made on a separate small loom and sewn on: it is the most durable and the most expensive to set up. Embroidery sits in the middle on both cost and durability, and can pucker the terry pile slightly around a dense design. A jacquard logo is woven into the towel itself, so it cannot crack, peel or fade, but the artwork has to be programmed into the loom and takes longer to sample. Heat transfer is the cheapest and fastest to sample, and the first to show wear after repeated commercial washing.',
      'The right method follows from how the towel will be used. A hotel or club towel that goes through a commercial laundry hundreds of times needs a woven or jacquard logo; a pool or beach towel in the sun also does better with woven branding. A promotional or event towel used a handful of times can carry a printed or heat-transfer logo. We tell you which fits your quantity and budget rather than defaulting to whichever is easiest to produce.',
      'If you are building your own retail brand, with labels, swing tags and retail packaging, our private label page covers that. This page is for buyers who need a logo on a towel they will use or give away: hotels, resorts, spas, golf and sports clubs, gyms, and corporate gift buyers.',
    ],
    buyers: [
      'Hotels, resorts and spas',
      'Golf, sports and leisure clubs and gyms',
      'Corporate gift and promotional buyers',
      'Distributors supplying branded towel programmes',
    ],
    faqs: [
      {
        q: 'Which logo method lasts longest on a towel?',
        a: 'A jacquard logo woven into the towel, or a woven label, lasts longest through commercial washing. Embroidery is in the middle. Heat transfer wears first.',
      },
      {
        q: 'Embroidered or jacquard logo: which should we choose?',
        a: 'Embroidery suits smaller logos and shorter set-up, and can pucker the pile slightly around dense designs. Jacquard builds the logo into the weave, so it cannot crack or peel, but the artwork takes longer to sample because it is programmed into the loom.',
      },
      {
        q: 'Can you put our logo on pool, beach or gym towels?',
        a: 'Yes. Logos can go on bath, hand, pool and beach towels and other towels in our range. For pool and beach towels, woven labels and jacquard borders hold up best in sun and chlorine.',
      },
      {
        q: 'What artwork do you need?',
        a: 'Your logo as a vector file (AI, EPS, PDF or SVG), the colours as Pantone references, the logo size and where it goes on the towel. We confirm on the sample how the artwork will look in the chosen method.',
      },
      {
        q: 'What is the difference between logo towels and private label?',
        a: 'Logo towels carry your logo on a towel you will use or give away. Private label means producing a towel range under your own retail brand, with labels and packaging for sale; see our private label page for that.',
      },
      MOQ_FAQ,
      SAMPLE_FAQ,
    ],
    relatedMarket: { href: '/towels/logo-custom', label: 'See our custom logo towel range' },
  },

  'solutions/bath-towel-manufacturer': {
    section: 'solutions',
    eyebrow: 'Bath Towels',
    seoTitle: 'Bath Towel Manufacturer in India: Towels & Bath Sheets',
    seoDescription:
      'Cotton bath towels and bath sheets from India for hotels, retailers and importers — ringspun or zero-twist terry, custom size, GSM, colour, sample-first.',
    heading: 'Bath towel manufacturer in India.',
    lead: 'Cotton bath towels and bath sheets for hotels, retail brands and importers, woven at our partner mill V P Mundada in Solapur — construction, size, weight, colour and border built to your brief, and approved as a physical sample before bulk.',
    meta: [
      { label: 'Mill Direct, FOB' },
      { label: '100% Cotton Terry' },
      { label: 'Sample First' },
    ],
    intro: [
      'Most bath towel orders start with the yarn. Our standard bath towel is woven from ringspun cotton, combed and twisted tighter than carded cotton, which is what lets it go through hundreds of commercial wash cycles without the pile matting down. It is the workhorse of the range: not the softest towel we make, but the one that still looks and feels right after a year of hotel laundry. If softness on the first touch matters more than wash life, as in a retail or spa range, the zero-twist towel is softer, and our zero-twist page explains the trade-off.',
      'A bath sheet is not a scaled-up bath towel. Ours is 60 × 120 cm at 400 GSM, large enough to wrap a full adult torso, which a standard bath towel does not. 400 GSM keeps it substantial without making it slow to dry, which matters more at this size because a heavier sheet takes noticeably longer through a hotel dryer. Bath sheets are usually specified by five-star and boutique properties, where guests notice towel size as a sign of quality.',
      'Everything else is set to your brief: the finished size of each item, GSM, white, ivory or a custom colour, a dobby border, and how the towels are folded and packed. For a hotel, bath towels, bath sheets, hand towels, face towels and bath mats are usually ordered together so that they match in one bathroom; our hotel towel page covers that programme.',
    ],
    buyers: [
      'Hotels, resorts and hotel suppliers',
      'Retail and e-commerce home brands',
      'Importers and wholesalers of cotton towels',
      'Private-label brands with their own specification',
    ],
    faqs: [
      {
        q: 'What is the difference between a bath towel and a bath sheet?',
        a: 'Size, mainly. Our bath sheet is 60 × 120 cm at 400 GSM and wraps a full adult torso; a bath towel is smaller. Bath towel sizes are set to your brief and confirmed on quotation.',
      },
      {
        q: 'Ringspun or zero-twist: which bath towel should we choose?',
        a: 'Ringspun for durability through commercial laundering, which is why hotels choose it. Zero-twist for softness on the first touch, which suits retail and spa ranges; its pile wears faster under very frequent industrial washing.',
      },
      {
        q: 'What GSM should a bath towel be?',
        a: 'It depends on the market and how the towel is washed. Our bath sheet is 400 GSM; for bath towels the weight is set to your brief and confirmed on quotation. Our GSM guide explains how to choose.',
      },
      {
        q: 'Can bath towels be made in our colours?',
        a: 'Yes. White and ivory are standard, and custom colours are dyed to your reference after a lab dip is approved, so later orders match the first.',
      },
      {
        q: 'What should we send for a bath towel quotation?',
        a: 'Each item with its finished size, the GSM or feel you want, colours, border or logo, quantity per size and colour, how the towels are packed, and the destination port.',
      },
      MOQ_FAQ,
      SAMPLE_FAQ,
    ],
    relatedMarket: { href: '/towels/bath-towels', label: 'See our bath towel range' },
  },

  'solutions/hand-face-towels-wholesale': {
    section: 'solutions',
    eyebrow: 'Hand & Face Towels',
    seoTitle: 'Hand Towels & Face Towels Wholesale from India',
    seoDescription:
      'Wholesale cotton hand towels and face towels from India for hotels, gyms, salons and retailers — matched to your bath towels, custom size and colour.',
    heading: 'Hand towels and face towels, wholesale from India.',
    lead: 'Cotton terry hand towels and face towels for hotels, spas, salons and retail ranges, woven at our partner mill V P Mundada in Solapur — size, weight, colour and border set to your brief, and matched to the bath towels they are used with.',
    meta: [
      { label: 'Mill Direct, FOB' },
      { label: '100% Cotton Terry' },
      { label: 'Sample First' },
    ],
    intro: [
      'Hand towels and face towels are changed often and used at close range, so two things matter more than on a bath towel. The first is that they match the bath towels exactly, in shade, border and feel, because a guest sees them side by side. The second is that housekeeping can tell them apart at a glance when several sizes come back from the laundry together; a woven dobby border in a different width, or a different border design, does that job.',
      'Most buyers order hand and face towels as part of a set with bath towels, bath sheets and bath mats, and they are easier to make that way: one yarn, one colour standard, one lab dip. They can also be ordered on their own, for example by a salon or gym that needs a large number of small towels, or by a retailer adding a hand towel to an existing bath range. In that case send one of the existing towels, and we match the new item to it.',
      'Size and weight are set to your brief and confirmed on quotation. Tell us what the towel is for (guest bathroom, salon station, gym, kitchen) and how often it is washed, and we will suggest a weight that dries fast enough for your laundry cycle.',
    ],
    buyers: [
      'Hotels, resorts and hotel suppliers',
      'Spas, salons and gyms',
      'Retail and e-commerce home brands',
      'Importers and wholesalers of cotton towels',
    ],
    faqs: [
      {
        q: 'Can hand and face towels match our existing bath towels?',
        a: 'Yes. Send one of your bath towels or its specification, and the hand and face towels are developed to match in colour, border and feel, with the shade approved by lab dip before bulk dyeing.',
      },
      {
        q: 'How does housekeeping tell face, hand and bath towels apart?',
        a: 'Usually by the border. A woven dobby border in a different width or design for each size makes them easy to sort when they come back from the laundry together.',
      },
      {
        q: 'Can we order only hand towels or face towels?',
        a: 'Yes. They are often part of a bath set, but they can be ordered on their own, for example for a salon, gym or a retail range.',
      },
      {
        q: 'What sizes and weights are available?',
        a: 'Sizes and GSM are set to your brief and confirmed on quotation. Tell us how the towel is used and washed, and we will suggest a weight.',
      },
      {
        q: 'What should we send for a quotation?',
        a: 'The finished size of each item, GSM or the feel you want, colours, border or logo, quantity per size and colour, how they are packed, and the destination port.',
      },
      MOQ_FAQ,
      MATCH_FAQ,
    ],
    relatedMarket: { href: '/solutions/hotel-towel-manufacturer', label: 'See the full hotel towel programme' },
  },

  'solutions/one-side-terry-towel-manufacturer': {
    section: 'solutions',
    eyebrow: 'One Side Terry',
    seoTitle: 'One Side Terry Towel Manufacturer in India',
    seoDescription:
      'One side terry towels from India — terry loop on one face, smooth flat weave on the other, thinner and flatter than double-sided terry, made to your spec.',
    heading: 'One side terry towel manufacturer in India.',
    lead: 'Cotton towels with terry loops on one face and a smooth flat weave on the other, woven at our partner mill V P Mundada in Solapur for hotels, spas and retail ranges — size, colour and branding set to your brief, and approved as a sample before bulk.',
    meta: [
      { label: 'Mill Direct, FOB' },
      { label: '100% Cotton' },
      { label: 'Sample First' },
    ],
    intro: [
      'Standard terry has loop pile on both faces. A one side terry towel keeps the loops on one side, for absorbency, and finishes the other side in a flat, smooth weave. That makes it noticeably thinner and easier to fold flat than double-sided terry of the same weight, which is why hotels with a minimal, low-bulk bathroom often choose it, and why it packs well for retail and travel.',
      'The trade-off is absorbency. With loops on only one side, the towel has roughly half the absorbent surface of a fully double-sided towel. So it suits a display, amenity or hand-towel role better than the main bath towel in a busy hotel. If you need a light towel that dries fast with some terry feel, compare it with a one-side waffle terry, which has a waffle face instead of a flat one; our waffle page covers that construction.',
      'The smooth face is also a good surface for branding, because embroidery and labels sit flatter on it than on loop pile. One side terry towels are made in white, ivory or a custom colourway, with size and branding set to your brief.',
    ],
    buyers: [
      'Hotels and resorts with a minimal bathroom style',
      'Spa and wellness operators',
      'Retail and travel brands that need a flat-packing towel',
      'Importers and wholesalers of cotton towels',
    ],
    faqs: [
      {
        q: 'What is a one side terry towel?',
        a: 'A cotton towel with terry loops on one face and a smooth, flat weave on the other. It is thinner and folds flatter than double-sided terry of the same weight.',
      },
      {
        q: 'Is a one side terry towel as absorbent as normal terry?',
        a: 'No. It has roughly half the absorbent surface of a double-sided towel, so it suits hand, amenity and display use better than the main bath towel in a busy hotel.',
      },
      {
        q: 'One side terry or waffle: which is better?',
        a: 'One side terry keeps a terry feel on one face; a waffle or one-side waffle terry towel dries faster and packs flatter still. Tell us how the towel is used and we will suggest one, or sample both.',
      },
      {
        q: 'Can you put a logo on a one side terry towel?',
        a: 'Yes. The smooth face is a good surface for embroidery or a woven label. Branding, size and colour are set to your brief.',
      },
      {
        q: 'What should we send for a quotation?',
        a: 'The finished size, colours, any logo and where it goes, quantity per size and colour, how the towels are packed, and the destination port.',
      },
      MOQ_FAQ,
      SAMPLE_FAQ,
    ],
    relatedMarket: { href: '/towels/bath-towels', label: 'See our bath towel range' },
  },

  'solutions/jacquard-towel-manufacturer': {
    section: 'solutions',
    eyebrow: 'Jacquard Towels',
    seoTitle: 'Jacquard Towel Manufacturer in India: Wholesale',
    seoDescription:
      'Woven jacquard cotton towels from India for retail, hotel and private-label ranges — the pattern is built into the weave, so it cannot crack or wash out.',
    heading: 'Jacquard towel manufacturer in India.',
    lead: 'Cotton towels with the pattern woven into the cloth on a jacquard loom, for retail brands, hotels and private-label ranges — artwork, size, colour and branding developed to your brief at our partner mill V P Mundada in Solapur, a town long known for jacquard and dobby weaving.',
    meta: [
      { label: 'Mill Direct, FOB' },
      { label: '100% Cotton' },
      { label: 'Sample First' },
    ],
    intro: [
      'A jacquard loom changes which threads sit on top at each point of the weave, so the pattern is built into the structure of the towel. There is no ink or dye layer on the surface to crack, peel or fade unevenly, as a printed pattern eventually does. That is the whole case for jacquard over print for a retail or private-label towel meant to last: the pattern is as durable as the towel itself.',
      'The trade-off is development time. A jacquard pattern has to be programmed into the loom, so custom artwork takes longer to sample than a printed design. Plan for it: send the artwork early, approve the sample, then fix the delivery date. Once the pattern is set up, repeat orders run from the same programme, which keeps later orders consistent with the first.',
      'Jacquard is used in two ways. A retail or private-label range uses an all-over pattern or a woven design as the product itself. A hotel or club uses a jacquard border or a woven name as its branding, which lasts through commercial laundering better than heat transfer; our custom logo towel page covers that use. A dobby border, a simpler woven band, is the other common choice for hotels, and has its own page.',
    ],
    buyers: [
      'Retail and e-commerce home brands',
      'Private-label brands with their own designs',
      'Hotels, resorts and clubs wanting woven branding',
      'Importers and wholesalers of patterned towels',
    ],
    faqs: [
      {
        q: 'What is a jacquard towel?',
        a: 'A towel whose pattern is woven into the cloth on a jacquard loom, rather than printed on the surface. The pattern cannot crack, peel or wash out.',
      },
      {
        q: 'Jacquard or printed towels: which should we choose?',
        a: 'Jacquard for a towel meant to last and be washed often; a printed design for a full-colour image or a short promotional run. Jacquard takes longer to sample because the artwork is programmed into the loom.',
      },
      {
        q: 'Can you weave our own design or logo?',
        a: 'Yes. Custom jacquard artwork, size, colour and branding are developed to your brief. Send your artwork as a vector file with Pantone references, and we develop a sample from it.',
      },
      {
        q: 'What is the difference between a jacquard and a dobby border?',
        a: 'A dobby border is a simpler woven band, common on hotel towels. A jacquard border or pattern can carry a detailed design or a name. Both are woven in, not printed.',
      },
      {
        q: 'What should we send for a quotation?',
        a: 'Your artwork or a reference towel, the finished size, colours, quantity per design and colour, how the towels are packed, and the destination port.',
      },
      MOQ_FAQ,
      SAMPLE_FAQ,
    ],
    relatedMarket: { href: '/towels/jacquard', label: 'See our jacquard towel range' },
  },

  'solutions/bamboo-towel-manufacturer': {
    section: 'solutions',
    eyebrow: 'Bamboo Towels',
    seoTitle: 'Bamboo Cotton Towel Manufacturer in India',
    seoDescription:
      'Bamboo-cotton blend towels from India for spa, wellness and retail ranges — composition confirmed per order so your label is accurate, sample-first.',
    heading: 'Bamboo cotton towel manufacturer in India.',
    lead: 'Bamboo-cotton blend towels for spa, wellness and retail brands, made at our partner mill V P Mundada in Solapur — composition, size, colour and branding set to your brief, with the exact blend confirmed per order so the product can be labelled accurately.',
    meta: [
      { label: 'Mill Direct, FOB' },
      { label: 'Blend Confirmed per Order' },
      { label: 'Sample First' },
    ],
    intro: [
      'Most textiles sold as bamboo, ours included, use bamboo viscose. The bamboo plant is pulped and chemically processed into a rayon-type fibre; it is not spun from raw bamboo the way cotton is spun from raw cotton. That is standard across the industry and not a defect, but it decides how the towel can be described where you sell it, and it is where most bamboo products get into trouble.',
      'In the United States, Canada, the European Union and the United Kingdom, the fibre on the label has to be named for what it is, which for bamboo viscose means viscose or rayon, with bamboo named only as its source. Claims such as natural, eco-friendly or antibacterial need evidence. Our guide on what a bamboo towel label must say sets out the rules market by market, with the cases regulators have brought.',
      'So the composition is the first thing we confirm on every order: the blend ratio of bamboo viscose to cotton and how the fibre was processed, in writing, so your product listing and care label can be accurate rather than aspirational. Size, colour and branding are then set to your brief, and the towel is approved as a sample before bulk.',
    ],
    buyers: [
      'Spa and wellness operators',
      'Retail and e-commerce home brands',
      'Private-label brands launching a bamboo range',
      'Importers and wholesalers of speciality towels',
    ],
    faqs: [
      {
        q: 'Are bamboo towels made from bamboo fibre?',
        a: 'Almost always from bamboo viscose: bamboo pulp processed into a rayon-type fibre, then blended with cotton. Ours are bamboo-cotton blends, and the exact composition is confirmed per order.',
      },
      {
        q: 'What should the label on a bamboo towel say?',
        a: 'The fibre content by its generic name, such as viscose or rayon made from bamboo, with percentages. Our guide on bamboo towel labels covers the US, Canadian, EU and UK rules.',
      },
      {
        q: 'What blend ratio do you make?',
        a: 'The composition is set to your brief and confirmed in writing per order, so your label matches what is in the towel.',
      },
      {
        q: 'Can bamboo towels be made in our colours and with our logo?',
        a: 'Yes. Composition, size, colour and branding are available to your brief, with the shade approved before bulk.',
      },
      {
        q: 'What should we send for a quotation?',
        a: 'The blend you want, the finished size, colours, any logo, quantity per size and colour, how the towels are packed, the market where they will be sold, and the destination port.',
      },
      MOQ_FAQ,
      SAMPLE_FAQ,
    ],
    relatedMarket: { href: '/towels/bamboo-specialty', label: 'See our bamboo and speciality range' },
  },

  'solutions/coloured-towel-manufacturer': {
    section: 'solutions',
    eyebrow: 'Coloured Towels',
    seoTitle: 'Coloured Towels Wholesale: Custom Dyed Towels from India',
    seoDescription:
      'Coloured cotton towels wholesale from India, dyed to your Pantone reference — reactive piece-dyed terry, lab dip approval, colour matched on every reorder.',
    heading: 'Coloured towels, dyed to your shade.',
    lead: 'Cotton terry towels in any colour for retail brands, hotels, spas and private-label ranges, dyed at our partner mill V P Mundada in Solapur to your Pantone reference, with the shade approved by lab dip before bulk dyeing.',
    meta: [
      { label: 'Pantone Matching' },
      { label: '100% Cotton Terry' },
      { label: 'Lab Dip First' },
    ],
    intro: [
      'Our plain-dyed towels are piece-dyed with reactive dyes. Reactive dyes bond chemically to the cotton fibre rather than sitting on it as a coating, as pigment dyes do. The difference shows after the twentieth commercial wash, when a reactive-dyed towel is still close to its original shade and a pigment-dyed one has visibly dulled. That is why plain-dyed terry is the standard choice for retail and private-label ranges that need a colour to still match the approval sample a year into a repeat-order relationship.',
      'The colour is fixed before production, not after. You send a Pantone reference or a physical swatch; the mill dyes small lab dips to it, you approve one, and bulk dyeing is matched to that approved dip. Every later order is checked against the same standard, so the second container matches the first. Our lab dip guide explains the steps and what to check when the dips arrive.',
      'Two other decisions sit next to the colour. Whether the towel is piece-dyed (the woven cloth is dyed) or yarn-dyed (the yarn is dyed before weaving, which is how stripes, coloured borders and woven designs are made) is explained in our dyeing guide. And if your laundry uses chlorine bleach, say so: a coloured towel and a bleach cycle are a poor match, and it is better to decide that before you choose the shade.',
    ],
    buyers: [
      'Retail and e-commerce home brands',
      'Private-label brands with their own colour palette',
      'Hotels, spas and salons using coloured towels',
      'Importers and wholesalers of cotton towels',
    ],
    faqs: [
      {
        q: 'Can you dye towels to our Pantone colour?',
        a: 'Yes. Send a Pantone reference or a swatch; lab dips are dyed to it, and bulk is matched to the dip you approve. Full Pantone matching is available for private-label colour development.',
      },
      {
        q: 'Will the colour stay the same after washing?',
        a: 'Our plain-dyed towels use reactive dyes, which bond to the cotton fibre and hold their shade through commercial washing far better than pigment dyes. Tell us how the towels will be washed, and colour is checked on the sample.',
      },
      {
        q: 'Will a reorder match the first order?',
        a: 'Every batch is checked against the approved lab dip and sample, so later orders match the first. Keep one approved towel as your reference.',
      },
      {
        q: 'Piece-dyed or yarn-dyed: what is the difference?',
        a: 'Piece-dyed towels are dyed after weaving, for solid colours. Yarn-dyed towels are woven from dyed yarn, which is how stripes, coloured borders and woven designs are made. Our dyeing guide explains both.',
      },
      {
        q: 'What should we send for a quotation?',
        a: 'Pantone references or swatches for each colour, the finished size, GSM or feel, quantity per size and colour, any logo, how the towels are packed, and the destination port.',
      },
      MOQ_FAQ,
      SAMPLE_FAQ,
    ],
    relatedMarket: { href: '/solutions/private-label-towel-manufacturer', label: 'Building your own range? See private label' },
  },

  // Oshibori is supplied by Kiran Global Exports (owner confirmed 25 Dec
  // 2026) but is not in towelCatalog.js. Specs come from the owner's own
  // product listing on kiranglobalexports.com. Deliberately not stated
  // here: which mill weaves it, any certificate, GOTS/organic options
  // (GOTS is only the Cotonex linen line) and absorbency test claims.
  'solutions/oshibori-towel-manufacturer': {
    section: 'solutions',
    eyebrow: 'Oshibori Towels',
    seoTitle: 'Oshibori Towel Manufacturer in India: Hot & Cold Towels',
    seoDescription:
      'Reusable cotton oshibori towels from India for airlines, restaurants, hotels and spas — 27, 28 or 30 cm, light open-weave terry, hot or cold service.',
    heading: 'Oshibori towels, wholesale from India.',
    lead: 'Reusable 100% cotton oshibori towels for airlines and airline caterers, restaurants, hotel lobbies, spas and salons — light open-weave terry that heats and cools quickly, in the standard oshibori sizes, packed the way your service needs.',
    meta: [
      { label: 'Reusable 100% Cotton' },
      { label: '27, 28 or 30 cm' },
      { label: 'Sample First' },
    ],
    intro: [
      'An oshibori is the small towel handed to a guest before a meal or at the start of a service, warm or chilled, so they can refresh their hands and face. The custom comes from Japan, and it is now standard on long-haul flights, in restaurants and at hotel check-in. A cotton oshibori is reusable: it is collected after use, laundered, and heated or cooled again, which is why it is built differently from a bath or hand towel.',
      'The difference is weight. Our oshibori towels are woven as a light, open terry, about 195 GSM finished, with tall cotton loops on a breathable ground. A light cloth heats up and cools down quickly in a towel warmer or chiller and dries fast between services, while the loops keep it absorbent and soft in the hand. The edge is a flat woven border, folded and lock-stitched so that the hem stays closed through repeated hot-water heating and commercial washing.',
      'Sizes are the standard oshibori sizes, 27 × 27 cm, 28 × 28 cm and 30 × 30 cm, or a custom size, in white, off-white or natural, with pastel shades on request. To check a quote, work out the weight per towel: a 30 × 30 cm towel is 0.09 m², so at 195 GSM it weighs about 17.6 g, or about 211 g a dozen; a 27 × 27 cm towel at the same GSM weighs about 14.2 g. Packing can be bulk dry bundles, individual polybags or sachets, or retail packs.',
    ],
    buyers: [
      'Airlines and airline caterers',
      'Restaurant groups and Japanese restaurants',
      'Hotels for lobby and check-in service',
      'Spas, salons and barbers using hot towels',
    ],
    // Own blocks: the shared CAPABILITIES name the towel mill and its
    // certificates, which this page does not claim for oshibori.
    capabilities: [
      {
        title: 'Built for reuse',
        body: 'A light open-weave cotton terry and a folded, lock-stitched border, made to be heated or chilled, laundered and used again, service after service.',
      },
      {
        title: 'Standard sizes, or yours',
        body: '27 × 27 cm, 28 × 28 cm and 30 × 30 cm in white, off-white or natural, pastel shades on request, or a custom size to fit your warmer or tray.',
      },
      {
        title: 'Packed for the point of service',
        body: 'Bulk dry bundles for a laundry or rental service, individual polybags or sachets for catering, or retail packs.',
      },
      {
        title: 'Sample and paperwork first',
        body: 'Specification, weight per dozen and the certificates that apply to your order are confirmed on the quotation, and a sample is approved before bulk.',
      },
    ],
    rangeTitle: 'Where oshibori are used.',
    range: [
      'Airline cabin service',
      'Airline catering',
      'Restaurants',
      'Hotel lobby & check-in',
      'Spas & salons',
      'Barbers (hot towel)',
    ],
    faqs: [
      {
        q: 'What is an oshibori towel?',
        a: 'A small towel offered to a guest, hot or cold, to refresh their hands and face before a meal or a service. A cotton oshibori is reusable: it is laundered and heated or chilled again after each use.',
      },
      {
        q: 'What sizes do oshibori towels come in?',
        a: 'Our standard sizes are 27 × 27 cm, 28 × 28 cm and 30 × 30 cm, and custom sizes can be made. Choose the size that fits your towel warmer, tray or roll.',
      },
      {
        q: 'Why is an oshibori lighter than a hand towel?',
        a: 'So that it heats up and cools down quickly and dries fast between services. Ours are a light open-weave terry, about 195 GSM finished, with tall loops so they stay absorbent.',
      },
      {
        q: 'Can oshibori towels be used hot and cold?',
        a: 'Yes. They are made for hot-towel service, chilled refreshers and scented presentations, and the folded, lock-stitched border is built to survive repeated heating and commercial washing.',
      },
      {
        q: 'Reusable or disposable oshibori: which is better?',
        a: 'Disposable oshibori need no laundry but are thrown away after one use. Reusable cotton oshibori need a laundry or a rental service, and give guests the feel of a real cotton towel. Ours are reusable cotton.',
      },
      {
        q: 'How can oshibori towels be packed?',
        a: 'In bulk dry bundles, individually polybagged or in sachets, or in retail packs. Tell us how the towels reach the point of service and we will suggest a packing.',
      },
      {
        q: 'What should we send for a quotation?',
        a: 'Size, colour, quantity, how the towels are used (hot, cold or both) and laundered, the packing you need, and the destination port. Ask for the weight per dozen on the quotation, and approve a sample before bulk.',
      },
      MOQ_FAQ,
    ],
    relatedMarket: { href: '/solutions/spa-towel-manufacturer', label: 'See spa and salon towels' },
  },

  // Linen pages (26 Dec 2026). Linen is made by Cotonex in Karur, the
  // site's named linen partner, so these pages replace the shared towel
  // CAPABILITIES (which name the towel mill) with LINEN_CAPABILITIES.
  // Specs come from linenCatalog.js only.
  'solutions/bed-sheet-manufacturer': {
    section: 'solutions',
    eyebrow: 'Bed Linen',
    seoTitle: 'Bed Sheet Manufacturer in India: Hotel & Retail Bed Linen',
    seoDescription:
      'Cotton bed sheets and pillow covers from India for hotels, retailers and private-label brands — percale or sateen, custom sizes, organic cotton option.',
    heading: 'Bed sheet manufacturer in India.',
    lead: 'Cotton bed sheets and pillow covers for hotels, serviced apartments, home-textile retailers and private-label bedding brands, made by our linen partner Cotonex in Karur, Tamil Nadu — weave, thread count, size and finish set to your brief and approved as a sample before bulk.',
    meta: [
      { label: '100% Cotton' },
      { label: 'Organic Option' },
      { label: 'Sample First' },
    ],
    intro: [
      'A bed sheet is specified by weave, thread count, size and finish. Percale is a one-over-one plain weave that feels crisp and cool and stands up well to hotel laundering. Sateen floats more yarn on the surface, so it feels smoother and has a soft sheen, but it snags and pills more easily under heavy use. Most hotels choose percale for that reason; retail ranges often offer both.',
      'Thread count is the number of threads in a square inch, and very high counts are often reached with multi-ply yarn. So ask for the yarn count and ply as well as the number: a sheet with a lower count in single-ply yarn can outlast one with a higher count in multi-ply. For fitted sheets, give the mattress depth as well as its length and width, and allow for shrinkage in the first washes. Sizes are single, double, queen and king, or custom.',
      'White remains the hotel default because it can be bleached; a colour needs a lab dip approved before dyeing. Pillow covers are ordered with the sheets they must match, so they are specified in the same weave, yarn and colour standard. An envelope closure has no buttons or zips to break in a commercial laundry and is the usual hotel choice, while button and zip closures suit retail. If your market or compliance team needs certified organic bed linen, our partner is GOTS certified; the organic linen page sets out what the certificate covers.',
    ],
    buyers: [
      'Hotels, resorts and serviced apartments',
      'Home-textile retailers and e-commerce brands',
      'Private-label bedding brands',
      'Hospitality linen suppliers and importers',
    ],
    capabilities: LINEN_CAPABILITIES,
    rangeTitle: 'What the bed linen range covers.',
    range: ['Flat sheets', 'Fitted sheets', 'Pillow covers', 'Percale or sateen', 'Single to king, or custom', 'Organic cotton (GOTS) option'],
    faqs: [
      {
        q: 'Percale or sateen: which is better for hotel bed sheets?',
        a: 'Percale for most hotels: the plain weave feels crisp and cool and stands up well to commercial laundering. Sateen is smoother with a soft sheen, but snags and pills more easily under heavy use.',
      },
      {
        q: 'What thread count should hotel sheets be?',
        a: 'Do not choose on the number alone. Very high thread counts are often reached with multi-ply yarn, so ask for the yarn count and ply too. The thread count is set to your brief and confirmed on quotation.',
      },
      {
        q: 'What sizes do you make?',
        a: 'Single, double, queen and king, or custom sizes. For fitted sheets give the mattress length, width and depth, and allow for shrinkage in the first washes.',
      },
      {
        q: 'Can pillow covers match the sheets?',
        a: 'Yes. They are made in the same weave, yarn and colour standard and approved on the same lab dip. Envelope closures are the usual hotel choice; button and zip closures suit retail.',
      },
      {
        q: 'Do you make organic cotton bed sheets?',
        a: 'Our linen partner Cotonex is certified to GOTS Version 7.0. If you need certified organic bed linen, say so in the enquiry; our organic linen page explains the certificate and its scope.',
      },
      {
        q: 'What should we send for a quotation?',
        a: 'Each item and size (with mattress depth for fitted sheets), weave, thread count, colour, any embroidery, quantity per size, packing, whether you need organic certification, and the destination port.',
      },
      MOQ_FAQ,
    ],
    relatedMarket: { href: '/linen/bed', label: 'See our bed linen range' },
  },

  'solutions/table-linen-manufacturer': {
    section: 'solutions',
    eyebrow: 'Table Linen',
    seoTitle: 'Table Linen Manufacturer in India: Tablecloths & Napkins',
    seoDescription:
      'Cotton tablecloths, napkins and jacquard runners from India for restaurants, hotels, caterers and retailers — custom sizes and hems, organic option.',
    heading: 'Table linen manufacturer in India.',
    lead: 'Cotton tablecloths, table napkins and jacquard table runners for restaurants, hotel banquet teams, caterers and retail table-linen ranges, made by our linen partner Cotonex in Karur, Tamil Nadu — size, hem, colour and branding set to your brief.',
    meta: [
      { label: 'Cotton Plain Weave' },
      { label: 'Organic Option' },
      { label: 'Sample First' },
    ],
    intro: [
      'A tablecloth is sized from the table: measure the table and add the drop you want on each side. Around 20 to 30 cm suits everyday dining, while banquet and formal settings often use a longer drop, sometimes to the floor, and a round table needs its diameter plus twice the drop. So a 90 cm round table with a 25 cm drop needs a 140 cm round cloth. Give the finished size you need after washing, because cotton tablecloths shrink in their first launders.',
      'For restaurants and banquets, plain-weave cotton in white or ivory launders well and can be bleached. The hem matters more than buyers expect: a wider, double-stitched hem hangs more evenly and lasts longer under constant washing and ironing. Napkins are usually ordered with the tablecloths they sit on, in the same weave, colour and hem standard. A 45 × 45 cm napkin is a common dinner size; plan on more napkins than covers, because they are lost, stained and replaced faster than tablecloths.',
      'A jacquard table runner has its pattern woven into the cloth, so it does not fade or wash out the way a print can, and a logo or a property’s own motif can be woven in. A new jacquard design has to be prepared for the loom, so it suits a pattern you intend to keep across seasons. Our runners are 33 × 180 cm with 45 × 45 cm napkins, in cotton or a cotton-polyester blend, which holds colour and shape well under frequent laundering.',
    ],
    buyers: [
      'Restaurants and restaurant groups',
      'Hotel banquet and events teams',
      'Caterers and event-hire companies',
      'Retail table-linen and tableware brands',
    ],
    capabilities: LINEN_CAPABILITIES,
    rangeTitle: 'What the table linen range covers.',
    range: ['Tablecloths, rectangular and round', 'Table napkins', 'Jacquard table runners', 'Matching napkin sets', 'Woven or embroidered logos', 'Organic cotton (GOTS) option'],
    faqs: [
      {
        q: 'What size tablecloth do we need?',
        a: 'The table size plus the drop on each side. Around 20 to 30 cm suits everyday dining; banquets often use a longer drop. A round table needs its diameter plus twice the drop, so a 90 cm table with a 25 cm drop needs a 140 cm cloth.',
      },
      {
        q: 'What size are your table napkins?',
        a: '45 × 45 cm is our standard dinner napkin, and custom sizes can be made. Larger napkins drape better on the lap; smaller ones suit cocktail and casual service.',
      },
      {
        q: 'How should restaurant napkins be branded?',
        a: 'A woven or embroidered corner logo lasts longer in commercial laundering than a print. A jacquard runner can carry a woven motif or logo.',
      },
      {
        q: 'Will the tablecloths shrink?',
        a: 'Cotton tablecloths shrink in their first launders, so give the finished size you need after washing, and it is built into the specification.',
      },
      {
        q: 'Do you make organic cotton table linen?',
        a: 'Our linen partner Cotonex is certified to GOTS Version 7.0, and table and dining linen is within its range. Say in the enquiry if you need the certificate.',
      },
      {
        q: 'What should we send for a quotation?',
        a: 'Table sizes and the drop you want, the number of covers, colours, hem style, any logo, quantity per item, packing, and the destination port.',
      },
      MOQ_FAQ,
    ],
    relatedMarket: { href: '/linen/table-dining', label: 'See our table and dining linen' },
  },

  'solutions/apron-manufacturer': {
    section: 'solutions',
    eyebrow: 'Aprons & Kitchen Linen',
    seoTitle: 'Cotton Apron Manufacturer in India: Kitchen & Staff Aprons',
    seoDescription:
      'Cotton bib and waist aprons, oven gloves and potholders from India for restaurants, hotels, cafés and retail kitchen ranges — logo embroidery, custom size.',
    heading: 'Cotton apron manufacturer in India.',
    lead: 'Cotton bib and waist aprons, oven gloves and potholders for hotel and restaurant kitchens, café and catering staff, and retail kitchenware ranges, made by our linen partner Cotonex in Karur, Tamil Nadu — style, size, colour and logo set to your brief.',
    meta: [
      { label: '100% Cotton' },
      { label: 'Logo Embroidery' },
      { label: 'Sample First' },
    ],
    intro: [
      'The first decision is the style. A bib apron covers the chest and suits cooks and kitchen staff; a waist apron suits front-of-house and service staff. After that, specify the length, the strap arrangement (a fixed neck strap, an adjustable buckle, or a cross-back that takes the weight off the neck) and the number and position of the pockets. Two or three lengths fit a team better than one size for everyone.',
      'Cotton is comfortable and absorbent, and a heavier cloth such as twill or canvas holds up better to commercial laundering than a light one. For staff uniforms an embroidered logo is the most durable branding. Our aprons have reinforced straps and pocket stitching, in natural, charcoal or a custom colourway.',
      'Oven gloves and potholders protect the hand through their insulating layer, so the questions that matter are about the inside: what the wadding is, how thick it is, and how it is quilted so that it does not shift after washing. A double oven glove joins two pockets with a long insulated panel for lifting trays with both hands; a longer cuff protects the forearm at a commercial oven. If your market expects a heat-protection standard for kitchen textiles, name it at the quotation stage so the sample can be checked against it.',
    ],
    buyers: [
      'Hotel and restaurant kitchens',
      'Café, catering and hospitality staff uniforms',
      'Retail kitchenware and home brands',
      'Corporate and promotional buyers',
    ],
    capabilities: LINEN_CAPABILITIES,
    rangeTitle: 'What the kitchen linen range covers.',
    range: ['Bib aprons', 'Waist aprons', 'Single oven mitts', 'Double oven gloves', 'Potholders (18 × 18 cm)', 'Logo embroidery'],
    faqs: [
      {
        q: 'Bib or waist apron: which do we need?',
        a: 'A bib apron covers the chest and suits cooks and kitchen staff. A waist apron suits front-of-house and service staff.',
      },
      {
        q: 'Which fabric lasts longest in a commercial laundry?',
        a: 'A heavier cotton such as twill or canvas holds up better to commercial laundering than a light one. Tell us how the aprons are washed and we will suggest a cloth.',
      },
      {
        q: 'How should a logo go on staff aprons?',
        a: 'Embroidery is the most durable branding for staff uniforms. Send the logo as a vector file with thread colours and its position.',
      },
      {
        q: 'What sizes are available?',
        a: 'Aprons come in one size with custom sizing available; two or three lengths usually fit a team better. Potholders are 18 × 18 cm, and oven gloves are standard or custom size.',
      },
      {
        q: 'Are your oven gloves heat tested?',
        a: 'If your market expects a heat-protection standard, name it at the quotation stage so the sample can be checked against it. Specify the filling, its thickness and the quilting.',
      },
      {
        q: 'What should we send for a quotation?',
        a: 'Style, length, straps and pockets, cloth, colour, logo and its position, quantity per size, packing, and the destination port.',
      },
      MOQ_FAQ,
    ],
    relatedMarket: { href: '/linen/kitchen-linen', label: 'See our kitchen linen range' },
  },

  'solutions/cushion-cover-manufacturer': {
    section: 'solutions',
    eyebrow: 'Cushion Covers',
    seoTitle: 'Cushion Cover Manufacturer in India: Cotton Home Textiles',
    seoDescription:
      'Cotton cushion covers, throws, floor cushions and sit pads from India for home retailers, online brands and hotels — custom size and colour, sample-first.',
    heading: 'Cushion cover manufacturer in India.',
    lead: 'Cotton cushion covers, throw blankets, floor cushions and chair sit pads for home and lifestyle retailers, e-commerce home brands and hotels, made by our linen partner Cotonex in Karur, Tamil Nadu — size, closure, fabric and colour set to your brief.',
    meta: [
      { label: 'Cotton Home Textiles' },
      { label: 'Custom Colours' },
      { label: 'Sample First' },
    ],
    intro: [
      'A cushion cover is specified by its finished size, its closure and its face fabric. Standard sizes are 40 × 40, 45 × 45 and 50 × 50 cm. Covers are often filled with an insert a little larger than the cover for a fuller look, so give the size of the cover itself. A zip closure keeps the cover neat and makes it easy to remove for washing; an envelope back has no hardware and costs less to make.',
      'Prints, embroidery and woven textures each change the cost and the set-up for every design, so settle the range of designs and colours before asking for a quote. In retail, sets of two or four in coordinated colours are usually easier to sell than single covers. Our standard colours are natural, sand and olive, with custom colours on request.',
      'The same range covers the rest of a soft-furnishing order. Cotton throws (130 × 170 cm as standard) are bought as much for how they look on a sofa as for warmth, so the weave and the edge lead the specification. Floor cushions (60 × 60 or 70 × 70 cm) need a filling that holds its shape under body weight and a heavier cotton such as canvas. Chair sit pads (40 × 40 cm) start with the fastening, ties or elastic, and a quilted filling that stays in place through washing.',
    ],
    buyers: [
      'Home and lifestyle retailers',
      'E-commerce home brands',
      'Hotels refreshing lounge and room soft furnishings',
      'Importers and distributors of home textiles',
    ],
    capabilities: LINEN_CAPABILITIES,
    rangeTitle: 'What the home textile range covers.',
    range: ['Cushion covers (40, 45, 50 cm)', 'Throw blankets', 'Floor cushions', 'Chair sit pads', 'Zip or envelope closures', 'Sets of two or four'],
    faqs: [
      {
        q: 'What sizes do cushion covers come in?',
        a: '40 × 40, 45 × 45 and 50 × 50 cm as standard, and custom sizes on request. Give the size of the cover itself; inserts are often a little larger for a fuller look.',
      },
      {
        q: 'Zip or envelope closure?',
        a: 'A zip keeps the cover neat and makes it easy to remove for washing. An envelope back has no hardware and costs less to make.',
      },
      {
        q: 'Can you print or embroider our designs?',
        a: 'Yes. Print, embroidery and woven textures are available, each with its own set-up per design, so settle the range of designs and colours before asking for a quote.',
      },
      {
        q: 'Do you make throws and floor cushions too?',
        a: 'Yes: cotton throws (130 × 170 cm standard), floor cushions (60 × 60 and 70 × 70 cm) and chair sit pads (40 × 40 cm), all with custom sizes available.',
      },
      {
        q: 'What should we send for a quotation?',
        a: 'Each item and size, closure, fabric, colours and designs, quantity per design and colour, packing (single or sets), and the destination port.',
      },
      MOQ_FAQ,
      SAMPLE_FAQ,
    ],
    relatedMarket: { href: '/linen/home-textile', label: 'See our home textile range' },
  },

  // Hub for "hotel linen suppliers" searches (26 Dec 2026). Towels come
  // from the Solapur mill and bed/table linen from Cotonex, so the page
  // names both rather than inheriting the towel-only CAPABILITIES.
  'solutions/hotel-linen-supplier': {
    section: 'solutions',
    eyebrow: 'Hotel Linen',
    seoTitle: 'Hotel Linen Supplier from India: Towels, Sheets & Robes',
    seoDescription:
      'Hotel linen from India in one order: towels, bathrobes and bath mats from our Solapur mill, bed and table linen from our Karur partner. Sample-first, FOB.',
    heading: 'Hotel linen supplier from India.',
    lead: 'Towels, bathrobes, bath mats, bed sheets, pillow covers and table linen for hotels, resorts, serviced apartments and the linen distributors who supply them — two named makers, one export team, one enquiry.',
    meta: [
      { label: 'Towels & Linen' },
      { label: 'Two Named Mills' },
      { label: 'Sample First' },
    ],
    intro: [
      'A hotel buys linen as a set, but no single mill makes all of it well. Our towels, bathrobes and bath mats are woven at our manufacturing partner V P Mundada in Solapur, weaving since 1972. Bed sheets, pillow covers and table linen are made by our linen partner Cotonex in Karur, Tamil Nadu. We name both, quote each against its own specification, and ship them together, so you deal with one export team without being told that one factory makes everything.',
      'Each part of the set is specified differently. For towels, the question is how they are laundered: ringspun terry for high-volume commercial laundering, zero twist only where gentler handling allows it, with weight and size per item and a woven dobby border so housekeeping can tell a bath towel from a hand towel at a glance. For bed linen, it is the weave and the bed: percale for most hotels, thread count read together with yarn count and ply, and fitted sheets cut to the mattress depth with an allowance for shrinkage. For table linen, it is the table: the table size plus the drop, and a hem that holds through constant washing and ironing.',
      'What ties the set together is the order itself. Quantities are worked out per item from rooms, items per room and par level. Colours are approved by lab dip before bulk dyeing, white stays the default because it can be bleached, and a physical sample of each item is approved before bulk. Certificates are named per product: the towel mill’s certificates cover towels, and our linen partner’s GOTS certificate covers organic linen within its scope, never towels.',
    ],
    buyers: [
      'Hotels, resorts and serviced apartments',
      'Hotel linen distributors and wholesalers',
      'Hospitality procurement companies',
      'New properties furnishing before opening',
    ],
    capabilities: [
      {
        title: 'Two named makers',
        body: 'Towels, bathrobes and bath mats from V P Mundada in Solapur; bed and table linen from Cotonex in Karur. Each is quoted against its own specification.',
      },
      {
        title: 'One export team',
        body: 'One enquiry, one point of contact and one set of shipping documents for the whole order, whichever mill makes each item.',
      },
      {
        title: 'Certificates per product',
        body: 'The towel mill holds OEKO-TEX STANDARD 100, ISO 9001:2015 and amfori BSCI among others; Cotonex holds GOTS for organic linen. We tell you which applies to which item.',
      },
      {
        title: 'Sample first',
        body: 'A physical sample of each item is approved by you before bulk production, and colour is fixed by lab dip, so a reorder matches what is in service.',
      },
    ],
    rangeTitle: 'What a hotel linen order can include.',
    range: ['Bath towels and bath sheets', 'Hand and face towels', 'Bath mats and bathrobes', 'Pool towels', 'Bed sheets and pillow covers', 'Tablecloths and napkins'],
    faqs: [
      {
        q: 'Can we order towels and bed linen together?',
        a: 'Yes. Towels are made at our Solapur mill and bed and table linen by our partner in Karur; we quote both, approve a sample of each, and ship them under one set of documents.',
      },
      {
        q: 'Which towels suit hotel laundry?',
        a: 'Ringspun terry for high-volume commercial laundering. Zero twist is softer but rewards gentler handling, so it suits suites and spas, not tunnel washing.',
      },
      {
        q: 'Percale or sateen sheets for a hotel?',
        a: 'Percale for most hotels: it feels crisp and stands up well to commercial laundering. Sateen is smoother but snags and pills more easily under heavy use.',
      },
      {
        q: 'How much linen does a hotel need?',
        a: 'Per item: rooms × items per room × par level. A par of around 3 suits an on-site laundry and 4 or 5 an outsourced one. 100 rooms with 2 bath towels each at a par of 3 is 600 bath towels, before an allowance for loss.',
      },
      {
        q: 'Are all items certified?',
        a: 'Certificates are product-specific. The towel mill’s certificates cover towels; GOTS applies only to organic linen made by our linen partner, within the certificate’s scope.',
      },
      {
        q: 'What should we send for a quotation?',
        a: 'Each item with its size, weight or weave, colour, branding and quantity, how the linen is laundered, the packing you need, and the destination port.',
      },
      MOQ_FAQ,
    ],
    relatedMarket: { href: '/solutions/hotel-towel-manufacturer', label: 'See our hotel towel page' },
  },

  'solutions/luxury-towel-manufacturer': {
    section: 'solutions',
    eyebrow: 'Luxury Towels',
    seoTitle: 'Luxury Towel Manufacturer in India: Premium Cotton Towels',
    seoDescription:
      'Luxury cotton towels from India for boutique hotels, spas and premium retail brands — heavy GSM, zero twist or ringspun pile, woven borders, gift packing.',
    heading: 'Luxury towel manufacturer in India.',
    lead: 'Heavy, soft cotton towels for boutique hotels, suites and spas, premium home-textile retailers and private-label brands, woven at our manufacturing partner V P Mundada in Solapur — yarn, weight, border and packing built to your brief and approved as a sample before bulk.',
    meta: [
      { label: '100% Cotton' },
      { label: 'Zero Twist Option' },
      { label: 'Sample First' },
    ],
    intro: [
      'A luxury towel is not one specification, and the word on its own guarantees nothing. What a buyer feels is the result of four choices. The yarn: a zero twist pile is the softest and absorbs fastest, a combed ringspun pile is smoother and sheds less lint than a carded one, and a two-ply pile gives a fuller, more durable loop at a higher cost. The weight: 600 to 900 GSM is the luxury and spa end, heavier and thicker but slower to dry. The border: a dobby or jacquard border woven into the towel rather than printed on. And the finish and packing: how the towel is softened, folded and presented.',
      'The right combination depends on how the towel is used and washed. Zero twist is the first choice for hand-feel, but its untwisted pile rewards gentler handling, so for a hotel with commercial or tunnel laundering a heavy ringspun towel is the better luxury towel. A heavier towel also costs more to launder and takes longer to dry, which matters to a hotel running tight laundry cycles. For retail and gifting, where the towel is judged in the hand and in the box, the balance shifts towards softness and presentation.',
      'Be careful with cotton names. Names such as Egyptian, Pima or Supima are claims about the fibre, not measurements of the towel, and some are registered trademarks whose use is licensed. Our guide to cotton origin names explains what each one proves. If your range needs a named cotton, say so in the enquiry and it is confirmed on quotation, with the documents to support it. Everything else is set to your brief: size and weight per item, piece-dyed colour approved by lab dip, woven or satin labels, embroidery, and packing from individual polybags to belly bands or gift boxes.',
    ],
    buyers: [
      'Boutique and luxury hotels, suites and spas',
      'Premium home-textile retailers',
      'Private-label and direct-to-consumer brands',
      'Corporate gifting buyers',
    ],
    rangeTitle: 'What a luxury towel range can include.',
    range: ['Bath sheets and bath towels', 'Hand, face and guest towels', 'Zero twist pile', 'Combed ringspun pile', 'Dobby or jacquard borders', 'Gift box and belly-band packing'],
    faqs: [
      {
        q: 'What GSM is a luxury towel?',
        a: '600 to 900 GSM is the luxury and spa end. Heavier towels feel thicker and hold more water but take longer to dry and cost more to launder; the weight is confirmed against a sample you have approved.',
      },
      {
        q: 'Zero twist or ringspun for a luxury hotel towel?',
        a: 'Zero twist is softer and absorbs faster but rewards gentler handling. For commercial or tunnel laundering, a heavy ringspun towel is the better choice, and we will say so.',
      },
      {
        q: 'Can you make Egyptian or Supima cotton towels?',
        a: 'A cotton name is a claim about the fibre, and some names are licensed trademarks. Tell us the cotton your range needs and it is confirmed on quotation, with supporting documents, before anything is printed.',
      },
      {
        q: 'Can the border carry our design?',
        a: 'Yes. A dobby border carries a woven band or stripe; a jacquard border can carry a name or logo woven into the cloth.',
      },
      {
        q: 'How can luxury towels be packed?',
        a: 'Individual polybags, belly bands or gift boxes, with your branding. Tell us how the towels will be sold and we will propose the packing.',
      },
      {
        q: 'What should we send for a quotation?',
        a: 'Each item with its size and target weight, the yarn you want, border and colour, branding, packing, quantity per item, how the towels will be laundered, and the destination port.',
      },
      MOQ_FAQ,
      SAMPLE_FAQ,
    ],
    relatedMarket: { href: '/solutions/zero-twist-towel-manufacturer', label: 'See our zero twist towel page' },
  },

  // White towels: facts from towelCatalog.js (Pure White Towel: shade set
  // by optical brightener, brightener and chlorine compatibility are two
  // specs; Cotton Bath Towel: ringspun for hotel laundry; Hotel Border
  // Towel: dobby border as a size reference; Zero Twist: not for tunnel
  // washing). GSM bands as on the bulk hotel towels page. No claim of a
  // bleach-fast guarantee: whiteness after chlorine is checked on sample.
  'solutions/white-towel-manufacturer': {
    section: 'solutions',
    eyebrow: 'White Towels',
    seoTitle: 'White Towel Manufacturer in India: Hotel Whites Wholesale',
    seoDescription:
      'White cotton towels wholesale from India for hotels, spas and retail: the shade of white and chlorine-bleach behaviour specified together, sample-first.',
    heading: 'White towels, specified to stay white.',
    lead: 'Pure white 100% cotton terry towels for hotels, spas, laundries and retail ranges, woven at our partner mill V P Mundada in Solapur, with the shade of white and how it behaves in your laundry agreed before the finishing is run.',
    meta: [
      { label: '100% Cotton Terry' },
      { label: 'Shade & Bleach Specified' },
      { label: 'Sample First' },
    ],
    intro: [
      'Hotels buy white because white can be washed hot and bleached. Stains that would ruin a coloured towel come out, and every white towel in the building can go through the same wash programme. That is why most large hotel laundry programmes rely on chlorine bleach, and why a white towel has to be specified for the laundry it will go through, not only for how it looks on the day it arrives.',
      '"White" is not one specification. The finishing usually adds an optical brightener, and the brightener can move the shade warmer or cooler. The same treatment affects how the towel responds to chlorine. A towel finished for the cleanest white under shop or fluorescent lighting is not automatically the one that holds its whiteness best after fifty industrial chlorine washes, so tell us which matters more for your programme before the finishing is run, and the sample is checked against it. If you already have a white you need to match, send a towel and the shade is matched to it.',
      'The rest of the specification follows the laundry. For volume hotel use the pile is ringspun cotton, which takes hundreds of commercial wash cycles without the pile matting down. Zero-twist towels are softer, but they are not built for industrial tunnel washing. A white dobby border is woven into the towel, not printed, and gives housekeeping a reference line for telling bath, hand and face towels apart in a stack. If your laundry uses chlorine, keep the border white as well: a coloured border and a bleach cycle are a poor match.',
    ],
    buyers: [
      'Hotel groups, resorts and serviced apartments',
      'Laundries and linen-rental services',
      'Spas, salons and fitness operators',
      'Retail and private-label brands selling white towels',
    ],
    faqs: [
      {
        q: 'Why do hotels use white towels?',
        a: 'Because white towels can be washed hot and bleached, so stains come out and every towel in a property can go through one wash programme. White also shows at a glance that a towel is clean.',
      },
      {
        q: 'Will the towels stay white with chlorine bleach?',
        a: 'That depends on the finishing, and it is specified, not assumed. The optical brightener that gives the brightest white on delivery is not always the one that holds up best under repeated chlorine washing. Tell us whether your laundry uses chlorine and which matters more, and the sample is checked for it before bulk.',
      },
      {
        q: 'What GSM is usual for white hotel towels?',
        a: 'Most full-service hotels specify 500 to 600 GSM. 300 to 400 GSM dries faster and costs less to launder, and 600 to 900 GSM is the luxury and spa end. For volume laundry, ringspun terry is the durable choice.',
      },
      {
        q: 'Can a white towel have a coloured border?',
        a: 'Yes, as a woven yarn-dyed border, but not if the towels will be chlorine bleached, because a bleach cycle can fade the border. For a chlorine programme, a white-on-white dobby border gives the same size reference without the risk.',
      },
      {
        q: 'What should we send for a quotation?',
        a: 'The towel types and finished sizes, GSM or feel, quantity per size, how the towels will be washed (chlorine or not, and whether by tunnel washer), a white you want to match if you have one, any border or logo, the packing and the destination port.',
      },
      MATCH_FAQ,
      MOQ_FAQ,
      SAMPLE_FAQ,
    ],
    relatedMarket: { href: '/solutions/bulk-hotel-towels', label: 'Ordering by the container? See bulk hotel towels' },
  },

  'solutions/dobby-border-towel-manufacturer': {
    section: 'solutions',
    eyebrow: 'Dobby Border',
    seoTitle: 'Dobby Border Towel Manufacturer & Exporter',
    seoDescription:
      'Dobby border cotton towels for hotels and retail — a border woven into the towel, not printed, made at our partner mill in Solapur and shipped FOB.',
    heading: 'Dobby border towel manufacturer and exporter.',
    lead: 'Bath towels, bath sheets and hotel towels with a dobby border woven into the cloth — made to your specification at our partner mill in Solapur and shipped FOB direct to importers and hotel groups.',
    intro: [
      'A dobby border is a band woven into the towel itself — usually plain or lightly patterned — rather than printed or sewn on afterwards. That is what makes it useful: it is part of the cloth, so it does not fade, peel or drift out of step with the rest of the towel through commercial laundering. In a hotel it also does a job: it is the reference line housekeeping staff and guests use to tell a hand towel from a bath towel from a bath mat at a glance when several sizes are stacked together, which is why almost every hotel programme specifies a bordered towel rather than a plain one.',
      'We weave bordered towels at our manufacturing partner V P Mundada in Solapur, weaving since 1972 — bath towels in ringspun cotton terry, bath sheets, hotel border towels, pure white towels with a reinforced hem, and a Greek-key border towel in a 50 × 100 cm hand-to-small-bath-towel format. Border design, colour and size are built to your brief, and because a woven pattern is set up at the loom, it suits a design you intend to keep across seasons and reorders rather than one that changes every year.',
      'Dobby and jacquard are often confused. A dobby border is a woven band; jacquard weaves a fuller pattern into the fabric itself, and suits a retail brand that wants its own design in the cloth rather than on it. Tell us which you need and we will propose a construction. A physical sample is approved before bulk on every order, with colour fixed by lab dip before dyeing, so a reorder matches the first shipment.',
    ],
    buyers: [
      'Hotel groups and resorts specifying bordered towels for a full property set',
      'Importers and distributors of hospitality towels',
      'Retail and private-label brands wanting a woven border design of their own',
      'Contract linen suppliers sourcing matching bordered ranges for several properties',
    ],
    faqs: [
      {
        q: 'What is a dobby border on a towel?',
        a: 'A band woven into the towel, usually plain or lightly patterned, rather than printed or sewn on. Because it is part of the cloth, it does not fade or lift in commercial laundering, and in hotels it helps staff tell towel sizes apart at a glance.',
      },
      {
        q: 'What is the difference between a dobby border and a jacquard border?',
        a: 'A dobby border is a woven band, typically plain or lightly patterned. Jacquard weaves a fuller pattern into the fabric itself. Dobby suits hotel programmes that need towels distinguishable by size; jacquard suits brands that want their own design in the cloth.',
      },
      {
        q: 'Can the border design be customised?',
        a: 'Yes — border artwork, colours and size can be developed to your brief, or matched to a towel you already buy. Because the pattern is set up at the loom, it suits a design you plan to keep rather than one that changes every season.',
      },
      {
        q: 'Which of your towels carry a dobby border?',
        a: 'Our bath towels, bath sheets, hotel border towels and the Greek-key border towel (50 × 100 cm) all carry one. Other sizes in a matched set can be developed to your specification — tell us the products in your programme and we will quote them together.',
      },
      {
        q: 'Will a reorder match the first order?',
        a: 'The border pattern is set in the weave, colour is approved by lab dip before bulk dyeing, and every batch is checked against the approved sample, so a later shipment matches what is already in service.',
      },
      MOQ_FAQ,
      MATCH_FAQ,
      SAMPLE_FAQ,
    ],
    relatedMarket: { href: '/towels/dobby-border', label: 'See our dobby border towels' },
  },

  // The one place page. Not a city page in the sense SEO-ROUTINE.md rules
  // out: this is where the business actually is, the city its registered
  // address, its structured data and (once claimed) its Google Business
  // Profile all name — so a search for a towel exporter in Jaipur has one
  // true answer on this site. It says plainly that the office is in Jaipur
  // and the towels are woven in Solapur, rather than letting the city name
  // imply a factory that is not there.
  'solutions/towel-exporter-jaipur': {
    section: 'solutions',
    eyebrow: 'Jaipur, Rajasthan',
    seoTitle: 'Towel Exporter in Jaipur, Rajasthan',
    seoDescription:
      'Towel and linen exporter based in Jaipur, Rajasthan — export office at Sodala, towels woven at our Solapur partner mill since 1972, shipped FOB worldwide.',
    heading: 'Towel exporter in Jaipur, Rajasthan.',
    lead: 'Kiran Global Exports runs its export office from Sodala, Jaipur. Specification, sampling, documentation and order coordination are handled here; the towels are woven at our manufacturing partner V P Mundada in Solapur and shipped FOB direct from the mill to importers worldwide.',
    intro: [
      'The office is at Plot No. 15, Ram Krishna Marg, New Sanganer Road, Sodala, Jaipur, Rajasthan 302019. It is where a quotation starts: the export team reads your brief or reference product, proposes a specification, arranges the physical sample, and prepares the commercial invoice, packing list and certificate of origin that go with the shipment. Kiran Global Exports holds its own export registrations — IEC, FIEO and MSME — under this address.',
      'What the Jaipur office does not do is weave. Towels are made at V P Mundada in Solapur, Maharashtra, a terry mill weaving since 1972 under OEKO-TEX STANDARD 100, MADE IN GREEN and STeP, ISO 9001:2015, GRS and amfori BSCI certification, and organic cotton bed and table linen is made by our partner Cotonex in Karur under GOTS Version 7.0. Your contract and shipment are direct with the mill, so the people answering a specification question are the people running the looms, with the Jaipur team coordinating between you and them.',
      'Jaipur is better known for block-printed and Sanganeri textiles than for terry towels, and we would rather say that than trade on it. If you are looking for hand block-printed fabric, that is not something we make. If you are looking for cotton towels, bathrobes and bath mats built to a specification and exported with the paperwork done properly, the Jaipur office is where to send the enquiry.',
    ],
    buyers: [
      'Importers and distributors who want one export contact in India for towels and linen',
      'Hotel, spa and hospitality buyers sourcing a matched towel programme',
      'Private-label and retail brands developing their own towel line',
      'Buyers who want to speak to the export team in Hindi or English before committing',
    ],
    faqs: [
      {
        q: 'Where is your office in Jaipur?',
        a: 'Plot No. 15, Ram Krishna Marg, New Sanganer Road, Sodala, Jaipur, Rajasthan 302019. Write or call ahead before visiting so the export team can make sure the right person is there — the phone and WhatsApp number is +91 99839 11181.',
      },
      {
        q: 'Are the towels made in Jaipur?',
        a: 'No. The Jaipur office handles specification, sampling, documentation and order coordination. Towels are woven at our manufacturing partner V P Mundada in Solapur, Maharashtra, weaving since 1972, and organic cotton linen is made by our partner Cotonex in Karur, Tamil Nadu.',
      },
      {
        q: 'Do you make Jaipur block-print or Sanganeri textiles?',
        a: 'No. Our range is cotton terry — bath towels and bath sheets, hotel and border towels, zero-twist, waffle and jacquard towels, pool and beach towels, bath mats and bathrobes — plus GOTS-certified organic cotton bed and table linen. We would rather tell you that now than quote for something we do not make.',
      },
      {
        q: 'Which port do shipments leave from?',
        a: 'FOB shipment is coordinated from Nhava Sheva (JNPT) near Mumbai or from Mundra in Gujarat, whichever suits the mill and your destination; your freight forwarder confirms the routing and the onward leg.',
      },
      {
        q: 'Who do I speak to?',
        a: 'Rajneesh Sharma, Export Head, answers enquiries in English and Hindi by email at exportskiranglobal@gmail.com or on WhatsApp at +91 99839 11181.',
      },
      MOQ_FAQ,
      SAMPLE_FAQ,
    ],
    relatedMarket: { href: '/about', label: 'About Kiran Global Exports and our partner mills' },
  },

  // Where the towels are actually woven. Not a city page in the sense
  // SEO-ROUTINE.md rules out: Solapur has a real, checkable reason of its
  // own (the partner mill, V P Mundada, weaves there; "Solapur Terry Towel"
  // is a registered Geographical Indication), and buyers search for it by
  // name ("solapur towel manufacturers" in Search Console, Dec 2026). The
  // page does not claim that any of our ranges is sold under the GI.
  'solutions/solapur-towel-manufacturer': {
    section: 'solutions',
    eyebrow: 'Solapur, Maharashtra',
    seoTitle: 'Towel Manufacturer in Solapur, India',
    seoDescription:
      'Cotton terry towels woven in Solapur at our partner mill V P Mundada, weaving since 1972. Made to your specification, sample first, shipped FOB.',
    heading: 'Towel manufacturer in Solapur.',
    lead: 'Our towels and bathrobes are woven in Solapur, Maharashtra, at our manufacturing partner V P Mundada, weaving there since 1972. Kiran Global Exports quotes, samples and ships them FOB from our export office in Jaipur.',
    intro: [
      'Solapur, in southern Maharashtra, is one of India\'s best-known centres for cotton terry towels. "Solapur Terry Towel" is registered in India as a Geographical Indication: the IP India register records the certificate in 2005, in the name of the Textile Development Foundation, Solapur. The city also gave its name to the Solapur chaddar, a woven cotton bedsheet with a Geographical Indication of its own.',
      'Our mill in Solapur is V P Mundada, a terry weaver working there since 1972. Bath towels and bath sheets, hotel and border towels, zero-twist, waffle and jacquard towels, pool and beach towels, bath mats and bathrobes are woven there to your specification, and nothing goes into bulk until you have approved a physical sample.',
      'A Geographical Indication protects the name of a product from a place. It is not a quality grade for a particular order, and it is not something we claim for our ranges. What a buyer can check is the specification on the sample, the test report and the reorder, and our guides explain how to do each.',
    ],
    buyers: [
      'Importers who want to buy towels from the mill that weaves them, not through a trading chain',
      'Hotel groups and hospitality suppliers sourcing a matched towel programme',
      'Private-label and retail brands developing their own terry range',
      'Buyers comparing Solapur with other Indian towel centres',
    ],
    faqs: [
      {
        q: 'Is Solapur known for towels?',
        a: 'Yes. Solapur is one of India\'s best-known centres for cotton terry towels, and "Solapur Terry Towel" is a registered Geographical Indication (certificate recorded in 2005 by IP India). The city is also known for the Solapur chaddar.',
      },
      {
        q: 'Which mill in Solapur makes your towels?',
        a: 'V P Mundada, our manufacturing partner, weaving in Solapur since 1972. Kiran Global Exports is the export office: we prepare the specification, arrange the sample, handle the documents and ship FOB from the mill.',
      },
      {
        q: 'Are your towels sold under the Solapur Terry Towel GI?',
        a: 'We do not claim that. Our towels are woven in Solapur, but whether a particular range may use the registered name is a separate question. What we commit to is the specification you approve on the sample.',
      },
      {
        q: 'Which port do shipments from Solapur leave from?',
        a: 'FOB shipment is coordinated from Nhava Sheva (JNPT) near Mumbai or from Mundra in Gujarat, whichever suits the mill and your destination; your freight forwarder confirms the routing and the onward leg.',
      },
      {
        q: 'Who do I speak to?',
        a: 'Rajneesh Sharma, Export Head, answers enquiries in English and Hindi by email at exportskiranglobal@gmail.com or on WhatsApp at +91 99839 11181.',
      },
      MOQ_FAQ,
      MATCH_FAQ,
      SAMPLE_FAQ,
    ],
    relatedMarket: { href: '/updates/where-towels-and-linen-are-made-in-india', label: 'Where towels are made in India: Solapur, Karur, Panipat' },
  },
};

/* ── Lookups used by the page, prerender and sitemap ── */

// Route paths, e.g. '/export/usa-cotton-towel-supplier'. Imported by
// scripts/prerender.mjs and scripts/generate-seo-files.js, so keep this a
// plain value with no build-tool aliases in this file.
export const SEO_LANDING_ROUTES = Object.keys(PAGES).map((key) => `/${key}`);

// The English page, or — when it has been translated into `locale` (see
// LOCALIZED_LANDING_PAGES in localeRoutes.js) — the same page with that
// language's copy laid over it, `translated: true` marking which. The
// shared blocks and FAQs are translated once per language; each page's own
// FAQs fill the places its English FAQs hold, in the same order.
export function getSeoLandingPage(section, slug, locale = 'en') {
  const key = `${section}/${slug}`;
  const page = PAGES[key];
  if (!page) return null;
  const translation = LANDING_TRANSLATIONS[locale];
  const copy = translation?.pages[key];
  if (!copy) return page;

  const { shared } = translation;
  const sharedFaqs = new Map([
    [MOQ_FAQ, shared.faqs.moq],
    [MATCH_FAQ, shared.faqs.match],
    [SAMPLE_FAQ, shared.faqs.sample],
  ]);
  const ownFaqs = [...copy.faqs];
  // A page can gain an English FAQ before its translation catches up;
  // drop the untranslated slot rather than render undefined (which broke
  // the Arabic Gulf pages in the prerender, deploy #162).
  const faqs = page.faqs
    .map((faq) => sharedFaqs.get(faq) || ownFaqs.shift())
    .filter(Boolean);

  return {
    ...page,
    ...copy,
    faqs,
    capabilities: shared.capabilities,
    range: shared.range,
    translated: true,
  };
}

// The whole set, grouped, for the hub section on /export. Nothing on the
// site linked to these pages at all — not the nav, not the footer, not
// /export, whose own breadcrumb claims to be their parent — so the only
// route in was the sitemap. A page nothing links to is one Google treats
// as peripheral however good it is, which is most of why they sat in
// "Discovered - currently not indexed".
export function getLandingPageGroups() {
  const groups = { export: [], solutions: [] };
  Object.entries(PAGES).forEach(([key, page]) => {
    groups[page.section]?.push({
      href: `/${key}`,
      // The eyebrow ("United States", "Private Label") is the short form;
      // seoTitle is written for a search result and is too long for a link.
      label: page.eyebrow,
      blurb: page.heading,
    });
  });
  return groups;
}

// The sourcing guide for a market page, if one exists. The guides
// already link out to the market pages via relatedMarket; this is the
// same relationship read the other way, so the pair link to each other
// instead of the market page being a dead end.
export function getLandingPageForMarket(marketSlug) {
  const entry = Object.entries(PAGES).find(
    ([, page]) => page.relatedMarket?.href === `/${marketSlug}`
  );
  if (!entry) return null;
  const [key, page] = entry;
  return { href: `/${key}`, label: page.seoTitle, eyebrow: page.eyebrow };
}

// Sibling pages, for the cross-links at the foot of each one. Derived
// rather than hand-listed per page so a tenth page is linked from the
// other nine the moment it is added above — a page nothing links to is
// one Google finds late and treats as peripheral, which is most of why
// these sat in "Discovered - currently not indexed".
// Which country pages are neighbours. Every page used to list every
// other landing page (37 links, about 300 words), the same block on all
// 28 country pages, which made them read as 75% identical to Google. A
// buyer in Norway is helped by the Nordic and European pages, not by Peru;
// the full list stays one click away on /export.
const REGIONS = {
  'north-america': ['usa', 'canada', 'mexico'],
  'latin-america': ['south-america', 'brazil', 'mexico', 'chile', 'colombia', 'peru'],
  europe: ['uk', 'germany', 'netherlands', 'france', 'spain', 'italy', 'poland'],
  nordics: ['sweden', 'norway', 'denmark', 'germany', 'netherlands', 'uk'],
  'middle-east': ['uae', 'saudi-arabia', 'qatar', 'oman', 'israel'],
  'asia-pacific': ['australia', 'new-zealand', 'japan', 'south-korea'],
  africa: ['south-africa', 'uae', 'uk'],
};
const countryOf = (slug) => slug.replace(/-cotton-towel-supplier$/, '');
const MAX_COUNTRY_NEIGHBOURS = 6;
// The pages every country page should still point to: what the buyer
// usually wants next after "can they supply my country".
const CORE_SOLUTIONS = [
  'solutions/cotton-towel-manufacturer-india',
  'solutions/hotel-towel-manufacturer',
  'solutions/private-label-towel-manufacturer',
];
// A solutions page links to every other solutions page (31 pages, Dec
// 2026). With an earlier cap of 10 and 12 pages, the two newest (Jaipur, Solapur) fell off every list, so
// no landing page linked to the Solapur page at all. Raise this again if
// the list grows past it, rather than letting new pages drop off.
const MAX_SOLUTION_NEIGHBOURS = 32;

export function getRelatedLandingPages(section, slug, locale = 'en') {
  const current = `${section}/${slug}`;
  // A translated page links to the other pages in its own language — a
  // German or Arabic page ending in a list of English titles reads as two
  // pages stitched together.
  const translated = LANDING_TRANSLATIONS[locale]?.pages;
  if (translated?.[current]) {
    return Object.entries(translated)
      .filter(([key]) => key !== current)
      .map(([key, copy]) => ({ href: `/${key}`, label: copy.seoTitle }));
  }
  const toLink = (key) => PAGES[key] && { href: `/${key}`, label: PAGES[key].seoTitle };
  let keys;
  if (section === 'export') {
    const country = countryOf(slug);
    const neighbours = [];
    Object.values(REGIONS)
      .filter((members) => members.includes(country))
      .forEach((members) => members.forEach((c) => {
        if (c !== country && !neighbours.includes(c)) neighbours.push(c);
      }));
    keys = [
      ...neighbours
        .map((c) => `export/${c}-cotton-towel-supplier`)
        .filter((k) => PAGES[k])
        .slice(0, MAX_COUNTRY_NEIGHBOURS),
      ...CORE_SOLUTIONS,
    ];
  } else {
    // A solutions page links to the other solutions pages; the country
    // pages are reached through /export.
    keys = Object.keys(PAGES)
      .filter((k) => k.startsWith('solutions/') && k !== current)
      .slice(0, MAX_SOLUTION_NEIGHBOURS);
  }
  return keys.map(toLink).filter(Boolean);
}
