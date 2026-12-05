import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Icon from '../components/Icon';
import MotionButton from '../components/MotionButton';
import { Reveal } from '../components/Reveal';
import { FAQS } from '../data/siteData';
import { EASE_SURFACE } from '../lib/motion';

function FaqItem({ item, index, isOpen, onToggle }) {
  const panelId = `faq-panel-${index}`;
  const buttonId = `faq-button-${index}`;

  return (
    <motion.div
      layout
      transition={{ duration: 0.25, ease: EASE_SURFACE }}
      className={`overflow-hidden rounded-md border bg-light-surface transition-[border-color,box-shadow] duration-surface-enter ${
        isOpen
          ? 'border-light-primary/40 shadow-sm'
          : 'border-light-outline-variant hover:border-light-primary/30'
      }`}
    >
      <button
        id={buttonId}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={onToggle}
        className="flex w-full cursor-pointer list-none items-center justify-between gap-gutter-md p-gutter-md text-left transition-colors duration-state-change hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-light-primary"
      >
        <span className="font-title text-title-md text-light-on-surface">{item.question}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.25, ease: EASE_SURFACE }}
          className="inline-flex shrink-0 text-light-primary"
        >
          <Icon name="expand_more" size={24} />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              height: { duration: 0.3, ease: EASE_SURFACE },
              opacity: { duration: 0.22, ease: 'easeOut' },
            }}
            className="overflow-hidden"
          >
            <div className="border-t border-light-outline-variant px-gutter-md pb-gutter-md pt-gutter-xs">
              <p className="font-body text-body-md text-light-on-surface-variant">{item.answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Faq() {
  const [openSet, setOpenSet] = useState(() => new Set([0]));

  const toggle = (index) => {
    setOpenSet((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  return (
    <section id="faq" className="bg-light-surface py-section-md">
      <div className="mx-auto flex max-w-4xl flex-col gap-gutter-xl px-4 sm:px-gutter-lg">
        <Reveal className="flex flex-col gap-gutter-xs text-center">
          <h2 className="font-headline text-headline-lg text-light-on-surface">
            Frequently Asked Questions (FAQ)
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Clear answers before you click.
          </p>
        </Reveal>

        <Reveal className="flex flex-col gap-gutter-sm" y={20}>
          {FAQS.map((item, index) => (
            <FaqItem
              key={item.question}
              item={item}
              index={index}
              isOpen={openSet.has(index)}
              onToggle={() => toggle(index)}
            />
          ))}
        </Reveal>

        <Reveal className="pt-gutter-sm text-center">
          <MotionButton
            quote={{ intent: 'advice' }}
            variant="primary"
            icon="support_agent"
            iconMotion="click"
          >
            Still have questions? Chat with an advisor
          </MotionButton>
        </Reveal>
      </div>
    </section>
  );
}
