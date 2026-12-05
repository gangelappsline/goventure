import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Icon from '../components/Icon';
import MotionButton from '../components/MotionButton';
import { StaggerGroup, StaggerItem } from '../components/Reveal';
import SectionHeader from '../components/SectionHeader';
import { useToast } from '../components/Toast';
import { DEALS } from '../data/siteData';
import { useSectionNavigation } from '../hooks/useSectionNavigation';

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  document.body.removeChild(textarea);
}

function PromoCode({ code }) {
  const [copied, setCopied] = useState(false);
  const { showToast } = useToast();
  const { openQuote } = useSectionNavigation();

  const handleCopy = async () => {
    try {
      await copyText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
      showToast(`Promo code ${code} copied to clipboard`, {
        icon: 'content_copy',
        actionLabel: 'Apply',
        onAction: () => openQuote({ promo: code }),
        duration: 4500,
      });
    } catch {
      showToast(`Use code ${code} at checkout`, { icon: 'sell' });
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      title={`Click to copy ${code}`}
      aria-label={`Copy promo code ${code}`}
      className="group/code inline-flex items-center gap-1.5 rounded-sm border border-dashed border-light-primary/35 bg-light-surface px-2.5 py-1 font-mono text-mono-md text-light-primary transition-all duration-state-change hover:border-light-primary hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
    >
      <span>{copied ? 'COPIED!' : code}</span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={copied ? 'check' : 'copy'}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.5, opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="inline-flex"
        >
          <Icon name={copied ? 'check' : 'content_copy'} size={14} />
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

export default function Deals() {
  return (
    <section id="deals" className="bg-light-surface py-section-md">
      <div className="mx-auto flex max-w-7xl flex-col gap-gutter-xl px-4 sm:px-gutter-lg">
        <SectionHeader
          title="Active Deals & Promotions"
          subtitle="Unlock limited-time perks when you book directly through GoVenture."
          action={
            <MotionButton quote={{ promo: 'EARLY15' }} variant="orange" icon="sell">
              Apply promo to my quote
            </MotionButton>
          }
        />

        <StaggerGroup className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-2">
          {DEALS.map((deal) => (
            <StaggerItem key={deal.code} as="article" className="h-full">
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="flex h-full flex-col justify-between gap-gutter-md rounded-lg border border-light-outline-variant bg-light-surface-container-low p-gutter-lg transition-[border-color,box-shadow] duration-surface-enter hover:border-light-secondary/50 hover:shadow-md"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <span
                    className={`inline-flex items-center gap-gutter-xs self-start rounded-full px-3 py-1 font-label text-label-sm ${
                      deal.badgeVariant === 'sky'
                        ? 'bg-light-tertiary-container text-light-on-tertiary-container'
                        : 'bg-light-secondary-container text-light-on-secondary-container'
                    }`}
                  >
                    {deal.badge}
                  </span>
                  <h3 className="font-title text-title-lg text-light-on-surface">{deal.title}</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {deal.description}
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-t border-light-outline-variant pt-gutter-sm">
                  <PromoCode code={deal.code} />
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    {deal.validity}
                  </span>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
