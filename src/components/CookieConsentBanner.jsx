import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Cookie, SlidersHorizontal } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { DEFAULT_PREFERENCES, getSavedConsent, saveConsent, pushConsentUpdate, OPEN_CONSENT_EVENT } from '@/lib/cookieConsent';
import { isNativeApp } from '@/lib/nativeApp';

const CATEGORIES = [
  {
    key: 'necessary',
    label: 'Cookie tecnici necessari',
    desc: "Indispensabili al funzionamento del sito: accesso all'area riservata, sessione di navigazione e scelta salvata sui cookie. Non disattivabili.",
    locked: true,
  },
  {
    key: 'analytics',
    label: 'Cookie analitici',
    desc: 'Statistiche aggregate sulle visite e sulle pagine più consultate, tramite Google Analytics. Vengono attivati solo se li accetti.',
    locked: false,
  },
  {
    key: 'marketing',
    label: 'Cookie di marketing',
    desc: 'Profilazione e pubblicità personalizzata (es. remarketing sui social). Al momento non ne installiamo: la tua scelta resta memorizzata.',
    locked: false,
  },
];

export default function CookieConsentBanner() {
  const [open, setOpen] = useState(false);
  const [showPrefs, setShowPrefs] = useState(false);
  const [prefs, setPrefs] = useState(DEFAULT_PREFERENCES);

  useEffect(() => {
    const saved = getSavedConsent();
    if (saved) {
      pushConsentUpdate(saved);
      setPrefs(saved);
    } else {
      setOpen(true);
    }

    const reopen = () => {
      setPrefs(getSavedConsent() || DEFAULT_PREFERENCES);
      setShowPrefs(true);
      setOpen(true);
    };
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  const commit = (next) => {
    saveConsent(next);
    setPrefs(next);
    setOpen(false);
    setShowPrefs(false);
  };

  const acceptAll = () => commit({ necessary: true, analytics: true, marketing: true });
  const rejectAll = () => commit({ necessary: true, analytics: false, marketing: false });

  if (!open) return null;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-[9999] p-3 sm:p-5"
      role="dialog"
      aria-modal="false"
      aria-label="Informativa sui cookie"
      style={isNativeApp() ? { paddingBottom: 'max(12px, env(safe-area-inset-bottom))' } : undefined}
    >
      <div className="max-w-4xl mx-auto bg-[#161618] border border-[#C69C6D]/40 rounded-sm shadow-2xl p-4 sm:p-6 max-h-[85vh] overflow-y-auto">
        <div className="flex items-start gap-3">
          <Cookie size={20} className="text-[#C69C6D] shrink-0 mt-0.5" />
          <div className="flex-1">
            <h2 className="font-display text-base text-white tracking-widest mb-2">Cookie</h2>
            <p className="font-body text-xs sm:text-sm text-[#E5E5E5]/70 leading-relaxed">
              Usiamo cookie tecnici necessari al funzionamento del sito. Puoi accettare tutti i cookie, rifiutarli tutti
              oppure scegliere categoria per categoria: la tua scelta resta memorizzata e la puoi cambiare quando vuoi.
              Dettagli nella{' '}
              <Link to="/cookie-policy" className="text-[#C69C6D] hover:text-white underline underline-offset-2">Cookie Policy</Link>.
            </p>

            {showPrefs && (
              <div className="mt-4 divide-y divide-[#E5E5E5]/10 border border-[#E5E5E5]/10 rounded-sm">
                {CATEGORIES.map(cat => (
                  <div key={cat.key} className="flex items-start gap-3 p-3">
                    <Switch
                      checked={cat.locked ? true : !!prefs[cat.key]}
                      disabled={cat.locked}
                      onCheckedChange={(v) => setPrefs(p => ({ ...p, [cat.key]: v }))}
                      className="mt-0.5 data-[state=checked]:bg-[#C69C6D]"
                      aria-label={cat.label}
                    />
                    <div className="flex-1">
                      <p className="font-body text-sm text-white font-semibold">
                        {cat.label}
                        {cat.locked && <span className="ml-2 text-[10px] uppercase tracking-widest text-[#C69C6D]">sempre attivi</span>}
                      </p>
                      <p className="font-body text-xs text-[#E5E5E5]/50 leading-relaxed mt-0.5">{cat.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:justify-end gap-2 mt-4">
              {showPrefs ? (
                <>
                  <button onClick={rejectAll}
                    className="px-5 py-2.5 border border-[#E5E5E5]/30 text-[#E5E5E5] font-body text-xs uppercase tracking-widest hover:border-[#C69C6D] hover:text-[#C69C6D] transition-all min-h-[44px]">
                    Rifiuta tutti
                  </button>
                  <button onClick={() => commit(prefs)}
                    className="px-5 py-2.5 bg-[#C69C6D] text-[#0A0A0B] font-body text-xs uppercase tracking-widest font-bold hover:bg-[#D4AC7D] transition-all min-h-[44px]">
                    Salva preferenze
                  </button>
                </>
              ) : (
                <>
                  <button onClick={rejectAll}
                    className="px-5 py-2.5 border border-[#E5E5E5]/30 text-[#E5E5E5] font-body text-xs uppercase tracking-widest hover:border-[#C69C6D] hover:text-[#C69C6D] transition-all min-h-[44px]">
                    Rifiuta tutti
                  </button>
                  <button onClick={() => setShowPrefs(true)}
                    className="px-5 py-2.5 border border-[#E5E5E5]/30 text-[#E5E5E5] font-body text-xs uppercase tracking-widest hover:border-[#C69C6D] hover:text-[#C69C6D] transition-all min-h-[44px] flex items-center justify-center gap-2">
                    <SlidersHorizontal size={14} /> Preferenze
                  </button>
                  <button onClick={acceptAll}
                    className="px-5 py-2.5 bg-[#C69C6D] text-[#0A0A0B] font-body text-xs uppercase tracking-widest font-bold hover:bg-[#D4AC7D] transition-all min-h-[44px]">
                    Accetta tutti
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}