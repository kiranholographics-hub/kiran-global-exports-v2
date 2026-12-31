import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { siteConfig } from '@/data/config';
import {
  DEFAULT_LOCALE,
  HREFLANG,
  localizedPageUrl,
  pageLocales,
} from '@/data/localeRoutes';
import { withTrailingSlash } from '@/lib/paths';

/* ═══════════════════════════════════════════════
   SEO — Client-side Meta Tag Manager
   Towels & Linen Luxury Brand
═══════════════════════════════════════════════ */

/* ── Helpers ───────────────────────────────────── */

/** Set or update a <meta> tag */
function setMeta(attr, key, content) {
  if (!content) return;
  let el = document.head.querySelector(
    `meta[${attr}="${CSS.escape(key)}"]`
  );
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', String(content));
}

/** Remove a <meta> tag if content is empty */
function removeMeta(attr, key) {
  const el = document.head.querySelector(
    `meta[${attr}="${CSS.escape(key)}"]`
  );
  el?.remove();
}

/** Set or update a <link> tag */
function setLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * Replace the page's hreflang alternates. Removed first on every route
 * change, so a page that is not translated never keeps the set left by the
 * last one that was.
 */
function setAlternates(alternates) {
  document.head
    .querySelectorAll('link[rel="alternate"][hreflang]')
    .forEach((el) => el.remove());
  alternates.forEach(({ hreflang, href }) => {
    const el = document.createElement('link');
    el.setAttribute('rel', 'alternate');
    el.setAttribute('hreflang', hreflang);
    el.setAttribute('href', href);
    document.head.appendChild(el);
  });
}

/** Set or update a JSON-LD <script> block */
function setJsonLd(id, data) {
  let el = document.head.querySelector(
    `script[data-seo-jsonld="${id}"]`
  );
  if (!el) {
    el = document.createElement('script');
    el.type = 'application/ld+json';
    el.dataset.seoJsonld = id;
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data, null, 0);
}

/** Remove a JSON-LD block */
function removeJsonLd(id) {
  document.head
    .querySelector(`script[data-seo-jsonld="${id}"]`)
    ?.remove();
}

/** Resolve absolute image URL */
function resolveImage(image) {
  if (!image) {
    return `${siteConfig.siteUrl}/images/hero/kiran-hero-poster.webp`;
  }
  try {
    return new URL(image, siteConfig.siteUrl).toString();
  } catch {
    return `${siteConfig.siteUrl}${image}`;
  }
}

/**
 * Whether a spec value is a real figure rather than a note standing in for
 * one. The catalogue says "Confirmed on quotation" where the mill has not
 * given a figure yet, and "Buyer specified" where there is no single
 * answer — the honest thing to show a buyer, and not a specification,
 * which is what this markup would present it as.
 */
function isRealSpec(value) {
  if (!value) return false;
  const text = String(value);
  // "Confirmed on quotation", "Buyer specified", "Specified per project":
  // honest answers for a buyer reading the page, and not specifications,
  // which is what this markup would present them as.
  return !/confirm|specifi/i.test(text);
}

/** A weight is only a weight if it states a number. */
function isRealWeight(value) {
  return isRealSpec(value) && /\d/.test(String(value));
}

/**
 * Google shows about 60 characters of a title. The " | Kiran Global
 * Exports" suffix is 23 of them, so on a long title it pushed the words
 * that say what the page is about (the country, the product) out of the
 * visible part. The brand is added only when the whole title still fits;
 * a long title keeps its own words and drops the suffix. A title that
 * already names the brand in its own words is left as it is.
 */
const TITLE_MAX = 60;
function withBrand(title, always = false) {
  const suffix = ` | ${siteConfig.brandName}`;
  const base = title.endsWith(suffix) ? title.slice(0, -suffix.length) : title;
  if (base.includes(siteConfig.brandName)) return base;
  return always || `${base}${suffix}`.length <= TITLE_MAX ? `${base}${suffix}` : base;
}

/** Truncate description to recommended length */
function truncate(str, max = 155) {
  if (!str || str.length <= max) return str;
  return `${str.slice(0, max - 1).trimEnd()}…`;
}

