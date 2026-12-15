import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Globe, Instagram, Facebook, MessageCircle } from 'lucide-react';
import OrariList from '@/components/layout/OrariList';
import { openCookieConsent } from '@/lib/cookieConsent';

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0B] border-t border-[#C69C6D]/20 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-5 grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
        <div>
          <div className="mb-4">
            <img src="https://media.base44.com/images/public/6a047f37242becec83398e6f/cfc846ccb_Ossidiana_02_Negativo1.svg" alt="Ossidiana Restaurant" className="h-10 w-auto" />
          </div>
          <p className="text-[#E5E5E5]/60 text-sm font-body leading-relaxed">
            Un'esperienza gastronomica autentica, dove la tradizione incontra l'innovazione in un'atmosfera intima e raffinata.
          </p>
          <div className="flex gap-4 mt-5">
            <a href="https://www.instagram.com/ossidiana.ristorante/" target="_blank" rel="noopener noreferrer" className="text-[#C69C6D] hover:text-white transition-colors" aria-label="Instagram"><Instagram size={20} /></a>
            <a href="https://www.facebook.com/profile.php?id=61564406886866" target="_blank" rel="noopener noreferrer" className="text-[#C69C6D] hover:text-white transition-colors" aria-label="Facebook"><Facebook size={20} /></a>
            <a href="https://wa.me/393519612605" target="_blank" rel="noopener noreferrer" className="text-[#C69C6D] hover:text-white transition-colors" aria-label="WhatsApp"><MessageCircle size={20} /></a>
          </div>
        </div>

        <div>
          <h3 className="font-display text-lg text-[#C69C6D] tracking-widest mb-5">Orari</h3>
          <OrariList />
        </div>

        <div>
          <h3 className="font-display text-lg text-[#C69C6D] tracking-widest mb-5">Contatti</h3>
          <div className="space-y-3 text-sm font-body text-[#E5E5E5]/70">
            <div className="flex items-start gap-2"><MapPin size={14} className="text-[#C69C6D] mt-1 shrink-0" /><span>Via Aldo Moro 132, 00010 Gallicano nel Lazio (RM)</span></div>
            <a href="mailto:amministrazione@ossidianarestaurant.com" className="flex items-center gap-2 hover:text-[#C69C6D] transition-colors"><Mail size={14} className="text-[#C69C6D] shrink-0" /><span>amministrazione@ossidianarestaurant.com</span></a>
            <a href="tel:+390669340014" className="flex items-center gap-2 hover:text-[#C69C6D] transition-colors"><Phone size={14} className="text-[#C69C6D]" /><span>+39 0669340014</span></a>
            <a href="https://wa.me/393519612605" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-[#C69C6D] transition-colors"><MessageCircle size={14} className="text-[#C69C6D]" /><span>WhatsApp: +39 351 961 2605</span></a>
          </div>
          <div className="flex flex-col gap-2 mt-5">
            <Link to="/prenotazioni" className="text-sm text-[#C69C6D] hover:text-white transition-colors tracking-widest uppercase">Prenota un tavolo →</Link>
            <Link to="/ordini" className="text-sm text-[#C69C6D] hover:text-white transition-colors tracking-widest uppercase">Ordina da asporto →</Link>
          </div>
        </div>
      </div>

      {/* Dati aziendali */}
      <div className="max-w-7xl mx-auto px-5 pt-6 border-t border-[#C69C6D]/10">
        <div className="font-body text-[11px] text-[#E5E5E5]/40 leading-relaxed space-y-1">
          <p className="text-[#E5E5E5]/60">Ossidiana di Riccardo Beltramme e Jo Winder snc</p>
          <p>Sede legale: Via Aldo Moro 132 — 00010 Gallicano nel Lazio (RM)</p>
          <p>CF/PI 18469671004</p>
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <a href="mailto:amministrazione@ossidianarestaurant.com" className="inline-flex items-center gap-1.5 hover:text-[#C69C6D] transition-colors">
              <Mail size={11} className="text-[#C69C6D]/70" /> amministrazione@ossidianarestaurant.com
            </a>
            <span className="text-[#E5E5E5]/15">·</span>
            <a href="https://ossidianarestaurant.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-[#C69C6D] transition-colors">
              <Globe size={11} className="text-[#C69C6D]/70" /> www.ossidianarestaurant.com
            </a>
          </p>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-3 mt-5 pt-4 border-t border-[#C69C6D]/10">
          <p className="text-[#E5E5E5]/40 text-xs font-body text-center md:text-left">© {new Date().getFullYear()} Ossidiana di Riccardo Beltramme e Jo Winder snc — Tutti i diritti riservati.</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/cookie-policy" className="text-[#E5E5E5]/30 text-xs font-body hover:text-[#C69C6D] transition-colors">Cookie Policy</Link>
            <button onClick={openCookieConsent} className="text-[#E5E5E5]/30 text-xs font-body hover:text-[#C69C6D] transition-colors">Preferenze cookie</button>
            <Link to="/login" className="text-[#E5E5E5]/30 text-xs font-body hover:text-[#C69C6D] transition-colors">Area Admin</Link>
          </div>
        </div>
      </div>
    </footer>);

}