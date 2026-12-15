const STORAGE_KEY = 'ossidiana_cookie_consent';
export const OPEN_CONSENT_EVENT = 'ossidiana:open-cookie-consent';

/** Categorie: i necessari sono sempre attivi, le altre partono disattivate. */
export const DEFAULT_PREFERENCES = { necessary: true, analytics: false, marketing: false };

function normalize(raw) {
  if (!raw || typeof raw !== 'object') return null;
  // formato precedente (solo accetta/rifiuta tutto)
  if (typeof raw.accepted === 'boolean') {
    return { necessary: true, analytics: raw.accepted, marketing: raw.accepted };
  }
  if (typeof raw.analytics === 'boolean' && typeof raw.marketing === 'boolean') {
    return { necessary: true, analytics: raw.analytics, marketing: raw.marketing };
  }
  return null;
}

/** Scelta salvata dal visitatore, oppure null se non ha ancora scelto. */
export function getSavedConsent() {
  try {
    return normalize(JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null'));
  } catch {
    return null;
  }
}

/** Comunica la scelta granulare a Google Consent Mode v2 (tutte e quattro le chiavi). */
export function pushConsentUpdate(prefs) {
  window.dataLayer = window.dataLayer || [];
  const gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  gtag('consent', 'update', {
    analytics_storage: prefs.analytics ? 'granted' : 'denied',
    ad_storage: prefs.marketing ? 'granted' : 'denied',
    ad_user_data: prefs.marketing ? 'granted' : 'denied',
    ad_personalization: prefs.marketing ? 'granted' : 'denied',
  });
}

export function saveConsent(prefs) {
  const clean = { necessary: true, analytics: !!prefs.analytics, marketing: !!prefs.marketing };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...clean, date: new Date().toISOString() }));
  } catch {
    /* storage non disponibile: la scelta vale per questa visita */
  }
  pushConsentUpdate(clean);
  return clean;
}

/** Riapre il banner (link "Preferenze cookie" nel footer). */
export function openCookieConsent() {
  window.dispatchEvent(new Event(OPEN_CONSENT_EVENT));
}