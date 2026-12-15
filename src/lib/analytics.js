// Eventi inviati a Google Tag Manager (contenitore GTM-WDSRGQHP, caricato in index.html).
// I tag GA4 / Google Ads si configurano dentro Tag Manager: qui spingiamo solo gli eventi nel dataLayer.

function push(payload) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
}

/** Visualizzazione pagina per la navigazione interna dell'app (SPA). */
export function trackPageView(path, title) {
  push({
    event: 'page_view',
    page_path: path,
    page_title: title || document.title,
    page_location: window.location.href,
  });
}

/** Evento personalizzato (es. prenotazione inviata, clic su "Prenota ora"). */
export function trackEvent(name, params = {}) {
  push({ event: name, ...params });
}