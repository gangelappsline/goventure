import { motion } from 'motion/react';
import Icon from '../components/Icon';
import MotionButton from '../components/MotionButton';
import { Reveal, StaggerGroup, StaggerItem } from '../components/Reveal';
import SectionHeader from '../components/SectionHeader';
import { ADVANTAGES } from '../data/siteData';

export default function Advantages() {
  return (
    <section id="advantages" className="bg-light-surface-container-low py-section-md">
      <div className="mx-auto flex max-w-7xl flex-col gap-gutter-xl px-4 sm:px-gutter-lg">
        <SectionHeader
          title="Why Choose GoVenture"
          subtitle="Five real guarantees—including our exclusive Click Guarantee that no other travel agency offers."
          action={
            <MotionButton section="#process" variant="primary">
              Experience the GoVenture difference
            </MotionButton>
          }
        />

        {/* Exclusive Advantage Highlight */}
        <Reveal>
          <motion.article
            whileHover={{ y: -3 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            className="relative flex flex-col items-start justify-between gap-gutter-lg overflow-hidden rounded-xl border-2 border-light-secondary bg-light-surface p-gutter-lg shadow-md sm:p-gutter-xl md:flex-row md:items-center"
          >
            <div className="flex max-w-3xl flex-col gap-gutter-sm">
              <span className="inline-flex items-center gap-gutter-xs self-start rounded-full bg-light-secondary-container px-3 py-1 font-label text-label-sm text-light-on-secondary-container">
                <Icon name="ads_click" size={16} />
                <span>Exclusive to GoVenture · First in the Industry</span>
              </span>
              <h3 className="font-headline text-headline-md text-light-primary">
                Click Guarantee: Full Itinerary Rebooking in Under 1 Hour
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                If your flight is canceled or severely delayed, we automatically re-align your
                entire itinerary—connections, private transfers, and hotel check-in—in under 60
                minutes right from our app, with zero hold music and zero hidden fees.
              </p>
            </div>

            <div className="relative flex shrink-0 items-center justify-center self-center md:self-auto">
              <motion.span
                aria-hidden="true"
                animate={{ scale: [1, 1.45], opacity: [0.25, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
                className="absolute h-16 w-16 rounded-full bg-light-secondary"
              />
              <motion.span
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="relative inline-flex rounded-full bg-light-secondary-container p-3"
              >
                <Icon name="bolt" size={56} className="text-light-secondary" filled />
              </motion.span>
            </div>
          </motion.article>
        </Reveal>

        <StaggerGroup className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-2 lg:grid-cols-4">
          {ADVANTAGES.map((item) => (
            <StaggerItem key={item.title} as="article" className="h-full">
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="group flex h-full flex-col gap-gutter-xs rounded-lg border border-light-outline-variant bg-light-surface p-gutter-lg transition-[border-color,box-shadow] duration-surface-enter hover:border-light-primary/35 hover:shadow-md"
              >
                <motion.span
                  whileHover={{ scale: 1.15, rotate: -8 }}
                  className="inline-flex w-fit text-light-primary transition-colors group-hover:text-light-secondary"
                >
                  <Icon name={item.icon} size={24} />
                </motion.span>
                <h3 className="font-title text-title-md text-light-on-surface">{item.title}</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {item.description}
                </p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
