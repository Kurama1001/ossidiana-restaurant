// Google Analytics 4 (gtag.js) con Google Consent Mode v2.
// Inserire qui l'ID misurazione (es. "G-XXXXXXXXXX") da analytics.google.com → Amministrazione → Flussi di dati.
export const GA_MEASUREMENT_ID = '';

let initialized = false;

function ensureGtag() {
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = function () { window.dataLayer.push(arguments); };
  }
  return window.gtag;
}

/** Carica gtag.js una sola volta, con consenso di default negato finché il visitatore non sceglie. */
export function initAnalytics() {
  if (initialized || !GA_MEASUREMENT_ID || typeof window === 'undefined') return;
  initialized = true;

  const gtag = ensureGtag();
  gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  gtag('js', new Date());
  gtag('config', GA_MEASUREMENT_ID, { send_page_view: false });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);
}

/** Visualizzazione pagina (necessaria perché l'app è una SPA). */
export function trackPageView(path, title) {
  if (!GA_MEASUREMENT_ID || typeof window === 'undefined') return;
  const gtag = ensureGtag();
  gtag('event', 'page_view', {
    page_path: path,
    page_title: title || document.title,
    page_location: window.location.href,
  });
}

/** Evento personalizzato (es. prenotazione inviata). */
export function trackEvent(name, params = {}) {
  if (!GA_MEASUREMENT_ID || typeof window === 'undefined') return;
  const gtag = ensureGtag();
  gtag('event', name, params);
}