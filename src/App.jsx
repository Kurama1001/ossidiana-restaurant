import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import ProtectedRoute from '@/components/ProtectedRoute';
import Layout from '@/components/layout/Layout';
import ScrollToTop from '@/components/ScrollToTop';
import AnalyticsTracker from '@/components/AnalyticsTracker';
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import ForgotPassword from '@/pages/ForgotPassword';
import ResetPassword from '@/pages/ResetPassword';
import Home from '@/pages/Home';
import CookieConsentBanner from '@/components/CookieConsentBanner';
import { Suspense, lazy } from 'react';

// Caricamento su richiesta: la home resta immediata, il resto arriva solo quando serve
const Menu = lazy(() => import('@/pages/Menu'));
const Prenotazioni = lazy(() => import('@/pages/Prenotazioni'));
const Ordini = lazy(() => import('@/pages/Ordini'));
const CookiePolicy = lazy(() => import('@/pages/CookiePolicy'));
const Admin = lazy(() => import('@/pages/Admin'));
const Profilo = lazy(() => import('@/pages/Profilo'));
const Sala = lazy(() => import('@/pages/Sala'));
const Comanda = lazy(() => import('@/pages/Comanda'));
const Cucina = lazy(() => import('@/pages/Cucina'));
const Bar = lazy(() => import('@/pages/Bar'));
const Cassa = lazy(() => import('@/pages/Cassa'));
const StoricoComande = lazy(() => import('@/pages/StoricoComande'));
const MieiTurni = lazy(() => import('@/pages/MieiTurni'));

const PageFallback = () => (
  <div className="min-h-screen bg-[#0A0A0B] flex items-center justify-center">
    <div className="w-8 h-8 border-2 border-[#C69C6D]/30 border-t-[#C69C6D] rounded-full animate-spin"></div>
  </div>
);

const AuthenticatedApp = () => {
  // Le pagine pubbliche vengono mostrate subito: l'attesa dell'autenticazione
  // è gestita dai singoli percorsi protetti, senza bloccare il primo render.
  const { authError, navigateToLogin } = useAuth();

  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      navigateToLogin();
      return null;
    }
    // Per errori unknown o altri, procediamo comunque a mostrare l'app
  }

  return (
    <Suspense fallback={<PageFallback />}>
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route element={<Layout />}>
        {/* Pagine pubbliche */}
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/prenotazioni" element={<Prenotazioni />} />
        <Route path="/ordini" element={<Ordini />} />
        <Route path="/cookie-policy" element={<CookiePolicy />} />
        <Route path="/profilo" element={<Profilo />} />

        {/* Solo admin */}
        <Route element={<ProtectedRoute unauthenticatedElement={<Navigate to="/login" replace />} requiredRole="admin" />}>
          <Route path="/admin" element={<Admin />} />
          <Route path="/cassa" element={<Cassa />} />
          <Route path="/storico-comande" element={<StoricoComande />} />
        </Route>

        {/* Turni personali dello staff (cameriere, cucina o admin) */}
        <Route element={<ProtectedRoute unauthenticatedElement={<Navigate to="/login" replace />} allowedRoles={['cameriere', 'cucina', 'admin']} />}>
          <Route path="/turni" element={<MieiTurni />} />
        </Route>

        {/* Solo cucina (o admin) */}
        <Route element={<ProtectedRoute unauthenticatedElement={<Navigate to="/login" replace />} allowedRoles={['cucina', 'admin']} />}>
          <Route path="/cucina" element={<Cucina />} />
        </Route>

        {/* Solo cameriere (o admin) */}
        <Route element={<ProtectedRoute unauthenticatedElement={<Navigate to="/login" replace />} allowedRoles={['cameriere', 'admin']} />}>
          <Route path="/sala" element={<Sala />} />
          <Route path="/comanda/:ordineId" element={<Comanda />} />
        </Route>

        {/* Solo bar (o admin) */}
        <Route element={<ProtectedRoute unauthenticatedElement={<Navigate to="/login" replace />} allowedRoles={['bar', 'admin']} />}>
          <Route path="/bar" element={<Bar />} />
        </Route>
      </Route>
      <Route path="*" element={<PageNotFound />} />
    </Routes>
    </Suspense>
  );
};

function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <AnalyticsTracker />
          <ScrollToTop />
          <AuthenticatedApp />
          <CookieConsentBanner />
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App