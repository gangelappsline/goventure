import { motion } from 'motion/react';
import Icon from '../components/Icon';
import MotionButton from '../components/MotionButton';
import { StaggerGroup, StaggerItem } from '../components/Reveal';
import SectionHeader from '../components/SectionHeader';
import { TESTIMONIALS } from '../data/siteData';

export default function Testimonials() {
  return (
    <section className="bg-light-surface py-section-md">
      <div className="mx-auto flex max-w-7xl flex-col gap-gutter-xl px-4 sm:px-gutter-lg">
        <SectionHeader
          title="What Our Travelers Say"
          subtitle="Real stories from explorers who clicked once and took off on the trip of a lifetime."
          action={
            <MotionButton section="#packages" variant="orange">
              Join thousands of happy travelers
            </MotionButton>
          }
        />

        <StaggerGroup
          stagger={0.12}
          className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-3"
        >
          {TESTIMONIALS.map((item) => (
            <StaggerItem key={item.name} as="article" className="h-full">
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="flex h-full flex-col justify-between gap-gutter-md rounded-lg border border-light-outline-variant bg-light-surface-container-low p-gutter-lg transition-shadow duration-surface-enter hover:shadow-md"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <div
                    className="flex items-center gap-gutter-xs text-light-secondary"
                    aria-label="Rated 5 out of 5 stars"
                  >
                    {[0, 1, 2, 3, 4].map((star) => (
                      <motion.span
                        key={star}
                        initial={{ opacity: 0, scale: 0.3, rotate: -25 }}
                        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          delay: 0.2 + star * 0.07,
                          type: 'spring',
                          stiffness: 380,
                          damping: 14,
                        }}
                        className="inline-flex"
                      >
                        <Icon name="star" size={18} filled />
                      </motion.span>
                    ))}
                  </div>
                  <p className="text-pretty font-body text-body-md text-light-on-surface">
                    {item.quote}
                  </p>
                </div>
                <footer className="border-t border-light-outline-variant pt-gutter-sm">
                  <p className="font-title text-title-md text-light-on-surface">{item.name}</p>
                  <p className="font-body text-body-sm text-light-primary">{item.trip}</p>
                </footer>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
