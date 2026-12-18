import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { ChevronLeft, ChevronRight, Sun, Moon, Clock, CalendarDays, UtensilsCrossed, ChefHat } from 'lucide-react';

const p2 = (n) => String(n).padStart(2, '0');
const toIso = (d) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;

function oreTurno(t) {
  if (!t.ora_inizio || !t.ora_fine) return 0;
  const [h1, m1] = t.ora_inizio.split(':').map(Number);
  const [h2, m2] = t.ora_fine.split(':').map(Number);
  const diff = (h2 * 60 + m2) - (h1 * 60 + m1);
  return diff > 0 ? diff / 60 : 0;
}

function labelGiorno(iso) {
  const label = new Date(iso + 'T12:00:00').toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long' });
  return label.charAt(0).toUpperCase() + label.slice(1);
}

export default function MieiTurni() {
  const [mese, setMese] = useState(() => {
    const n = new Date();
    return new Date(n.getFullYear(), n.getMonth(), 1);
  });
  const [turni, setTurni] = useState([]);
  const [ruolo, setRuolo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errore, setErrore] = useState('');

  useEffect(() => {
    let attivo = true;
    setLoading(true);
    setErrore('');

    (async () => {
      const user = await base44.auth.me();
      if (!attivo) return;
      setRuolo(user?.role || null);
      const inizio = toIso(mese);
      const fine = toIso(new Date(mese.getFullYear(), mese.getMonth() + 1, 0));
      const res = await base44.entities.Turno.filter(
        { user_id: user.id, data: { $gte: inizio, $lte: fine } },
        'data',
        200
      );
      if (!attivo) return;
      setTurni(Array.isArray(res) ? res : (res?.items || []));
    })()
      .catch(() => { if (attivo) setErrore('Non è stato possibile caricare i tuoi turni.'); })
      .finally(() => { if (attivo) setLoading(false); });

    return () => { attivo = false; };
  }, [mese]);

  const oggi = toIso(new Date());
  const meseLabel = mese.toLocaleDateString('it-IT', { month: 'long', year: 'numeric' });
  const oreTotali = turni.reduce((s, t) => s + oreTurno(t), 0);

  const perGiorno = turni.reduce((acc, t) => {
    (acc[t.data] = acc[t.data] || []).push(t);
    return acc;
  }, {});
  const giorni = Object.keys(perGiorno).sort();

  const comandeLink = ruolo === 'cucina' ? { to: '/cucina', label: 'Cucina', icon: ChefHat } : { to: '/sala', label: 'Comande', icon: UtensilsCrossed };
  const IconaComande = comandeLink.icon;

  return (
    <div className="min-h-screen bg-[#0A0A0B] pt-28 pb-20 px-5">
      <div className="max-w-3xl mx-auto">
        {/* Intestazione */}
        <div className="flex items-start justify-between gap-4 flex-wrap mb-6">
          <div>
            <p className="font-body text-[#C69C6D] tracking-[0.35em] uppercase text-[10px] mb-2">Area staff</p>
            <h1 className="font-display text-3xl sm:text-4xl text-white tracking-widest flex items-center gap-3">
              <CalendarDays size={26} className="text-[#C69C6D]" /> I miei turni
            </h1>
            <p className="font-body text-[#E5E5E5]/45 text-sm mt-2">
              {loading ? 'Caricamento…' : `${turni.length} turni · ${oreTotali.toFixed(1).replace('.', ',')} ore nel mese`}
            </p>
          </div>
          <Link
            to={comandeLink.to}
            className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#C69C6D]/40 text-[#C69C6D] font-body text-xs uppercase tracking-widest rounded-sm hover:bg-[#C69C6D] hover:text-[#0A0A0B] transition-all"
          >
            <IconaComande size={15} /> {comandeLink.label}
          </Link>
        </div>

        {/* Selettore mese */}
        <div className="flex items-center justify-between border border-[#C69C6D]/20 bg-[#0d0d0f] rounded-sm px-3 py-2.5 mb-5">
          <button
            onClick={() => setMese(new Date(mese.getFullYear(), mese.getMonth() - 1, 1))}
            aria-label="Mese precedente"
            className="p-2 border border-[#E5E5E5]/15 text-[#E5E5E5]/50 hover:border-[#C69C6D]/40 hover:text-[#C69C6D] rounded-sm transition-all"
          >
            <ChevronLeft size={15} />
          </button>
          <span className="font-display text-lg text-[#C69C6D] tracking-widest capitalize">{meseLabel}</span>
          <button
            onClick={() => setMese(new Date(mese.getFullYear(), mese.getMonth() + 1, 1))}
            aria-label="Mese successivo"
            className="p-2 border border-[#E5E5E5]/15 text-[#E5E5E5]/50 hover:border-[#C69C6D]/40 hover:text-[#C69C6D] rounded-sm transition-all"
          >
            <ChevronRight size={15} />
          </button>
        </div>

        {errore && (
          <p className="font-body text-sm text-red-400 border border-red-500/30 bg-red-500/5 rounded-sm px-4 py-3 mb-5">{errore}</p>
        )}

        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-8 h-8 border-2 border-[#C69C6D]/30 border-t-[#C69C6D] rounded-full animate-spin" />
          </div>
        ) : giorni.length === 0 ? (
          <div className="border border-[#E5E5E5]/10 bg-[#161618] rounded-sm py-14 text-center">
            <CalendarDays size={28} className="text-[#E5E5E5]/20 mx-auto mb-3" />
            <p className="font-body text-sm text-[#E5E5E5]/45">Nessun turno assegnato in questo mese.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {giorni.map(iso => (
              <div
                key={iso}
                className={`border rounded-sm overflow-hidden ${iso === oggi ? 'border-[#C69C6D]/50 bg-[#C69C6D]/5' : 'border-[#E5E5E5]/10 bg-[#161618]'}`}
              >
                <div className="flex items-center justify-between px-4 py-2 border-b border-[#E5E5E5]/5">
                  <span className="font-body text-sm text-white font-medium">{labelGiorno(iso)}</span>
                  {iso === oggi && (
                    <span className="font-body text-[9px] uppercase tracking-widest text-[#C69C6D] border border-[#C69C6D]/40 rounded-sm px-1.5 py-0.5">
                      Oggi
                    </span>
                  )}
                </div>
                <div className="divide-y divide-[#E5E5E5]/5">
                  {perGiorno[iso].map(t => {
                    const pranzo = t.turno === 'pranzo';
                    const Icona = pranzo ? Sun : Moon;
                    return (
                      <div key={t.id} className="flex items-start gap-3 px-4 py-3">
                        <Icona size={15} className={`mt-0.5 shrink-0 ${pranzo ? 'text-yellow-400' : 'text-blue-400'}`} />
                        <div className="flex-1 min-w-0">
                          <p className={`font-body text-xs uppercase tracking-widest font-bold ${pranzo ? 'text-yellow-400' : 'text-blue-400'}`}>
                            {pranzo ? 'Pranzo' : 'Cena'}
                          </p>
                          {(t.ora_inizio || t.ora_fine) && (
                            <p className="font-body text-sm text-[#E5E5E5]/70 flex items-center gap-1.5 mt-0.5">
                              <Clock size={11} /> {t.ora_inizio || '?'}–{t.ora_fine || '?'}
                            </p>
                          )}
                          {t.note && <p className="font-body text-xs text-[#E5E5E5]/40 italic mt-1">{t.note}</p>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}