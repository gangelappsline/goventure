import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import Icon from './Icon';
import { useSectionNavigation } from '../hooks/useSectionNavigation';

const PACKAGE_LINKS = [
  { label: 'Limitless · Patagonia', to: '/packages/limitless' },
  { label: 'Family · Costa Rica', to: '/packages/family' },
  { label: 'Couples · Santorini', to: '/packages/couples' },
  { label: 'Early Bird (15% OFF)', section: '#deals' },
  { label: 'Click Discount ($150)', section: '#deals' },
];

const COMPANY_LINKS = [
  { label: 'Who We Are & Mission', section: '#about' },
  { label: '1-on-1 Travel Advisory', section: '#services' },
  { label: '1-Hour Click Guarantee', section: '#advantages' },
  { label: 'Payments & Cancellation', section: '#policies' },
  { label: 'Frequently Asked Questions', section: '#faq' },
];

const PALETTE = [
  { name: 'Ocean', dot: 'bg-light-primary' },
  { name: 'Sky', dot: 'bg-light-tertiary' },
  { name: 'Orange', dot: 'bg-light-secondary' },
  { name: 'White', dot: 'bg-light-surface border border-light-outline-variant' },
];

const TRAVEL_ICONS = ['explore', 'flight_takeoff', 'location_on', 'ads_click'];

export default function Footer() {
  const { goToSection } = useSectionNavigation();

  const sectionHandler = (hash) => (event) => {
    event.preventDefault();
    goToSection(hash);
  };

  return (
    <footer className="border-t border-light-outline-variant bg-light-surface-container-low pb-section-sm pt-section-md">
      <div className="mx-auto flex max-w-7xl flex-col gap-gutter-xl px-4 sm:px-gutter-lg">
        <div className="grid grid-cols-1 gap-gutter-xl md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Trust Column */}
          <div className="flex flex-col gap-gutter-md lg:col-span-4">
            <motion.div whileHover={{ y: -2 }} className="self-start">
              <Link
                to="/#hero"
                onClick={sectionHandler('#hero')}
                className="inline-flex items-center self-start rounded-md border border-light-outline-variant bg-light-surface p-gutter-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <img
                  src="/images/goventure-logo.png"
                  alt="GoVenture — Adventure Starts with a Click."
                  className="h-14 w-auto object-contain"
                  loading="lazy"
                />
              </Link>
            </motion.div>
            <p className="max-w-sm text-pretty font-body text-body-sm text-light-on-surface-variant">
              Digital-first travel agency crafting tailor-made adventures, family getaways, and
              romantic escapes with 24/7 human support and our 1-hour Click Guarantee.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span className="inline-flex items-center gap-gutter-xs rounded-full border border-light-outline-variant bg-light-surface px-3 py-1 font-label text-label-sm text-light-primary">
                <Icon name="verified_user" size={16} />
                <span>IATA &amp; ASTA Verified</span>
              </span>
              <span className="inline-flex items-center gap-gutter-xs rounded-full border border-light-outline-variant bg-light-surface px-3 py-1 font-label text-label-sm text-light-primary">
                <Icon name="lock" size={16} />
                <span>256-Bit SSL Checkout</span>
              </span>
            </div>
          </div>

          {/* Packages & Destinations Column */}
          <div className="flex flex-col gap-gutter-sm lg:col-span-2">
            <h3 className="font-title text-title-md text-light-primary">Packages</h3>
            <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-light-on-surface-variant">
              {PACKAGE_LINKS.map((item) => (
                <li key={item.label}>
                  {item.to ? (
                    <Link
                      to={item.to}
                      className="inline-block transition-all duration-state-change hover:translate-x-0.5 hover:text-light-primary"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <a
                      href={`/${item.section}`}
                      onClick={sectionHandler(item.section)}
                      className="inline-block transition-all duration-state-change hover:translate-x-0.5 hover:text-light-primary"
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Support Column */}
          <div className="flex flex-col gap-gutter-sm lg:col-span-3">
            <h3 className="font-title text-title-md text-light-primary">Company &amp; Support</h3>
            <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-light-on-surface-variant">
              {COMPANY_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={`/${item.section}`}
                    onClick={sectionHandler(item.section)}
                    className="inline-block transition-all duration-state-change hover:translate-x-0.5 hover:text-light-primary"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Visual Style Column */}
          <div className="flex flex-col gap-gutter-md lg:col-span-3">
            <div className="flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md text-light-primary">24/7 Traveler Desk</h3>
              <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-light-on-surface-variant">
                <li>
                  <a
                    href="mailto:hello@goventure.travel"
                    className="flex items-center gap-gutter-xs transition-colors duration-state-change hover:text-light-primary"
                  >
                    <Icon name="mail" size={18} className="text-light-primary" />
                    <span>hello@goventure.travel</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/18005550194"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-gutter-xs transition-colors duration-state-change hover:text-light-primary"
                  >
                    <Icon name="support_agent" size={18} className="text-light-primary" />
                    <span>+1 (800) 555-0194 · WhatsApp 24/7</span>
                  </a>
                </li>
                <li className="flex items-center gap-gutter-xs">
                  <Icon name="location_on" size={18} className="text-light-primary" />
                  <span>Miami · Madrid · Mexico City</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-gutter-xs rounded-md border border-light-outline-variant bg-light-surface p-gutter-sm">
              <span className="font-label text-label-sm text-light-on-surface">Brand Palette</span>
              <div className="flex flex-wrap items-center gap-gutter-sm font-body text-body-sm text-light-on-surface-variant">
                {PALETTE.map((swatch) => (
                  <motion.span
                    key={swatch.name}
                    whileHover={{ y: -2 }}
                    className="inline-flex cursor-default items-center gap-gutter-xs"
                  >
                    <span
                      className={`inline-block h-3.5 w-3.5 rounded-full ${swatch.dot}`}
                      aria-hidden="true"
                    />
                    <span>{swatch.name}</span>
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Travel Iconography Bar */}
        <div className="flex flex-col items-center justify-between gap-gutter-md border-t border-light-outline-variant pt-gutter-lg font-body text-body-sm text-light-on-surface-variant md:flex-row">
          <span>© 2026 GoVenture Travel Agency. All rights reserved.</span>
          <div className="flex flex-wrap items-center justify-center gap-gutter-md">
            <Link
              to="/privacy"
              className="transition-colors duration-state-change hover:text-light-primary"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="transition-colors duration-state-change hover:text-light-primary"
            >
              Terms of Service
            </Link>
            <span className="inline-flex items-center gap-gutter-xs text-light-primary">
              {TRAVEL_ICONS.map((name) => (
                <motion.span
                  key={name}
                  whileHover={{ y: -3, scale: 1.2, color: '#FF7B00' }}
                  transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                  className="inline-flex cursor-default"
                  title={name.replace('_', ' ')}
                >
                  <Icon name={name} size={16} />
                </motion.span>
              ))}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