/* ═══════════════════════════════════════════════ */
/**
 * SEO — Per-route metadata manager for CSR SPA.
 *
 * Imperatively updates <head> on every route change:
 *  - <title>
 *  - meta description
 *  - canonical link
 *  - Open Graph tags
 *  - Twitter Card tags
 *  - robots directives
 *  - JSON-LD structured data
 *
 * Note: Crawlers that don't execute JS will only see
 * index.html's static tags. Add SSR/prerendering later
 * if full crawlability is required.
 *
 * Props:
 *  title       — page title (appended with brand name)
 *  description — meta description (auto-truncated to 155ch)
 *  image       — OG image path or URL
 *  noindex     — true: robots noindex, nofollow. 'follow': noindex, follow
 *                (the page stays out of search, its links still count)
 *  type        — OG type: 'website' | 'article' | 'product'
 *  product     — optional product data for Product schema
 *  article     — optional article data for Article schema
 *  faqs        — optional [{ q, a }] for FAQPage schema. Pass the same
 *                array the page already renders; a question Google finds
 *                only in the schema and not on the page is a structured-
 *                data violation, not a shortcut.
 *  canonicalPath — another page's path to name as canonical, for a page
 *                that duplicates it (see data/consolidatedUpdates.js)
 *  alwaysBrand — keep the brand suffix even on a title over 60 characters
 *  breadcrumbs — optional [{ label, href? }] in the same shape PageIntro
 *                takes, for BreadcrumbList schema. The last crumb is the
 *                current page and needs no href.
 */
