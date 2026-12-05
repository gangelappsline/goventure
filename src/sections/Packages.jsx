import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import Icon from '../components/Icon';
import MotionButton from '../components/MotionButton';
import { StaggerGroup, StaggerItem, Reveal } from '../components/Reveal';
import { PACKAGES } from '../data/siteData';

function DetailLine({ label, children }) {
  return (
    <p>
      <strong className="text-light-on-surface">{label}:</strong> {children}
    </p>
  );
}

export default function Packages() {
  return (
    <section id="packages" className="bg-light-surface-container-low py-section-md">
      <div className="mx-auto flex max-w-7xl flex-col gap-gutter-xl px-4 sm:px-gutter-lg">
        <Reveal className="flex max-w-2xl flex-col gap-gutter-xs">
          <h2 className="font-headline text-headline-lg text-light-on-surface">
            Signature Packages Built for You
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Three ways to experience the world: unrestricted adventure, family fun, or romantic
            escape. Ready to book in one click.
          </p>
        </Reveal>

        <StaggerGroup
          stagger={0.12}
          className="grid grid-cols-1 items-stretch gap-gutter-lg lg:grid-cols-3"
        >
          {PACKAGES.map((pkg) => (
            <StaggerItem key={pkg.slug} as="article" className="h-full">
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                className="flex h-full flex-col justify-between overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface shadow-md transition-[border-color,box-shadow] duration-surface-enter hover:border-light-primary/30 hover:shadow-lift"
              >
                <div>
                  <Link
                    to={`/packages/${pkg.slug}`}
                    className="group relative block h-56 overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-light-primary"
                    aria-label={`View full itinerary for ${pkg.title}`}
                  >
                    <img
                      src={pkg.image}
                      alt={pkg.imageAlt}
                      className="h-56 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-light-scrim/45 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                      <span className="inline-flex translate-y-2 items-center gap-1 rounded-full bg-light-surface/95 px-3 py-1.5 font-label text-label-sm text-light-primary shadow-sm backdrop-blur transition-transform duration-300 group-hover:translate-y-0">
                        <span>View full itinerary</span>
                        <Icon name="arrow_forward" size={14} />
                      </span>
                    </div>
                  </Link>

                  <div className="flex flex-col gap-gutter-md p-gutter-lg">
                    <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                      <span
                        className={`inline-flex items-center gap-gutter-xs rounded-full px-3 py-1 font-label text-label-sm ${
                          pkg.badgeVariant === 'sky'
                            ? 'bg-light-surface-container text-light-primary'
                            : 'bg-light-secondary-container text-light-on-secondary-container'
                        }`}
                      >
                        {pkg.badge}
                      </span>
                      <span className="font-label text-label-md tabular-nums text-light-primary">
                        {pkg.duration}
                      </span>
                    </div>

                    <header className="flex flex-col gap-gutter-xs">
                      <h3 className="font-headline text-headline-sm text-light-on-surface">
                        <Link
                          to={`/packages/${pkg.slug}`}
                          className="transition-colors duration-state-change hover:text-light-primary focus-visible:outline-none focus-visible:underline"
                        >
                          {pkg.title}
                        </Link>
                      </h3>
                      <p className="flex items-start gap-gutter-xs font-body text-body-sm text-light-primary">
                        <Icon name="location_on" size={16} className="mt-0.5" />
                        <span>{pkg.location}</span>
                      </p>
                    </header>

                    <div className="flex flex-col gap-gutter-xs font-body text-body-sm text-light-on-surface-variant">
                      <DetailLine label="Ideal for">{pkg.idealFor}</DetailLine>
                      <DetailLine label="Includes">{pkg.includes}</DetailLine>
                      {pkg.excludes && (
                        <DetailLine label="Excludes">{pkg.excludes}</DetailLine>
                      )}
                      {pkg.activities && (
                        <DetailLine label="Activities">{pkg.activities}</DetailLine>
                      )}
                      {pkg.forKids && <DetailLine label="For Kids">{pkg.forKids}</DetailLine>}
                      {pkg.forAdults && (
                        <DetailLine label="For Adults">{pkg.forAdults}</DetailLine>
                      )}
                      {pkg.romanticExperiences && (
                        <DetailLine label="Romantic Experiences">
                          {pkg.romanticExperiences}
                        </DetailLine>
                      )}
                    </div>
                  </div>
                </div>

                <footer className="flex flex-col gap-gutter-sm border-t border-light-outline-variant bg-light-surface p-gutter-lg pt-gutter-md">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      {pkg.priceLabel}
                    </span>
                    <span
                      className={`font-headline tabular-nums text-light-primary ${
                        pkg.slug === 'family' ? 'text-headline-sm' : 'text-headline-md'
                      }`}
                    >
                      {pkg.priceDisplay}
                    </span>
                  </div>
                  <MotionButton
                    variant="orange"
                    size="md"
                    fullWidth
                    className="px-gutter-md"
                    quote={{ package: pkg.slug }}
                  >
                    {pkg.cta}
                  </MotionButton>
                </footer>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
