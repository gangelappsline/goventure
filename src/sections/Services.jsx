import { motion } from 'motion/react';
import Icon from '../components/Icon';
import MotionButton from '../components/MotionButton';
import { StaggerGroup, StaggerItem } from '../components/Reveal';
import SectionHeader from '../components/SectionHeader';
import { SERVICES } from '../data/siteData';

export default function Services() {
  return (
    <section id="services" className="bg-light-surface py-section-md">
      <div className="mx-auto flex max-w-7xl flex-col gap-gutter-xl px-4 sm:px-gutter-lg">
        <SectionHeader
          title="What We Offer"
          subtitle="Everything you need for worry-free travel, unified in one place and backed by real specialists."
          action={
            <MotionButton quote={{ intent: 'advice' }} variant="orange">
              Request free advice
            </MotionButton>
          }
        />

        <StaggerGroup className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <StaggerItem key={service.title} as="article" className="h-full">
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="group flex h-full flex-col gap-gutter-sm rounded-lg border border-light-outline-variant bg-light-surface p-gutter-lg transition-[border-color,box-shadow] duration-surface-enter hover:border-light-primary/35 hover:shadow-lift"
              >
                <motion.span
                  whileHover={{ scale: 1.12, rotate: -6 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 15 }}
                  className={`inline-flex w-fit rounded-md p-2 -ml-2 transition-colors duration-surface-enter ${
                    service.tone === 'secondary'
                      ? 'text-light-secondary group-hover:bg-light-secondary-container'
                      : 'text-light-primary group-hover:bg-light-surface-container'
                  }`}
                >
                  <Icon name={service.icon} size={28} />
                </motion.span>
                <h3 className="font-title text-title-lg text-light-on-surface">{service.title}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {service.description}
                </p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
