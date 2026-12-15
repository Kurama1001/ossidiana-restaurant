import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import NativeTabBar, { showTabBarFor } from '@/components/native/NativeTabBar';
import { isNativeApp } from '@/lib/nativeApp';

export default function Layout() {
  const location = useLocation();
  const native = isNativeApp();
  const withTabBar = native && showTabBarFor(location.pathname);

  return (
    <div
      className="min-h-screen bg-[#0A0A0B] flex flex-col"
      style={withTabBar ? { paddingBottom: 'calc(80px + env(safe-area-inset-bottom, 0px))' } : undefined}
    >
      <a
        href="#contenuto"
        className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-[100] focus:rounded-sm focus:bg-[#C69C6D] focus:px-4 focus:py-2 focus:font-body focus:text-sm focus:font-semibold focus:text-[#0A0A0B]"
      >
        Salta al contenuto
      </a>
      <Navbar />
      <main id="contenuto" className="flex-1">
        {native ? (
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            <Outlet />
          </motion.div>
        ) : (
          <Outlet />
        )}
      </main>
      <Footer />
      {withTabBar && <NativeTabBar />}
    </div>
  );
}