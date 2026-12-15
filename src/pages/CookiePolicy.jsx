import { Link } from 'react-router-dom';
import { Cookie, Mail, ArrowLeft, SlidersHorizontal } from 'lucide-react';
import { openCookieConsent } from '@/lib/cookieConsent';

const TITOLARE = {
  ragione: 'Ossidiana di Riccardo Beltramme e Jo Winder snc',
  sede: 'Via Aldo Moro 132 — 00010 Gallicano nel Lazio (RM)',
  piva: 'CF/PI 18469671004',
  email: 'amministrazione@ossidianarestaurant.com',
  sito: 'ossidianarestaurant.com',
};

function Sezione({ titolo, children }) {
  return (
    <section className="mb-10">
      <h2 className="font-display text-xl text-[#C69C6D] tracking-wide mb-3">{titolo}</h2>
      <div className="font-body text-sm text-[#E5E5E5]/70 leading-relaxed space-y-3">{children}</div>
    </section>
  );
}

export default function CookiePolicy() {
  return (
    <div className="bg-[#0A0A0B] min-h-screen pt-28 pb-20">
      <div className="max-w-3xl mx-auto px-5">
        <Link to="/" className="inline-flex items-center gap-2 font-body text-xs uppercase tracking-widest text-[#C69C6D] hover:text-white transition-colors mb-8">
          <ArrowLeft size={14} /> Torna alla home
        </Link>

        <div className="flex items-center gap-3 mb-3">
          <Cookie size={22} className="text-[#C69C6D]" />
          <h1 className="font-display text-3xl md:text-4xl text-white tracking-widest">Cookie Policy</h1>
        </div>
        <p className="font-body text-xs text-[#E5E5E5]/40 mb-10">Ultimo aggiornamento: 15 dicembre 2026</p>

        <Sezione titolo="1. Titolare del trattamento">
          <p>
            Il titolare del trattamento dei dati personali raccolti tramite questo sito è <strong className="text-[#E5E5E5]">{TITOLARE.ragione}</strong>,
            con sede legale in {TITOLARE.sede}, {TITOLARE.piva}.
          </p>
          <p>
            Per qualsiasi informazione relativa ai cookie e al trattamento dei dati personali è possibile scrivere a{' '}
            <a href={`mailto:${TITOLARE.email}`} className="text-[#C69C6D] hover:text-white transition-colors">{TITOLARE.email}</a>.
          </p>
        </Sezione>

        <Sezione titolo="2. Cosa sono i cookie">
          <p>
            I cookie sono piccoli file di testo che i siti visitati inviano al browser dell'utente, dove vengono memorizzati
            per essere poi ritrasmessi agli stessi siti alla visita successiva. Insieme ai cookie, il sito può utilizzare
            tecnologie analoghe, come la memoria locale del browser (localStorage), che consentono di conservare
            informazioni sul dispositivo dell'utente.
          </p>
          <p>
            I cookie possono essere <strong className="text-[#E5E5E5]">tecnici</strong>, quando sono necessari al corretto
            funzionamento del sito, oppure <strong className="text-[#E5E5E5]">di profilazione</strong>, quando sono utilizzati
            per tracciare il comportamento dell'utente e proporre contenuti o pubblicità personalizzati.
          </p>
        </Sezione>

        <Sezione titolo="3. Cookie utilizzati su questo sito">
          <p>
            Questo sito utilizza <strong className="text-[#E5E5E5]">cookie tecnici e strumenti di memorizzazione
            locale necessari al funzionamento del servizio</strong> e, solo previo consenso dell'utente, cookie
            analitici di Google Analytics (Google Ireland Limited) per misurare in forma aggregata le visite e le
            pagine più consultate. Non sono utilizzati cookie di profilazione o pubblicitari.
          </p>
          <div className="overflow-x-auto mt-4">
            <table className="w-full text-left text-sm border border-[#C69C6D]/15">
              <thead>
                <tr className="bg-[#161618] text-[#E5E5E5]/60">
                  <th className="px-3 py-2 font-medium">Tipologia</th>
                  <th className="px-3 py-2 font-medium">Finalità</th>
                  <th className="px-3 py-2 font-medium">Durata</th>
                </tr>
              </thead>
              <tbody className="text-[#E5E5E5]/60">
                <tr className="border-t border-[#C69C6D]/10">
                  <td className="px-3 py-2">Cookie di sessione (tecnico)</td>
                  <td className="px-3 py-2">Mantenere attiva la sessione di accesso all'area riservata dello staff (prenotazioni, comande, gestione).</td>
                  <td className="px-3 py-2">Fino alla chiusura della sessione</td>
                </tr>
                <tr className="border-t border-[#C69C6D]/10">
                  <td className="px-3 py-2">Memoria locale (tecnico)</td>
                  <td className="px-3 py-2">Ricordare le preferenze dell'utente e la scelta espressa sui cookie, così da non ripresentare il banner a ogni visita.</td>
                  <td className="px-3 py-2">Fino alla cancellazione manuale</td>
                </tr>
                <tr className="border-t border-[#C69C6D]/10">
                  <td className="px-3 py-2">Cookie analitici (Google Analytics, opzionali)</td>
                  <td className="px-3 py-2">Misurare in forma aggregata il numero di visite, le pagine consultate e le prenotazioni inviate, per migliorare il sito. Installati solo dopo il consenso.</td>
                  <td className="px-3 py-2">Fino a 24 mesi</td>
                </tr>
                <tr className="border-t border-[#C69C6D]/10">
                  <td className="px-3 py-2">Cookie di profilazione e marketing</td>
                  <td className="px-3 py-2">Non utilizzati.</td>
                  <td className="px-3 py-2">—</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#E5E5E5]/40">
            I cookie tecnici non richiedono il consenso preventivo dell'utente, in quanto indispensabili per erogare il
            servizio richiesto.
          </p>
        </Sezione>

        <Sezione titolo="4. Collegamenti a siti e servizi esterni">
          <p>
            Il sito contiene collegamenti a profili social e a servizi di messaggistica esterni (Instagram, Facebook,
            WhatsApp). Tali collegamenti si aprono su siti gestiti da terze parti, che applicano le proprie informative
            e politiche sui cookie: la consultazione di quei siti avviene al di fuori del controllo del titolare.
          </p>
        </Sezione>

        <Sezione titolo="5. Come gestire o disattivare i cookie">
          <p>
            L'utente può gestire, limitare o disattivare i cookie direttamente dalle impostazioni del proprio browser.
            Di seguito i riferimenti alle guide dei browser più diffusi:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Google Chrome — Impostazioni › Privacy e sicurezza › Cookie e altri dati dei siti</li>
            <li>Mozilla Firefox — Impostazioni › Privacy e sicurezza › Cookie e dati dei siti web</li>
            <li>Apple Safari — Impostazioni › Privacy › Gestisci dati dei siti web</li>
            <li>Microsoft Edge — Impostazioni › Cookie e autorizzazioni del sito</li>
          </ul>
          <p>
            È inoltre possibile navigare in modalità anonima o eliminare i cookie già memorizzati tramite la cronologia
            del browser.
          </p>
          <p>
            Il banner mostrato alla prima visita permette di accettare tutti i cookie, rifiutarli tutti oppure scegliere
            singolarmente le categorie (tecnici, analitici, di marketing). La scelta viene memorizzata sul dispositivo e
            può essere modificata in qualsiasi momento cliccando su{' '}
            <strong className="text-[#E5E5E5]">“Preferenze cookie”</strong> in fondo a ogni pagina del sito. I cookie
            analitici di Google Analytics restano disattivati finché non li accetti; i cookie di marketing non sono
            utilizzati.
          </p>
          <button onClick={openCookieConsent}
            className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#C69C6D]/40 text-[#C69C6D] font-body text-xs uppercase tracking-widest hover:bg-[#C69C6D]/10 transition-colors min-h-[44px]">
            <SlidersHorizontal size={14} /> Gestisci preferenze cookie
          </button>
        </Sezione>

        <Sezione titolo="6. Conseguenze della disattivazione">
          <p>
            La disattivazione dei cookie tecnici può compromettere alcune funzionalità del sito: in particolare non sarà
            possibile accedere all'area riservata dello staff né mantenere le preferenze impostate durante la navigazione.
            La consultazione delle pagine pubbliche (menu, prenotazioni, ordini da asporto) resta comunque possibile.
          </p>
        </Sezione>

        <Sezione titolo="7. Diritti dell'interessato">
          <p>
            In qualità di interessato, l'utente può esercitare in qualsiasi momento i diritti previsti dagli articoli
            15-22 del Regolamento (UE) 2016/679 (GDPR), tra cui l'accesso ai propri dati, la rettifica, la cancellazione,
            la limitazione e l'opposizione al trattamento, inviando una richiesta a{' '}
            <a href={`mailto:${TITOLARE.email}`} className="text-[#C69C6D] hover:text-white transition-colors">{TITOLARE.email}</a>.
          </p>
          <p>
            Qualora ritenga che il trattamento dei propri dati personali avvenga in violazione della normativa vigente,
            l'utente ha il diritto di proporre reclamo all'Autorità Garante per la protezione dei dati personali
            (www.garanteprivacy.it).
          </p>
        </Sezione>

        <Sezione titolo="8. Modifiche a questa informativa">
          <p>
            Il titolare si riserva di aggiornare la presente Cookie Policy per adeguarla a modifiche normative o a
            variazioni dei servizi offerti dal sito. La versione pubblicata su questa pagina è sempre quella vigente.
          </p>
        </Sezione>

        <div className="mt-12 pt-6 border-t border-[#C69C6D]/15">
          <a href={`mailto:${TITOLARE.email}`} className="inline-flex items-center gap-2 font-body text-sm text-[#C69C6D] hover:text-white transition-colors">
            <Mail size={15} /> {TITOLARE.email}
          </a>
          <p className="font-body text-xs text-[#E5E5E5]/30 mt-3">
            {TITOLARE.ragione} · {TITOLARE.sede} · {TITOLARE.piva} · {TITOLARE.sito}
          </p>
        </div>
      </div>
    </div>
  );
}