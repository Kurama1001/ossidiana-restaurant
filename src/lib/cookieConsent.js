const STORAGE_KEY = 'ossidiana_cookie_consent';
export const OPEN_CONSENT_EVENT = 'ossidiana:open-cookie-consent';

/** Scelta salvata dal visitatore: { accepted: boolean } oppure null se non ha ancora scelto. */
export function getSavedConsent() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return typeof parsed?.accepted === 'boolean' ? parsed : null;
  } catch {
    return null;
  }
}

/** Comunica la scelta a Google Consent Mode v2 (tutte e quattro le chiavi). */
export function pushConsentUpdate(accepted) {
  window.dataLayer = window.dataLayer || [];
  const gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  const value = accepted ? 'granted' : 'denied';
  gtag('consent', 'update', {
    analytics_storage: value,
    ad_storage: value,
    ad_user_data: value,
    ad_personalization: value,
  });
}

export function saveConsent(accepted) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ accepted, date: new Date().toISOString() }));
  } catch {
    /* storage non disponibile: la scelta vale per questa visita */
  }
  pushConsentUpdate(accepted);
}

/** Riapre il banner (link "Preferenze cookie" nel footer). */
export function openCookieConsent() {
  window.dispatchEvent(new Event(OPEN_CONSENT_EVENT));
}