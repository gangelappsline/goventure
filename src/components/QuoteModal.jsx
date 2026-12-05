import { useEffect, useRef } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import Icon from './Icon';
import QuoteWizard from './QuoteWizard';
import { EASE_SURFACE } from '../lib/motion';

export default function QuoteModal() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const panelRef = useRef(null);
  const closeRef = useRef(null);

  const params = {
    package: searchParams.get('package'),
    promo: searchParams.get('promo'),
    intent: searchParams.get('intent'),
    deposit: searchParams.get('deposit'),
  };

  const close = () => {
    const bg = location.state?.backgroundLocation;
    if (bg) {
      navigate(-1);
    } else {
      navigate('/', { replace: true });
    }
  };

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') close();
      if (event.key === 'Tab' && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll(
          'button:not([disabled]), a[href], input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      role="dialog"
      aria-modal="true"
      aria-label="GoVenture 1-click quote"
    >
      <motion.button
        type="button"
        aria-label="Close quote dialog"
        onClick={close}
        className="absolute inset-0 cursor-default bg-light-scrim/55 backdrop-blur-[3px]"
        tabIndex={-1}
      />

      <motion.div
        ref={panelRef}
        initial={{ opacity: 0, y: 48, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 32, scale: 0.97 }}
        transition={{ duration: 0.35, ease: EASE_SURFACE }}
        className="relative flex max-h-[94dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-xl border border-light-outline-variant bg-light-surface shadow-2xl sm:max-h-[90vh] sm:rounded-xl"
      >
        <div className="flex items-center justify-between gap-4 border-b border-light-outline-variant bg-light-surface px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <img
              src="/images/goventure-logo.png"
              alt="GoVenture"
              className="h-9 w-auto object-contain"
            />
            <div className="hidden flex-col border-l border-light-outline-variant pl-3 sm:flex">
              <span className="font-label text-label-md text-light-primary">1-Click Booking</span>
              <span className="font-body text-label-sm text-light-on-surface-variant">
                No hidden fees · Instant confirmation
              </span>
            </div>
          </div>
          <motion.button
            ref={closeRef}
            type="button"
            whileHover={{ rotate: 90, scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            onClick={close}
            aria-label="Close"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-light-on-surface-variant transition-colors hover:bg-light-surface-container hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <Icon name="close" size={22} />
          </motion.button>
        </div>

        <div data-quote-scroll className="overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">
          <QuoteWizard
            key={location.search}
            initialParams={params}
            onClose={close}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
