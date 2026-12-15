import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout() {
  return (
    <div className="min-h-screen bg-[#0A0A0B] flex flex-col">
      <a
        href="#contenuto"
        className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-[100] focus:rounded-sm focus:bg-[#C69C6D] focus:px-4 focus:py-2 focus:font-body focus:text-sm focus:font-semibold focus:text-[#0A0A0B]"
      >
        Salta al contenuto
      </a>
      <Navbar />
      <main id="contenuto" className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}