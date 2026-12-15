/**
 * Rileva se l'app gira dentro il contenitore nativo (iOS/Android).
 * Tutte le personalizzazioni "native-look" restano dietro questo controllo:
 * il sito web su desktop e su browser mobile non cambia.
 */
let cachedFromUrl = null;

export function isNativeApp() {
  if (typeof window === 'undefined') return false;
  // window.base44App va verificato a ogni chiamata: può comparire dopo il load
  if (window.base44App) return true;
  if (cachedFromUrl !== null) return cachedFromUrl;
  // Letto una sola volta: i link interni perdono il parametro
  cachedFromUrl = new URLSearchParams(window.location.search).get('base44_native') === '1';
  return cachedFromUrl;
}

/** Da chiamare una volta all'avvio, prima del render. */
export function initNativeApp() {
  if (!isNativeApp()) return;
  const root = document.documentElement;
  root.classList.add('native-app');
  // viewport-fit=cover solo nell'app: sul web il layout resta com'è
  const meta = document.querySelector('meta[name="viewport"]');
  if (meta) {
    meta.setAttribute('content', 'width=device-width, initial-scale=1.0, viewport-fit=cover');
  }
}