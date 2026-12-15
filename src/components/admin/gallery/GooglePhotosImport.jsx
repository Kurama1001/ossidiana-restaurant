import { useState, useRef, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { ImagePlus, Loader2 } from 'lucide-react';

const MAX_POLLS = 100; // ~5 minuti

export default function GooglePhotosImport({ onImported }) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const pollRef = useRef(null);

  useEffect(() => () => clearInterval(pollRef.current), []);

  const runImport = async (sessionId) => {
    const res = await base44.functions.invoke('googlePhotosImport', { action: 'import_items', sessionId });
    const imported = res.data?.imported || 0;
    setMessage(imported === 1 ? '1 foto aggiunta alla galleria.' : `${imported} foto aggiunte alla galleria.`);
    onImported?.();
  };

  const handleStart = async () => {
    setBusy(true);
    setMessage('Apro Google Foto...');
    try {
      const res = await base44.functions.invoke('googlePhotosImport', { action: 'create_session' });
      const { sessionId, pickerUri } = res.data || {};
      if (!pickerUri) throw new Error(res.data?.error || 'Google Foto non ha risposto.');

      window.open(pickerUri, '_blank', 'width=1100,height=800');
      setMessage('Scegli le foto nella finestra Google Foto, poi conferma.');

      let polls = 0;
      pollRef.current = setInterval(async () => {
        polls += 1;
        if (polls > MAX_POLLS) {
          clearInterval(pollRef.current);
          setBusy(false);
          setMessage('Sessione scaduta: riprova l\'importazione.');
          return;
        }
        try {
          const poll = await base44.functions.invoke('googlePhotosImport', { action: 'poll_session', sessionId });
          if (poll.data?.ready) {
            clearInterval(pollRef.current);
            setMessage('Importazione in corso...');
            await runImport(sessionId);
            setBusy(false);
          }
        } catch (e) {
          clearInterval(pollRef.current);
          setBusy(false);
          setMessage(e.message || 'Errore durante l\'importazione.');
        }
      }, 3000);
    } catch (e) {
      setBusy(false);
      setMessage(e.message || 'Errore durante l\'apertura di Google Foto.');
    }
  };

  return (
    <div className="flex flex-col items-start gap-1">
      <button
        onClick={handleStart}
        disabled={busy}
        className={`flex items-center gap-2 px-5 py-2.5 text-sm font-body border rounded-sm transition-all ${
          busy
            ? 'opacity-50 pointer-events-none border-[#E5E5E5]/15 text-[#E5E5E5]/40'
            : 'border-[#C69C6D] text-[#C69C6D] hover:bg-[#C69C6D] hover:text-[#0A0A0B]'
        }`}
      >
        {busy ? <Loader2 size={14} className="animate-spin" /> : <ImagePlus size={14} />}
        {busy ? 'Importazione...' : 'Importa da Google Foto'}
      </button>
      {message && <p className="text-[11px] font-body text-[#E5E5E5]/40 max-w-[240px]">{message}</p>}
    </div>
  );
}