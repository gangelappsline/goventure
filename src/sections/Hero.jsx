import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import AnimatedNumber from '../components/AnimatedNumber';
import Icon from '../components/Icon';
import MotionButton from '../components/MotionButton';
import { EASE_SURFACE } from '../lib/motion';

const STATS = [
  { value: 45, decimals: 0, suffix: '+', label: 'Active destinations' },
  { value: 4.9, decimals: 1, suffix: '/5', label: 'Traveler rating' },
  { value: 24, decimals: 0, suffix: '/7', label: 'Human support' },
];

export default function Hero() {
  const imageRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ['start end', 'end start'],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <section id="hero" className="bg-light-surface py-section-sm lg:py-section-md">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-gutter-xl px-4 sm:px-gutter-lg lg:grid-cols-12">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
          }}
          className="flex flex-col items-start gap-gutter-lg lg:col-span-6"
        >
          <motion.span
            variants={{
              hidden: { opacity: 0, y: 14, scale: 0.96 },
              visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: EASE_SURFACE } },
            }}
            role="status"
            className="inline-flex items-center gap-gutter-xs rounded-full bg-light-secondary-container px-3 py-1 text-light-on-secondary-container"
          >
            <motion.span
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex"
            >
              <Icon name="ads_click" size={16} />
            </motion.span>
            <span className="font-label text-label-sm">Adventure Starts with a Click.</span>
          </motion.span>

          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 22, filter: 'blur(6px)' },
              visible: {
                opacity: 1,
                y: 0,
                filter: 'blur(0px)',
                transition: { duration: 0.7, ease: EASE_SURFACE },
              },
            }}
            className="text-balance font-display text-display-lg-mobile text-light-primary md:text-display-lg"
          >
            Discover the world in one click.
          </motion.h1>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_SURFACE } },
            }}
            className="max-w-prose text-pretty font-body text-body-lg text-light-on-surface-variant"
          >
            We craft tailor-made trips with 100% online booking, transparent pricing, and 24/7
            human support—so your only job is to enjoy the journey.
          </motion.p>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_SURFACE } },
            }}
            className="flex w-full flex-col gap-gutter-md min-[420px]:w-auto min-[420px]:flex-row min-[420px]:flex-wrap min-[420px]:items-center"
          >
            <MotionButton
              section="#packages"
              variant="orange"
              icon="flight_takeoff"
              iconMotion="takeoff"
              className="max-[419px]:w-full"
            >
              Click &amp; Take Off
            </MotionButton>

            <MotionButton
              section="#process"
              variant="primary"
              className="max-[419px]:w-full"
            >
              How It Works
            </MotionButton>
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_SURFACE } },
            }}
            className="grid w-full grid-cols-3 gap-gutter-lg border-t border-light-outline-variant pt-gutter-md"
          >
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <AnimatedNumber
                  value={stat.value}
                  decimals={stat.decimals}
                  suffix={stat.suffix}
                  className="font-headline text-headline-md tabular-nums text-light-primary"
                />
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          ref={imageRef}
          initial={{ opacity: 0, x: 32, scale: 0.97 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.15, ease: EASE_SURFACE }}
          className="lg:col-span-6"
        >
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.35, ease: EASE_SURFACE }}
            className="group overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface-container-low shadow-md transition-shadow duration-300 hover:shadow-lift"
          >
            <div className="relative h-64 w-full overflow-hidden sm:h-80 lg:h-96">
              <motion.img
                src="/images/hero-coast.webp"
                alt="Coastal cliff overlooking turquoise ocean at golden hour"
                style={{ y: parallaxY }}
                initial={{ scale: 1.14 }}
                animate={{ scale: 1.08 }}
                whileHover={{ scale: 1.13 }}
                transition={{ duration: 1.2, ease: EASE_SURFACE }}
                className="h-full w-full scale-110 object-cover"
                fetchPriority="high"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
