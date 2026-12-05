/**
 * Smoothly scrolls to a section id, compensating for the sticky header height.
 */
export function scrollToSection(hash, behavior = 'smooth') {
  if (!hash) return;
  const id = hash.replace(/^#/, '');
  const el = document.getElementById(id);
  if (!el) return;

  const header = document.querySelector('header');
  const offset = (header?.offsetHeight ?? 80) + 16;
  const top =
    id === 'hero'
      ? 0
      : el.getBoundingClientRect().top + window.scrollY - offset;

  window.scrollTo({
    top: Math.max(0, top),
    behavior,
  });
}

export function formatUSD(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}
