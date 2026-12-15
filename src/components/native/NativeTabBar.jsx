import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Home, UtensilsCrossed, ShoppingBag, CalendarDays, User } from 'lucide-react';

const TABS = [
  { key: 'home', root: '/', label: 'Home', icon: Home },
  { key: 'menu', root: '/menu', label: 'Menu', icon: UtensilsCrossed },
  { key: 'ordini', root: '/ordini', label: 'Asporto', icon: ShoppingBag },
  { key: 'prenotazioni', root: '/prenotazioni', label: 'Prenota', icon: CalendarDays },
  { key: 'profilo', root: '/profilo', label: 'Profilo', icon: User },
];

/** Memoria dell'ultimo percorso visitato per ogni tab (stack indipendente). */
const lastPathByTab = {};

/** La barra compare solo nelle destinazioni pubbliche. */
export function showTabBarFor(pathname) {
  return TABS.some(t => (t.root === '/' ? pathname === '/' : pathname === t.root || pathname.startsWith(`${t.root}/`)));
}

export default function NativeTabBar() {
  const location = useLocation();
  const navigate = useNavigate();

  const activeTab = TABS.find(t =>
    t.root === '/' ? location.pathname === '/' : location.pathname === t.root || location.pathname.startsWith(`${t.root}/`)
  );

  useEffect(() => {
    if (activeTab) lastPathByTab[activeTab.key] = location.pathname;
  }, [location.pathname, activeTab]);

  const handleTab = (tab) => {
    // Ri-tocco della tab attiva: torna alla radice della tab
    if (activeTab?.key === tab.key) {
      navigate(tab.root);
      return;
    }
    // Altrimenti ripristina l'ultima schermata di quella tab
    navigate(lastPathByTab[tab.key] || tab.root);
  };

  return (
    <nav
      aria-label="Navigazione principale dell'app"
      className="fixed left-3 right-3 z-40 rounded-2xl border border-[#C69C6D]/25 bg-[#111113]/95 backdrop-blur-md shadow-2xl"
      style={{
        bottom: '8px',
        paddingBottom: 'max(10px, calc(env(safe-area-inset-bottom, 0px) - 8px))',
      }}
    >
      <div className="flex items-stretch justify-around px-1 pt-2">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab?.key === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => handleTab(tab)}
              aria-label={tab.label}
              aria-current={active ? 'page' : undefined}
              className={`flex min-w-[56px] min-h-[44px] flex-1 flex-col items-center justify-center gap-1 rounded-xl px-1 py-1.5 font-body text-[11px] tracking-wide transition-colors ${
                active ? 'text-[#C69C6D]' : 'text-[#E5E5E5]/65'
              }`}
            >
              <Icon size={20} aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}