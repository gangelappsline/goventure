import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from 'motion/react';
import { NAV_LINKS } from '../data/siteData';
import { useActiveSection } from '../hooks/useActiveSection';
import { useSectionNavigation } from '../hooks/useSectionNavigation';
import { EASE_SURFACE, SPRING_NAV } from '../lib/motion';
import Icon from './Icon';
import MotionButton from './MotionButton';

const MotionLink = motion.create(Link);

export default function Navbar() {
  const location = useLocation();
  const backgroundLocation = location.state?.backgroundLocation;
  const effectivePath =
    location.pathname === '/quote' && backgroundLocation
      ? backgroundLocation.pathname
      : location.pathname;
  const isHome = effectivePath === '/';

  const activeSection = useActiveSection(NAV_LINKS.map((l) => l.id), isHome);
  const [hoveredId, setHoveredId] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { goToSection, openQuote } = useSectionNavigation();
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 12);
  });

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const handleNavClick = (event, hash) => {
    event.preventDefault();
    setMobileOpen(false);
    goToSection(hash);
  };

  const pillId = hoveredId ?? (activeSection !== 'hero' ? activeSection : null);

  return (
    <header
      className={`sticky top-0 z-40 border-b border-light-outline-variant transition-[background-color,box-shadow] duration-surface-enter ${
        scrolled || mobileOpen
          ? 'bg-light-surface/95 shadow-[0_8px_24px_-16px_rgba(11,28,48,0.2)] backdrop-blur-md'
          : 'bg-light-surface'
      }`}
    >
      <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-gutter-md px-4 py-gutter-md sm:px-gutter-lg">
        <motion.div
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          transition={SPRING_NAV}
          className="shrink-0"
        >
          <Link
            to="/#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            aria-label="GoVenture home"
            className="flex items-center gap-gutter-sm rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <motion.img
              src="/images/goventure-logo.png"
              alt="GoVenture — Adventure Starts with a Click."
              className="h-12 w-auto object-contain"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_SURFACE }}
            />
          </Link>
        </motion.div>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 lg:flex"
          onMouseLeave={() => setHoveredId(null)}
        >
          {NAV_LINKS.map((link) => {
            const isPillActive = pillId === link.id;
            const isCurrent = isHome && activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`/#${link.id}`}
                onClick={(e) => handleNavClick(e, link.hash)}
                onMouseEnter={() => setHoveredId(link.id)}
                onFocus={() => setHoveredId(link.id)}
                onBlur={() => setHoveredId(null)}
                aria-current={isCurrent ? 'location' : undefined}
                className={`relative rounded-full px-3.5 py-2 font-label text-label-md transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                  isPillActive
                    ? 'text-light-primary'
                    : 'text-light-on-surface-variant hover:text-light-primary'
                }`}
              >
                {isPillActive && (
                  <motion.span
                    layoutId="desktop-nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-light-surface-container"
                    transition={SPRING_NAV}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-sm">
          <MotionButton
            section="#packages"
            variant="orange"
            size="md"
            icon="flight_takeoff"
            iconSize={18}
            iconMotion="takeoff"
            className="hidden sm:inline-flex"
          >
            Click &amp; Take Off
          </MotionButton>

          {/* Mobile menu trigger */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-light-outline-variant bg-light-surface text-light-primary transition-colors hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary lg:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={mobileOpen ? 'close' : 'menu'}
                initial={{ rotate: -90, opacity: 0, scale: 0.7 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 90, opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.18, ease: EASE_SURFACE }}
                className="inline-flex"
              >
                <Icon name={mobileOpen ? 'close' : 'menu'} size={24} />
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Reading / scroll progress bar */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: progress }}
          className="absolute inset-x-0 bottom-[-1px] h-[2px] origin-left bg-gradient-to-r from-light-primary via-light-tertiary to-light-secondary"
        />
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: EASE_SURFACE }}
            className="overflow-hidden border-t border-light-outline-variant bg-light-surface lg:hidden"
          >
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.05, delayChildren: 0.06 } },
              }}
              className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-gutter-lg"
            >
              {NAV_LINKS.map((link) => {
                const isCurrent = isHome && activeSection === link.id;
                return (
                  <motion.div
                    key={link.id}
                    variants={{
                      hidden: { opacity: 0, x: -14 },
                      visible: { opacity: 1, x: 0, transition: { duration: 0.25, ease: EASE_SURFACE } },
                    }}
                  >
                    <a
                      href={`/#${link.id}`}
                      onClick={(e) => handleNavClick(e, link.hash)}
                      className={`flex items-center justify-between rounded-md px-4 py-3 font-label text-label-lg transition-colors ${
                        isCurrent
                          ? 'bg-light-surface-container text-light-primary'
                          : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-primary'
                      }`}
                    >
                      <span>{link.label}</span>
                      <Icon name="arrow_forward" size={18} />
                    </a>
                  </motion.div>
                );
              })}

              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  visible: { opacity: 1, y: 0 },
                }}
                className="mt-3 flex flex-col gap-3 border-t border-light-outline-variant pt-4"
              >
                <MotionButton
                  section="#packages"
                  variant="orange"
                  icon="flight_takeoff"
                  iconMotion="takeoff"
                  fullWidth
                  onClick={() => setMobileOpen(false)}
                >
                  Click &amp; Take Off
                </MotionButton>
                <MotionButton
                  variant="primary"
                  icon="ads_click"
                  iconMotion="click"
                  fullWidth
                  onClick={() => {
                    setMobileOpen(false);
                    openQuote({ intent: 'advice' });
                  }}
                >
                  Start my 1-click quote
                </MotionButton>
              </motion.div>
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
