import { Link, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import Icon from '../components/Icon';
import MotionButton from '../components/MotionButton';
import { Reveal, StaggerGroup, StaggerItem } from '../components/Reveal';
import { PACKAGES } from '../data/siteData';
import { formatUSD } from '../lib/navigation';
import NotFoundPage from './NotFoundPage';

export default function PackageDetailPage() {
  const { slug } = useParams();
  const pkg = PACKAGES.find((p) => p.slug === slug);

  if (!pkg) return <NotFoundPage />;

  const others = PACKAGES.filter((p) => p.slug !== pkg.slug);
  const deposit = Math.round(pkg.priceAdult * 0.25);

  return (
    <div className="bg-light-surface">
      {/* Detail Hero */}
      <section className="bg-light-surface-container-low py-gutter-xl lg:py-section-sm">
        <div className="mx-auto flex max-w-7xl flex-col gap-gutter-lg px-4 sm:px-gutter-lg">
          <Reveal y={12}>
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 font-body text-body-sm text-light-on-surface-variant">
              <Link to="/" className="transition-colors hover:text-light-primary">
                Home
              </Link>
              <Icon name="chevron_right" size={16} />
              <Link to="/#packages" className="transition-colors hover:text-light-primary">
                Packages
              </Link>
              <Icon name="chevron_right" size={16} />
              <span className="font-medium text-light-primary">{pkg.shortTitle}</span>
            </nav>
          </Reveal>

          <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12">
            <Reveal className="flex flex-col items-start gap-gutter-md lg:col-span-6">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <span
                  className={`inline-flex items-center rounded-full px-3 py-1 font-label text-label-sm ${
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

              <h1 className="text-balance font-display text-display-lg-mobile text-light-primary md:text-display-md">
                {pkg.title}
              </h1>
              <p className="flex items-center gap-gutter-xs font-body text-body-md text-light-primary">
                <Icon name="location_on" size={18} />
                <span>{pkg.location}</span>
              </p>
              <p className="max-w-prose text-pretty font-body text-body-lg text-light-on-surface-variant">
                {pkg.tagline}
              </p>
              <div className="flex flex-wrap gap-gutter-md pt-1">
                <MotionButton
                  variant="orange"
                  icon="flight_takeoff"
                  iconMotion="takeoff"
                  quote={{ package: pkg.slug }}
                >
                  {pkg.cta}
                </MotionButton>
                <MotionButton variant="primary" section="#process">
                  How booking works
                </MotionButton>
              </div>
            </Reveal>

            <Reveal x={24} y={0} delay={0.08} className="lg:col-span-6">
              <div className="group overflow-hidden rounded-xl border border-light-outline-variant shadow-md">
                <img
                  src={pkg.image}
                  alt={pkg.imageAlt}
                  className="h-64 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 sm:h-80 lg:h-96"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Itinerary & Sticky Booking Summary */}
      <section className="py-section-md">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-gutter-xl px-4 sm:px-gutter-lg lg:grid-cols-12">
          <div className="flex flex-col gap-gutter-xl lg:col-span-8">
            <Reveal className="flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-md text-light-on-surface">Trip highlights</h2>
              <ul className="grid grid-cols-1 gap-gutter-sm sm:grid-cols-2">
                {pkg.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-gutter-sm rounded-md border border-light-outline-variant bg-light-surface-container-low p-gutter-md font-body text-body-sm text-light-on-surface"
                  >
                    <Icon name="check_circle" size={20} className="mt-0.5 text-light-secondary" filled />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <div className="flex flex-col gap-gutter-md">
              <Reveal>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Day-by-day itinerary
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Fully customizable—add nights, swap excursions, or upgrade your room tier before checkout.
                </p>
              </Reveal>

              <StaggerGroup as="ol" className="relative ml-4 flex flex-col gap-gutter-md border-l-2 border-dashed border-light-outline-variant pl-6">
                {pkg.itinerary.map((day) => (
                  <StaggerItem key={day.day} as="li" className="relative">
                    <span className="absolute -left-[37px] top-5 flex h-5 w-5 items-center justify-center rounded-full bg-light-secondary ring-4 ring-light-surface" aria-hidden="true" />
                    <article className="flex flex-col gap-1 rounded-lg border border-light-outline-variant bg-light-surface p-gutter-lg transition-all duration-surface-enter hover:-translate-y-0.5 hover:border-light-primary/35 hover:shadow-sm">
                      <span className="font-label text-label-sm uppercase tracking-wide text-light-secondary">
                        {day.day}
                      </span>
                      <h3 className="font-title text-title-lg text-light-on-surface">{day.title}</h3>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        {day.description}
                      </p>
                    </article>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>

            <Reveal className="flex flex-col gap-gutter-sm rounded-xl border border-light-outline-variant bg-light-surface-container-low p-gutter-lg sm:p-gutter-xl">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                What&apos;s included
              </h2>
              <div className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface-variant">
                <p>
                  <strong className="text-light-on-surface">Ideal for:</strong> {pkg.idealFor}
                </p>
                <p>
                  <strong className="text-light-on-surface">Includes:</strong> {pkg.includes}
                </p>
                {pkg.excludes && (
                  <p>
                    <strong className="text-light-on-surface">Excludes:</strong> {pkg.excludes}
                  </p>
                )}
                {pkg.activities && (
                  <p>
                    <strong className="text-light-on-surface">Activities:</strong> {pkg.activities}
                  </p>
                )}
                {pkg.forKids && (
                  <p>
                    <strong className="text-light-on-surface">For Kids:</strong> {pkg.forKids}
                  </p>
                )}
                {pkg.forAdults && (
                  <p>
                    <strong className="text-light-on-surface">For Adults:</strong> {pkg.forAdults}
                  </p>
                )}
                {pkg.romanticExperiences && (
                  <p>
                    <strong className="text-light-on-surface">Romantic Experiences:</strong>{' '}
                    {pkg.romanticExperiences}
                  </p>
                )}
              </div>
            </Reveal>
          </div>

          {/* Sticky Booking Card */}
          <Reveal x={20} y={0} className="lg:col-span-4 lg:sticky lg:top-28">
            <aside className="flex flex-col gap-gutter-md rounded-xl border border-light-outline-variant bg-light-surface p-gutter-lg shadow-md">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-label text-label-md text-light-on-surface-variant">
                  {pkg.priceLabel}
                </span>
                <span className="font-headline text-headline-lg tabular-nums text-light-primary">
                  {pkg.priceDisplay}
                </span>
              </div>

              <ul className="flex flex-col gap-gutter-sm border-y border-light-outline-variant py-gutter-md font-body text-body-sm text-light-on-surface-variant">
                <li className="flex items-center gap-gutter-sm">
                  <Icon name="schedule" size={18} className="text-light-primary" />
                  <span>{pkg.duration}</span>
                </li>
                <li className="flex items-center gap-gutter-sm">
                  <Icon name="lock_open" size={18} className="text-light-secondary" />
                  <span>Reserve from {formatUSD(deposit)} USD (25% down)</span>
                </li>
                <li className="flex items-center gap-gutter-sm">
                  <Icon name="price_check" size={18} className="text-light-primary" />
                  <span>Flights, airport taxes &amp; hotel fees included</span>
                </li>
                <li className="flex items-center gap-gutter-sm">
                  <Icon name="bolt" size={18} className="text-light-secondary" filled />
                  <span>1-Hour Click Guarantee included</span>
                </li>
              </ul>

              <MotionButton
                variant="orange"
                fullWidth
                icon="ads_click"
                iconMotion="click"
                quote={{ package: pkg.slug }}
              >
                {pkg.cta}
              </MotionButton>

              {pkg.earlyBirdEligible ? (
                <p className="rounded-md bg-light-secondary-container p-3 font-body text-body-sm text-light-on-secondary-container">
                  <strong>EARLY15:</strong> Book 60+ days ahead and save 15% instantly.
                </p>
              ) : (
                <p className="rounded-md bg-light-tertiary-container p-3 font-body text-body-sm text-light-on-tertiary-container">
                  <strong>CLICKGO150:</strong> Get $150 USD excursion credit when you book online in one session.
                </p>
              )}

              <MotionButton
                href="https://wa.me/18005550194"
                variant="ghost"
                size="sm"
                fullWidth
                icon="support_agent"
              >
                Ask a 24/7 travel specialist
              </MotionButton>
            </aside>
          </Reveal>
        </div>
      </section>

      {/* Other Packages */}
      <section className="bg-light-surface-container-low py-section-md">
        <div className="mx-auto flex max-w-7xl flex-col gap-gutter-xl px-4 sm:px-gutter-lg">
          <Reveal>
            <h2 className="font-headline text-headline-lg text-light-on-surface">
              Explore other signature packages
            </h2>
          </Reveal>
          <StaggerGroup className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
            {others.map((other) => (
              <StaggerItem key={other.slug}>
                <Link
                  to={`/packages/${other.slug}`}
                  className="group flex items-center gap-gutter-lg overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface p-gutter-md shadow-sm transition-all duration-surface-enter hover:-translate-y-1 hover:shadow-md"
                >
                  <img
                    src={other.image}
                    alt={other.imageAlt}
                    className="h-24 w-28 shrink-0 rounded-md object-cover transition-transform duration-500 group-hover:scale-105 sm:h-28 sm:w-36"
                    loading="lazy"
                  />
                  <div className="flex flex-1 flex-col gap-1">
                    <span className="font-label text-label-sm text-light-secondary">{other.duration}</span>
                    <h3 className="font-headline text-headline-sm text-light-on-surface transition-colors group-hover:text-light-primary">
                      {other.title}
                    </h3>
                    <span className="inline-flex items-center gap-1 font-label text-label-md text-light-primary">
                      View itinerary
                      <Icon
                        name="arrow_forward"
                        size={16}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>
    </div>
  );
}
