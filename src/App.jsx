import { lazy, Suspense } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Route, Routes, useLocation } from 'react-router-dom';
import BackToTop from './components/BackToTop';
import Footer from './components/Footer';
import Icon from './components/Icon';
import Navbar from './components/Navbar';
import ScrollManager from './components/ScrollManager';
import LandingPage from './pages/LandingPage';
import { pageTransition } from './lib/motion';

const PackageDetailPage = lazy(() => import('./pages/PackageDetailPage'));
const LegalPage = lazy(() => import('./pages/LegalPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
const QuoteModal = lazy(() => import('./components/QuoteModal'));

function RouteFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center bg-light-surface">
      <span className="inline-flex animate-spin text-light-primary" aria-label="Loading">
        <Icon name="progress_activity" size={32} />
      </span>
    </div>
  );
}

export default function App() {
  const location = useLocation();
  const backgroundLocation = location.state?.backgroundLocation;
  const isModalQuote = location.pathname === '/quote' && Boolean(backgroundLocation);
  const routedLocation = isModalQuote ? backgroundLocation : location;

  return (
    <div className="flex min-h-screen flex-col bg-light-surface">
      <ScrollManager />
      <Navbar />

      <main className="flex-1">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={routedLocation.pathname}
            variants={pageTransition}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <Suspense fallback={<RouteFallback />}>
              <Routes location={routedLocation}>
                <Route path="/" element={<LandingPage />} />
                <Route path="/packages/:slug" element={<PackageDetailPage />} />
                <Route path="/privacy" element={<LegalPage type="privacy" />} />
                <Route path="/terms" element={<LegalPage type="terms" />} />
                {/* Direct visit / refresh on /quote renders landing behind the modal */}
                <Route
                  path="/quote"
                  element={
                    <>
                      <LandingPage />
                      <QuoteModal />
                    </>
                  }
                />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
      <BackToTop />

      <AnimatePresence>
        {isModalQuote && (
          <Suspense fallback={null}>
            <QuoteModal key="quote-modal-overlay" />
          </Suspense>
        )}
      </AnimatePresence>
    </div>
  );
}