export default function SEO({
  title,
  description,
  image,
  noindex  = false,
  type     = 'website',
  product,
  article,
  faqs,
  breadcrumbs,
  alwaysBrand = false,
  canonicalPath,
}) {
  const location = useLocation();
  const { i18n } = useTranslation();

  const OG_LOCALES = {
    en: 'en_US', es: 'es_ES', hi: 'hi_IN', ar: 'ar_AR', de: 'de_DE', ko: 'ko_KR', pt: 'pt_BR', ja: 'ja_JP',
  };
  const ogLocale = OG_LOCALES[i18n.language] || 'en_US';
  const htmlLang = i18n.language || DEFAULT_LOCALE;

  useEffect(() => {
    /* ── Core values ─────────────────────────── */
    const fullTitle    = title
      ? withBrand(title, alwaysBrand)
      : `${siteConfig.brandName} — Premium Towels & Linen`;

    const metaDesc     = truncate(description);
    // .htaccess 301-redirects every prerendered route to its trailing-slash
    // form (e.g. /export/usa-cotton-towel-supplier -> .../supplier/) to
    // keep one canonical URL per page — so the canonical tag has to match
    // that same form, or it names a URL that immediately redirects away
    // from itself.
    const pathWithSlash = location.pathname === '/'
      ? '/'
      : `${location.pathname.replace(/\/+$/, '')}/`;
    // location.pathname is without the language prefix (the router runs
    // under it as basename). A translated page is canonical in its own
    // language; any other page under a prefix is English copy in a
    // translated frame, so it points back at the English URL instead of
    // competing with it.
    const locales = pageLocales(location.pathname);
    const translated = locales.length > 1 && locales.includes(htmlLang);
    const canonicalUrl = canonicalPath
      ? `${siteConfig.siteUrl}${canonicalPath.replace(/\/+$/, '')}/`
      : translated
        ? localizedPageUrl(siteConfig.siteUrl, location.pathname, htmlLang)
        : `${siteConfig.siteUrl}${pathWithSlash}`;
    const absoluteImg  = resolveImage(image);

    /* ── Title ───────────────────────────────── */
    document.title = fullTitle;

    /* ── Description ─────────────────────────── */
    if (metaDesc) {
      setMeta('name', 'description', metaDesc);
    } else {
      removeMeta('name', 'description');
    }

    /* ── Canonical ───────────────────────────── */
    setLink('canonical', canonicalUrl);

    /* ── hreflang ────────────────────────────── */
    // Every language version of a translated page names all of them,
    // itself included, plus x-default for searchers in any other language.
    setAlternates(
      translated && !noindex
        ? [
            ...locales.map((code) => ({
              hreflang: HREFLANG[code],
              href: localizedPageUrl(siteConfig.siteUrl, location.pathname, code),
            })),
            {
              hreflang: 'x-default',
              href: localizedPageUrl(siteConfig.siteUrl, location.pathname, DEFAULT_LOCALE),
            },
          ]
        : []
    );

    /* ── Robots ──────────────────────────────── */
    setMeta(
      'name',
      'robots',
      noindex === 'follow'
        ? 'noindex, follow'
        : noindex
          ? 'noindex, nofollow'
          : 'index, follow, max-image-preview:large'
    );

    /* ── Open Graph ──────────────────────────── */
    setMeta('property', 'og:site_name',   siteConfig.brandName);
    setMeta('property', 'og:type',        type);
    setMeta('property', 'og:title',       fullTitle);
    setMeta('property', 'og:description', metaDesc);
    setMeta('property', 'og:url',         canonicalUrl);
    setMeta('property', 'og:image',       absoluteImg);
    setMeta('property', 'og:image:width',  '1200');
    setMeta('property', 'og:image:height', '630');
    setMeta('property', 'og:image:alt',    fullTitle);
    setMeta('property', 'og:locale',       ogLocale);

    /* ── Twitter Card ────────────────────────── */
    setMeta('name', 'twitter:card',        'summary_large_image');
    setMeta('name', 'twitter:title',       fullTitle);
    setMeta('name', 'twitter:description', metaDesc);
    setMeta('name', 'twitter:image',       absoluteImg);
    setMeta('name', 'twitter:image:alt',   fullTitle);
    if (siteConfig.twitterHandle) {
      setMeta('name', 'twitter:site', siteConfig.twitterHandle);
    }

    /* ── Extra SEO meta ──────────────────────── */
    setMeta('name', 'author',   siteConfig.brandName);
    setMeta('name', 'category', 'Textiles, Export, Manufacturing');

    /* ── JSON-LD: Organization ───────────────── */
    setJsonLd('organization', {
      '@context': 'https://schema.org',
      '@type':    'Organization',
      // Same @id as the static block in index.html, so Google reads the two
      // as one organisation instead of two competing ones.
      '@id':      `${siteConfig.siteUrl}/#organization`,
      name:       siteConfig.brandName,
      url:        siteConfig.siteUrl,
      // This is now the only Organization block: the static copy that sat in
      // index.html under the same @id has been removed (SEO audit).
      description: 'Exporter of cotton towels, bathrobes and hotel linen from India, working with partner mill V P Mundada in Solapur.',
      logo: {
        '@type': 'ImageObject',
        url:     `${siteConfig.siteUrl}/favicon.svg`,
      },
      contactPoint: {
        '@type':       'ContactPoint',
        telephone:     siteConfig.contact.phone,
        email:         siteConfig.contact.email,
        contactType:   'Sales',
        availableLanguage: ['English', 'Spanish', 'Hindi', 'Arabic', 'German', 'Korean', 'Portuguese', 'Japanese'],
        areaServed:    'Worldwide',
      },
      telephone:  siteConfig.contact.phone,
      email:      siteConfig.contact.email,
      address: {
        '@type': 'PostalAddress',
        ...siteConfig.contact.postalAddress,
      },
      hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.contact.address)}`,
      areaServed: 'Worldwide',
      // The company's own profiles, once they are filled in config.js. The
      // field is `social`; this used to read a `socials` that does not
      // exist, so it was always empty.
      sameAs: Object.values(siteConfig.social || {}).filter(Boolean),
    });

    /* ── JSON-LD: WebSite ────────────────────── */
    setJsonLd('website', {
      '@context': 'https://schema.org',
      '@type':    'WebSite',
      name:       siteConfig.brandName,
      url:        siteConfig.siteUrl,
      description: 'Cotton towels, bathrobes and hotel linen supplied to importers and distributors worldwide. Made at our partner mill in Solapur since 1972.',
      potentialAction: {
        '@type':       'SearchAction',
        target:        `${siteConfig.siteUrl}/collections?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    });

    /* ── JSON-LD: WebPage ────────────────────── */
    setJsonLd('webpage', {
      '@context':   'https://schema.org',
      '@type':      'WebPage',
      name:         fullTitle,
      description:  metaDesc,
      url:          canonicalUrl,
      inLanguage:   htmlLang,
      isPartOf: {
        '@type': 'WebSite',
        url:     siteConfig.siteUrl,
      },
    });

    /* ── JSON-LD: FAQPage (optional) ─────────── */
    // Every FAQ on this site is already written as a real question with a
    // self-contained answer, which is exactly what this markup wants —
    // it just makes the pairs machine-readable so they can win the
    // expandable FAQ result instead of being read as body prose.
    if (faqs?.length) {
      setJsonLd('faq', {
        '@context': 'https://schema.org',
        '@type':    'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name:    f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      });
    } else {
      removeJsonLd('faq');
    }

    /* ── JSON-LD: BreadcrumbList (optional) ──── */
    // Gives the search result the Home › Export › United States trail
    // instead of the bare URL, and tells Google how these pages nest —
    // which a flat /export/<slug> path does not say on its own.
    if (breadcrumbs?.length) {
      setJsonLd('breadcrumbs', {
        '@context': 'https://schema.org',
        '@type':    'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, i) => ({
          '@type':  'ListItem',
          position: i + 1,
          name:     crumb.label,
          // The current page is the last crumb and links nowhere, so it
          // carries no item — that is what the spec expects, not the
          // canonical URL repeated.
          ...(crumb.href
            ? { item: new URL(withTrailingSlash(crumb.href), siteConfig.siteUrl).toString() }
            : {}),
        })),
      });
    } else {
      removeJsonLd('breadcrumbs');
    }

    /* ── JSON-LD: Product (optional) ─────────── */
    if (product) {
      setJsonLd('product', {
        '@context':   'https://schema.org',
        '@type':      'Product',
        name:         product.name,
        description:  product.shortDescription || metaDesc,
        image:        absoluteImg,
        brand: {
          '@type': 'Brand',
          name:    siteConfig.brandName,
        },
        // No 'offers': prices are by quotation, and an Offer without a price
        // is an error in Google's product report (SEO audit, 30 Dec 2026).
        ...(isRealSpec(product.material) && { material: product.material }),
        // The catalogue already writes gsm as "400 GSM", so appending the
        // unit again gave "400 GSM GSM".
        ...(isRealWeight(product.gsm) && {
          weight: /gsm/i.test(product.gsm) ? product.gsm : `${product.gsm} GSM`,
        }),
      });
    } else {
      removeJsonLd('product');
    }

    /* ── JSON-LD: Article (optional) ─────────── */
    if (article) {
      setJsonLd('article', {
        '@context':        'https://schema.org',
        '@type':           'Article',
        headline:          fullTitle,
        description:       metaDesc,
        image:             absoluteImg,
        author: {
          '@type': 'Organization',
          name:    siteConfig.brandName,
        },
        publisher: {
          '@type': 'Organization',
          name:    siteConfig.brandName,
          logo: {
            '@type': 'ImageObject',
            url:     `${siteConfig.siteUrl}/favicon.svg`,
          },
        },
        // The person who answers for the guide. 'accountablePerson' rather
        // than 'author': the guide is published under the company's name and
        // this says who is responsible for it, which is what is true.
        accountablePerson: {
          '@type':  'Person',
          name:     siteConfig.contact.person,
          jobTitle: siteConfig.contact.personTitle,
          worksFor: { '@id': `${siteConfig.siteUrl}/#organization` },
        },
        datePublished: article.datePublished,
        dateModified:  article.dateModified || article.datePublished,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id':   canonicalUrl,
        },
      });
    } else {
      removeJsonLd('article');
    }

  }, [title, description, image, noindex, type, product, article, faqs, breadcrumbs, location.pathname, i18n.language, alwaysBrand, canonicalPath]);

  return null;
}