import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { PACKAGES } from '../data/siteData';
import { scrollToSection } from '../lib/navigation';

const DEFAULT_TITLE = 'GoVenture — Adventure Starts with a Click.';

function resolveTitle(pathname) {
  if (pathname === '/' || pathname === '/quote') return DEFAULT_TITLE;
  if (pathname.startsWith('/packages/')) {
    const slug = pathname.split('/')[2];
    const pkg = PACKAGES.find((p) => p.slug === slug);
    return pkg ? `${pkg.title} — GoVenture` : 'Page Not Found — GoVenture';
  }
  if (pathname === '/privacy') return 'Privacy Policy — GoVenture';
  if (pathname === '/terms') return 'Terms of Service — GoVenture';
  return 'Page Not Found — GoVenture';
}

export default function ScrollManager() {
  const location = useLocation();
  const backgroundLocation = location.state?.backgroundLocation;
  const isModalRoute = location.pathname === '/quote' && Boolean(backgroundLocation);

  useEffect(() => {
    const effectivePath = isModalRoute ? backgroundLocation.pathname : location.pathname;
    document.title = resolveTitle(effectivePath);

    if (isModalRoute) return undefined;

    if (location.pathname === '/' && location.hash) {
      let cancelled = false;
      const raf = window.requestAnimationFrame(() => {
        window.setTimeout(() => {
          if (!cancelled) scrollToSection(location.hash, 'smooth');
        }, 60);
      });
      return () => {
        cancelled = true;
        window.cancelAnimationFrame(raf);
      };
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    return undefined;
  }, [location.pathname, location.hash, isModalRoute, backgroundLocation]);

  return null;
}
