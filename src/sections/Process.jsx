import { motion } from 'motion/react';
import MotionButton from '../components/MotionButton';
import { Reveal, StaggerGroup, StaggerItem } from '../components/Reveal';
import SectionHeader from '../components/SectionHeader';
import { PROCESS_STEPS } from '../data/siteData';

export default function Process() {
  return (
    <section id="process" className="bg-light-surface-container-low py-section-md">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-gutter-xl px-4 text-center sm:px-gutter-lg">
        <SectionHeader
          align="center"
          title="Your Adventure in 5 Simple Steps"
          subtitle="No paperwork, no waiting. Here's how effortless booking with GoVenture is."
          titleClassName="text-light-primary"
        />

        <div className="relative w-full">
          {/* Animated dashed route connector across desktop step badges */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.3, delay: 0.25, ease: [0.2, 0, 0, 1] }}
            className="bg-dotted-route pointer-events-none absolute left-[10%] right-[10%] top-8 hidden h-[2px] origin-left lg:block"
          />

          <StaggerGroup
            stagger={0.1}
            className="relative grid w-full grid-cols-1 gap-gutter-md text-left sm:grid-cols-2 lg:grid-cols-5"
          >
            {PROCESS_STEPS.map((step) => {
              const odd = step.step % 2 === 1;
              return (
                <StaggerItem
                  key={step.step}
                  as="article"
                  className={step.step === 5 ? 'sm:col-span-2 lg:col-span-1' : ''}
                >
                  <motion.div
                    whileHover={{ y: -5 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                    className="group flex h-full flex-col gap-gutter-sm rounded-lg border border-light-outline-variant bg-light-surface p-gutter-md transition-[border-color,box-shadow] duration-surface-enter hover:border-light-primary/35 hover:shadow-md"
                  >
                    <motion.span
                      whileHover={{ scale: 1.15, rotate: 8 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 14 }}
                      className={`relative z-10 inline-flex h-8 w-8 items-center justify-center rounded-full font-label text-label-md tabular-nums ring-4 ring-light-surface ${
                        odd
                          ? 'bg-light-secondary text-light-on-secondary'
                          : 'bg-light-primary text-light-on-primary'
                      }`}
                    >
                      {step.step}
                    </motion.span>
                    <h3 className="font-title text-title-md text-light-on-surface">{step.title}</h3>
                    <p className="text-balance font-body text-body-sm text-light-on-surface-variant">
                      {step.description}
                    </p>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>

        <Reveal delay={0.15}>
          <MotionButton
            quote={{}}
            variant="orange"
            size="lg"
            icon="ads_click"
            iconMotion="click"
          >
            Start my 1-click booking
          </MotionButton>
        </Reveal>
      </div>
    </section>
  );
}
