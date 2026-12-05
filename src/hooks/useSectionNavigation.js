import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { scrollToSection } from '../lib/navigation';

export function useSectionNavigation() {
  const navigate = useNavigate();
  const location = useLocation();

  const goToSection = useCallback(
    (hash) => {
      const cleanHash = hash.startsWith('#') ? hash : `#${hash}`;
      const backgroundLocation = location.state?.backgroundLocation;
      const onHome =
        location.pathname === '/' ||
        (location.pathname === '/quote' && backgroundLocation?.pathname === '/');

      if (onHome) {
        // Close quote modal first if we are coming from it
        if (location.pathname === '/quote') {
          navigate({ pathname: '/', hash: cleanHash }, { replace: true });
          window.setTimeout(() => scrollToSection(cleanHash), 60);
          return;
        }
        scrollToSection(cleanHash);
        const nextUrl = cleanHash === '#hero' ? '/' : `/${cleanHash}`;
        window.history.replaceState(window.history.state, '', nextUrl);
      } else {
        navigate({ pathname: '/', hash: cleanHash });
      }
    },
    [location, navigate],
  );

  const openQuote = useCallback(
    (params = {}) => {
      const search = new URLSearchParams();
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          search.set(key, String(value));
        }
      });
      const qs = search.toString();
      const backgroundLocation =
        location.pathname === '/quote'
          ? location.state?.backgroundLocation ?? { pathname: '/', search: '', hash: '#packages' }
          : location;

      navigate(`/quote${qs ? `?${qs}` : ''}`, {
        state: { backgroundLocation },
      });
    },
    [location, navigate],
  );

  return { goToSection, openQuote };
}
