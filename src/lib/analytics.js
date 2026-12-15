// Eventi Google Analytics 4 (Google tag G-GJGB1TBELC, caricato in index.html).
// Le chiamate passano da gtag: restano in coda nel dataLayer finché la libreria non è pronta.

function gtag() {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(arguments);
}

/** Visualizzazione pagina per la navigazione interna dell'app (SPA). */
export function trackPageView(path, title) {
  gtag('event', 'page_view', {
    page_path: path,
    page_title: title || document.title,
    page_location: window.location.href,
  });
}

/** Evento personalizzato (es. prenotazione inviata, clic su "Prenota ora"). */
export function trackEvent(name, params = {}) {
  gtag('event', name, params);
}