import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Cookie } from 'lucide-react';
import { getSavedConsent, saveConsent, pushConsentUpdate, OPEN_CONSENT_EVENT } from '@/lib/cookieConsent';

export default function CookieConsentBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const saved = getSavedConsent();
    if (saved) pushConsentUpdate(saved.accepted);
    else setOpen(true);

    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  const choose = (accepted) => {
    saveConsent(accepted);
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[9999] p-3 sm:p-5" role="dialog" aria-modal="false" aria-label="Informativa sui cookie">
      <div className="max-w-4xl mx-auto bg-[#161618] border border-[#C69C6D]/40 rounded-sm shadow-2xl p-4 sm:p-6">
        <div className="flex items-start gap-3">
          <Cookie size={20} className="text-[#C69C6D] shrink-0 mt-0.5" />
          <div className="flex-1">
            <h2 className="font-display text-base text-white tracking-widest mb-2">Cookie</h2>
            <p className="font-body text-xs sm:text-sm text-[#E5E5E5]/70 leading-relaxed">
              Usiamo solo cookie tecnici necessari al funzionamento del sito (accesso all'area riservata e preferenze di
              navigazione): nessun cookie di profilazione o di marketing. Puoi accettare o rifiutare i cookie non
              necessari, la scelta resta memorizzata. Dettagli nella{' '}
              <Link to="/cookie-policy" className="text-[#C69C6D] hover:text-white underline underline-offset-2">Cookie Policy</Link>.
            </p>
            <div className="flex flex-col sm:flex-row sm:justify-end gap-2 mt-4">
              <button onClick={() => choose(false)}
                className="px-5 py-2.5 border border-[#E5E5E5]/30 text-[#E5E5E5] font-body text-xs uppercase tracking-widest hover:border-[#C69C6D] hover:text-[#C69C6D] transition-all min-h-[44px]">
                Rifiuta
              </button>
              <button onClick={() => choose(true)}
                className="px-5 py-2.5 bg-[#C69C6D] text-[#0A0A0B] font-body text-xs uppercase tracking-widest font-bold hover:bg-[#D4AC7D] transition-all min-h-[44px]">
                Accetta
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}