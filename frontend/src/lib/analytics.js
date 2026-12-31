const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID;

let initialized = false;

// No-ops entirely when VITE_GA_MEASUREMENT_ID isn't set, so local/dev/CI
// builds never send real traffic to the production GA4 property.
export function initGA() {
  // navigator.webdriver: the build's prerender browser. Without this every
  // deploy would send a page view per page from GitHub, and the gtag
  // script tag would be saved into the prerendered HTML.
  if (!GA_ID || initialized || navigator.webdriver) return;
  initialized = true;

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args) {
    window.dataLayer.push(args);
  };
  window.gtag('js', new Date());
  // send_page_view: false — this is an SPA; the initial gtag.js load fires
  // before React Router exists, so page views are sent manually on every
  // route change via trackPageview() instead of relying on the default
  // once-per-load auto pageview.
  window.gtag('config', GA_ID, { send_page_view: false });

  // Email, WhatsApp and phone links are how most buyers make contact.
  // One listener for the whole site reports each click as a lead event.
  document.addEventListener('click', (e) => {
    const link = e.target.closest && e.target.closest('a[href]');
    if (!link) return;
    const href = link.getAttribute('href') || '';
    const method = href.startsWith('mailto:')
      ? 'email'
      : href.includes('wa.me/')
        ? 'whatsapp'
        : href.startsWith('tel:')
          ? 'phone'
          : null;
    if (method) trackEvent('contact_click', { method, page_path: window.location.pathname });
  });
}

/** Send a GA4 event; does nothing when analytics is off. */
export function trackEvent(name, params = {}) {
  if (!window.gtag) return;
  window.gtag('event', name, params);
}

export function trackPageview(path) {
  if (!window.gtag) return;
  window.gtag('event', 'page_view', { page_path: path });
}
