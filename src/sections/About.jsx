import { motion } from 'motion/react';
import Icon from '../components/Icon';
import MotionButton from '../components/MotionButton';
import { Reveal, StaggerGroup, StaggerItem } from '../components/Reveal';

const PILLARS = [
  {
    icon: 'explore',
    tone: 'text-light-primary',
    title: 'Mission',
    text: 'Make far-away travel simple, safe, and unforgettable from the very first click.',
  },
  {
    icon: 'public',
    tone: 'text-light-primary',
    title: 'Vision',
    text: 'Be the most trusted digital travel partner for frictionless global exploration.',
  },
  {
    icon: 'verified_user',
    tone: 'text-light-secondary',
    title: 'Values',
    text: 'Total transparency, real-time empathy, responsible tourism, and punctuality.',
  },
];

export default function About() {
  return (
    <section id="about" className="bg-light-surface-container-low py-section-md">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-gutter-xl px-4 sm:px-gutter-lg lg:grid-cols-12">
        <Reveal x={-28} y={0} className="lg:col-span-5">
          <motion.div
            whileHover={{ y: -4 }}
            className="group overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface shadow-sm transition-shadow duration-300 hover:shadow-lift"
          >
            <img
              src="/images/about-compass.webp"
              alt="Brass compass, passport, and travel map on a crisp white surface"
              className="h-64 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 sm:h-80"
              loading="lazy"
            />
          </motion.div>
        </Reveal>

        <div className="flex flex-col gap-gutter-lg lg:col-span-7">
          <Reveal className="flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-lg text-light-on-surface">Who We Are</h2>
            <p className="text-pretty font-body text-body-md text-light-on-surface-variant">
              GoVenture was born 6 years ago when three lifelong travelers grew tired of endless
              quote delays, fine print, and cookie-cutter tours. We set out to build a digital-first
              agency with a human soul: as fast as a single click, yet as warm and reliable as a
              local friend meeting you at arrivals.
            </p>
            <p className="text-pretty font-body text-body-md text-light-on-surface-variant">
              Today we connect thousands of explorers with authentic experiences across the
              Americas, Europe, and the Caribbean, handling every detail from seat selection to your
              flight home.
            </p>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 gap-gutter-md md:grid-cols-3">
            {PILLARS.map((pillar) => (
              <StaggerItem key={pillar.title} as="article" className="h-full">
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                  className="flex h-full flex-col gap-gutter-xs rounded-lg border border-light-outline-variant bg-light-surface p-gutter-md transition-[border-color,box-shadow] duration-surface-enter hover:border-light-primary/40 hover:shadow-md"
                >
                  <div className={`flex items-center gap-gutter-xs ${pillar.tone}`}>
                    <motion.span
                      whileHover={{ rotate: 12, scale: 1.1 }}
                      className="inline-flex"
                    >
                      <Icon name={pillar.icon} size={20} />
                    </motion.span>
                    <h3 className="font-title text-title-md text-light-on-surface">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {pillar.text}
                  </p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <Reveal delay={0.1}>
            <MotionButton section="#services" variant="primary" icon="arrow_forward" iconPosition="right">
              Explore our story &amp; services
            </MotionButton>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
