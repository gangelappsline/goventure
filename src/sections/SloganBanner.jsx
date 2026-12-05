import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import Icon from '../components/Icon';
import MotionButton from '../components/MotionButton';
import { Reveal } from '../components/Reveal';

export default function SloganBanner() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const rotate = useTransform(scrollYProgress, [0, 1], [-35, 125]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-light-primary py-section-md text-light-on-primary">
      {/* Very subtle decorative compass watermark, purely atmospheric */}
      <motion.span
        aria-hidden="true"
        style={{ rotate }}
        className="pointer-events-none absolute -right-16 -top-16 select-none font-headline text-[280px] leading-none text-white/[0.04]"
      >
        <span className="material-symbols-outlined !text-[280px]">explore</span>
      </motion.span>

      <Reveal className="relative mx-auto flex max-w-5xl flex-col items-center gap-gutter-md px-4 text-center sm:px-gutter-lg">
        <motion.span
          style={{ rotate }}
          whileHover={{ scale: 1.15 }}
          className="inline-flex text-light-secondary-container"
        >
          <Icon name="explore" size={40} />
        </motion.span>
        <h2 className="text-balance font-display text-display-md-mobile text-light-on-primary md:text-display-md">
          &quot;Adventure Starts with a Click.&quot;
        </h2>
        <p className="max-w-prose text-pretty font-body text-body-lg text-light-on-primary">
          Your next passport stamp shouldn&apos;t take months of stress. Pick your direction, click
          once, and we&apos;ll chart the perfect route for you.
        </p>
        <MotionButton section="#packages" variant="orange" className="px-gutter-xl">
          Start your next trip today
        </MotionButton>
      </Reveal>
    </section>
  );
}
