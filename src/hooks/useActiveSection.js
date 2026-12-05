import { useEffect, useState } from 'react';

/**
 * Tracks which landing section currently occupies the upper-middle viewport band.
 * Uses scroll geometry so sticky offsets behave consistently on all screen sizes.
 */
export function useActiveSection(sectionIds, enabled = true) {
  const [activeId, setActiveId] = useState('hero');

  useEffect(() => {
    if (!enabled) return undefined;

    let ticking = false;

    const compute = () => {
      ticking = false;
      const header = document.querySelector('header');
      const probeLine = (header?.offsetHeight ?? 80) + window.innerHeight * 0.22;

      let current = 'hero';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeLine) {
          current = id;
        }
      }

      // Near the bottom of the page, highlight FAQ (last nav section)
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80) {
        current = 'faq';
      }

      setActiveId((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(compute);
      }
    };

    compute();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [sectionIds, enabled]);

  return activeId;
}
