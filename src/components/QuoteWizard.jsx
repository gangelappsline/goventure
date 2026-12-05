import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PACKAGES } from '../data/siteData';
import { formatUSD } from '../lib/navigation';
import { EASE_SURFACE } from '../lib/motion';
import Icon from './Icon';
import MotionButton from './MotionButton';
import { useToast } from './Toast';

function toISODate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

const TODAY = new Date();
const TOMORROW_ISO = toISODate(new Date(TODAY.getTime() + 86400000));
const DEFAULT_TRIP_ISO = toISODate(new Date(TODAY.getTime() + 75 * 86400000));

function formatDisplayDate(iso) {
  if (!iso) return '';
  const parsed = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return iso;
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(parsed);
}

function Stepper({ label, icon, value, min = 0, max = 12, onChange }) {
  return (
    <div className="flex items-center justify-between rounded-md border border-light-outline-variant bg-light-surface px-3 py-2.5">
      <span className="inline-flex items-center gap-2 font-label text-label-md text-light-on-surface">
        <Icon name={icon} size={18} className="text-light-primary" />
        {label}
      </span>
      <div className="flex items-center gap-2">
        <motion.button
          type="button"
          whileTap={{ scale: 0.88 }}
          disabled={value <= min}
          onClick={() => onChange(Math.max(min, value - 1))}
          aria-label={`Decrease ${label}`}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-light-outline-variant text-light-primary transition-colors hover:bg-light-surface-container disabled:opacity-35"
        >
          <Icon name="remove" size={16} />
        </motion.button>
        <span className="w-6 text-center font-headline text-title-md tabular-nums text-light-on-surface">
          {value}
        </span>
        <motion.button
          type="button"
          whileTap={{ scale: 0.88 }}
          disabled={value >= max}
          onClick={() => onChange(Math.min(max, value + 1))}
          aria-label={`Increase ${label}`}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-light-outline-variant text-light-primary transition-colors hover:bg-light-surface-container disabled:opacity-35"
        >
          <Icon name="add" size={16} />
        </motion.button>
      </div>
    </div>
  );
}

export default function QuoteWizard({ initialParams, onClose }) {
  const { showToast } = useToast();
  const initialSlug = PACKAGES.some((p) => p.slug === initialParams?.package)
    ? initialParams.package
    : 'limitless';
  const initialPromo = ['EARLY15', 'CLICKGO150'].includes(initialParams?.promo)
    ? initialParams.promo
    : '';
  const isAdvice = initialParams?.intent === 'advice';

  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [pkgSlug, setPkgSlug] = useState(initialSlug);
  const [date, setDate] = useState(DEFAULT_TRIP_ISO);
  const [adults, setAdults] = useState(initialSlug === 'limitless' ? 2 : 2);
  const [children, setChildren] = useState(initialSlug === 'family' ? 2 : 0);
  const [promo, setPromo] = useState(initialPromo);
  const [paymentPlan, setPaymentPlan] = useState('deposit');
  const [form, setForm] = useState({ name: '', email: '', phone: '', notes: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [reference, setReference] = useState('');
  const rootRef = useRef(null);

  useEffect(() => {
    const scrollContainer = rootRef.current?.closest('[data-quote-scroll]');
    if (scrollContainer) {
      scrollContainer.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [step]);

  const pkg = useMemo(
    () => PACKAGES.find((p) => p.slug === pkgSlug) ?? PACKAGES[0],
    [pkgSlug],
  );

  const pricing = useMemo(() => {
    const base = adults * pkg.priceAdult + children * (pkg.priceChild ?? 0);
    const daysAhead = date
      ? Math.ceil((new Date(`${date}T12:00:00`) - new Date(`${TOMORROW_ISO}T00:00:00`)) / 86400000) + 1
      : 0;
    const earlyEligible = pkg.earlyBirdEligible && daysAhead >= 60;
    const discount = promo === 'EARLY15' && earlyEligible ? Math.round(base * 0.15) : 0;
    const excursionCredit = promo === 'CLICKGO150' ? 150 : 0;
    const total = Math.max(0, base - discount);
    const dueToday = paymentPlan === 'deposit' ? Math.round(total * 0.25) : total;
    const balance = total - dueToday;
    const balanceDate = date
      ? toISODate(new Date(new Date(`${date}T12:00:00`).getTime() - 20 * 86400000))
      : '';

    return {
      base,
      daysAhead,
      earlyEligible,
      discount,
      excursionCredit,
      total,
      dueToday,
      balance,
      balanceDate,
    };
  }, [adults, children, date, pkg, promo, paymentPlan]);

  const goNext = () => {
    if (!date || date < TOMORROW_ISO) {
      showToast('Please choose a future departure date', { icon: 'event' });
      return;
    }
    setDirection(1);
    setStep(1);
  };

  const goBack = () => {
    setDirection(-1);
    setStep(0);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (form.name.trim().length < 2) nextErrors.name = 'Please enter your full name';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      nextErrors.email = 'Enter a valid email address';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    window.setTimeout(() => {
      const ref = `GV-2026-${Math.floor(10000 + Math.random() * 90000)}`;
      setReference(ref);
      setSubmitting(false);
      setDirection(1);
      setStep(2);
      showToast(isAdvice ? 'Advisor request sent! We reply in under 5 minutes.' : 'Trip reserved! Check your inbox.', {
        icon: 'flight_takeoff',
      });
    }, 950);
  };

  const selectPackage = (slug) => {
    setPkgSlug(slug);
    if (slug === 'family' && children === 0) setChildren(2);
    if (promo === 'EARLY15' && !PACKAGES.find((p) => p.slug === slug)?.earlyBirdEligible) {
      setPromo('');
    }
  };

  const stepVariants = {
    enter: (dir) => ({ opacity: 0, x: dir > 0 ? 32 : -32 }),
    center: { opacity: 1, x: 0 },
    exit: (dir) => ({ opacity: 0, x: dir > 0 ? -32 : 32 }),
  };

  return (
    <div ref={rootRef} className="flex flex-col">
      {/* Progress indicator */}
      <div className="mb-5 flex items-center gap-2" aria-label={`Step ${Math.min(step + 1, 3)} of 3`}>
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex flex-1 items-center gap-2">
            <motion.div
              animate={{
                backgroundColor: i <= step ? (i === 2 ? '#FF7B00' : '#0B5C83') : '#E2E8F0',
              }}
              className="h-1.5 flex-1 rounded-full"
            />
          </div>
        ))}
        <span className="ml-1 font-label text-label-sm tabular-nums text-light-on-surface-variant">
          {step + 1}/3
        </span>
      </div>

      <AnimatePresence mode="wait" custom={direction} initial={false}>
        {step === 0 && (
          <motion.div
            key="step-trip"
            custom={direction}
            variants={stepVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.28, ease: EASE_SURFACE }}
            className="flex flex-col gap-5"
          >
            <div>
              <h3 className="font-headline text-headline-sm text-light-on-surface">
                {isAdvice ? 'Design your free advisory call' : '1. Pick your destination'}
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Transparent rates with flights, taxes &amp; hotel fees included.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3" role="radiogroup" aria-label="Select package">
              {PACKAGES.map((p) => {
                const selected = p.slug === pkgSlug;
                return (
                  <motion.button
                    key={p.slug}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => selectPackage(p.slug)}
                    className={`flex items-center gap-3 rounded-md border p-2.5 text-left transition-all sm:flex-col sm:items-stretch ${
                      selected
                        ? 'border-light-primary bg-light-surface-container ring-1 ring-light-primary'
                        : 'border-light-outline-variant bg-light-surface hover:border-light-primary/50'
                    }`}
                  >
                    <img
                      src={p.image}
                      alt=""
                      className="h-12 w-14 rounded-sm object-cover sm:h-20 sm:w-full"
                    />
                    <span className="flex flex-col gap-0.5">
                      <span className="font-label text-label-md text-light-on-surface">
                        {p.shortTitle}
                      </span>
                      <span className="font-body text-label-sm text-light-on-surface-variant">
                        {p.duration} · {formatUSD(p.priceAdult)}
                      </span>
                    </span>
                  </motion.button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">Departure date</span>
                <input
                  type="date"
                  value={date}
                  min={TOMORROW_ISO}
                  onChange={(e) => setDate(e.target.value)}
                  className="rounded-md border-light-outline-variant bg-light-surface px-3 py-2.5 font-body text-body-sm text-light-on-surface focus:border-light-primary focus:ring-light-primary"
                />
              </label>
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">Travelers</span>
                <Stepper label="Adults" icon="person" value={adults} min={1} onChange={setAdults} />
              </div>
              {pkg.priceChild !== null && (
                <div className="sm:col-span-2">
                  <Stepper
                    label="Children (4–16)"
                    icon="child_care"
                    value={children}
                    min={0}
                    max={6}
                    onChange={setChildren}
                  />
                </div>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-label text-label-md text-light-on-surface">Active promotion</span>
              <div className="flex flex-wrap gap-2">
                {[
                  { code: '', label: 'No promo' },
                  { code: 'EARLY15', label: 'EARLY15 · 15% OFF' },
                  { code: 'CLICKGO150', label: 'CLICKGO150 · $150 credit' },
                ].map((opt) => {
                  const active = promo === opt.code;
                  return (
                    <button
                      key={opt.code || 'none'}
                      type="button"
                      onClick={() => setPromo(opt.code)}
                      className={`rounded-full border px-3 py-1.5 font-mono text-label-sm transition-all ${
                        active
                          ? 'border-light-secondary bg-light-secondary-container text-light-on-secondary-container'
                          : 'border-light-outline-variant bg-light-surface text-light-on-surface-variant hover:border-light-primary'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
              {promo === 'EARLY15' && !pricing.earlyEligible && (
                <p className="flex items-center gap-1 font-body text-body-sm text-light-on-secondary-container">
                  <Icon name="info" size={16} />
                  {!pkg.earlyBirdEligible
                    ? 'EARLY15 applies to Limitless and Couples packages.'
                    : `Depart at least 60 days ahead to unlock 15% OFF (currently ${Math.max(0, pricing.daysAhead)} days).`}
                </p>
              )}
            </div>

            {/* Live Price Summary */}
            <div className="flex flex-col gap-2 rounded-lg border border-light-outline-variant bg-light-surface-container-low p-4 font-body text-body-sm">
              <div className="flex justify-between text-light-on-surface-variant">
                <span>Package subtotal</span>
                <span className="tabular-nums">{formatUSD(pricing.base)}</span>
              </div>
              {pricing.discount > 0 && (
                <div className="flex justify-between font-medium text-light-primary">
                  <span>Early Bird (EARLY15)</span>
                  <span className="tabular-nums">-{formatUSD(pricing.discount)}</span>
                </div>
              )}
              {pricing.excursionCredit > 0 && (
                <div className="flex justify-between font-medium text-light-primary">
                  <span>Excursion / suite credit</span>
                  <span className="tabular-nums">+{formatUSD(pricing.excursionCredit)} bonus</span>
                </div>
              )}
              <div className="flex items-baseline justify-between border-t border-light-outline-variant pt-2">
                <span className="font-title text-title-md text-light-on-surface">Total (taxes incl.)</span>
                <motion.span
                  key={pricing.total}
                  initial={{ scale: 1.08, color: '#FF7B00' }}
                  animate={{ scale: 1, color: '#0B5C83' }}
                  className="font-headline text-headline-md tabular-nums"
                >
                  {formatUSD(pricing.total)}
                </motion.span>
              </div>
              <p className="font-label text-label-sm text-light-on-surface-variant">
                Reserve today with just {formatUSD(Math.round(pricing.total * 0.25))} (25% down)
              </p>
            </div>

            <MotionButton variant="orange" fullWidth icon="arrow_forward" iconPosition="right" onClick={goNext}>
              Continue to traveler details
            </MotionButton>
          </motion.div>
        )}

        {step === 1 && (
          <motion.form
            key="step-details"
            custom={direction}
            variants={stepVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.28, ease: EASE_SURFACE }}
            onSubmit={handleSubmit}
            className="flex flex-col gap-4"
          >
            <div className="flex items-center justify-between gap-3 rounded-md bg-light-surface-container-low p-3">
              <div className="flex flex-col">
                <span className="font-label text-label-md text-light-primary">{pkg.title}</span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  {formatDisplayDate(date)} · {adults} adult{adults > 1 ? 's' : ''}
                  {pkg.priceChild !== null && children > 0 ? ` · ${children} child${children > 1 ? 'ren' : ''}` : ''}
                </span>
              </div>
              <button
                type="button"
                onClick={goBack}
                className="font-label text-label-sm text-light-primary underline-offset-4 hover:underline"
              >
                Edit
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5 sm:col-span-2">
                <span className="font-label text-label-md text-light-on-surface">Full name *</span>
                <input
                  type="text"
                  autoComplete="name"
                  placeholder="Alex Morgan"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="rounded-md border-light-outline-variant px-3 py-2.5 font-body text-body-sm focus:border-light-primary focus:ring-light-primary"
                />
                {errors.name && (
                  <span className="font-body text-label-sm text-light-error">{errors.name}</span>
                )}
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">Email *</span>
                <input
                  type="email"
                  autoComplete="email"
                  placeholder="alex@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="rounded-md border-light-outline-variant px-3 py-2.5 font-body text-body-sm focus:border-light-primary focus:ring-light-primary"
                />
                {errors.email && (
                  <span className="font-body text-label-sm text-light-error">{errors.email}</span>
                )}
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">WhatsApp (optional)</span>
                <input
                  type="tel"
                  autoComplete="tel"
                  placeholder="+52 55 0000 0000"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="rounded-md border-light-outline-variant px-3 py-2.5 font-body text-body-sm focus:border-light-primary focus:ring-light-primary"
                />
              </label>
              <label className="flex flex-col gap-1.5 sm:col-span-2">
                <span className="font-label text-label-md text-light-on-surface">
                  Anything we should tailor? (optional)
                </span>
                <textarea
                  rows={2}
                  placeholder="Dietary needs, room upgrades, celebrating a special occasion…"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className="rounded-md border-light-outline-variant px-3 py-2.5 font-body text-body-sm focus:border-light-primary focus:ring-light-primary"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2" role="radiogroup" aria-label="Payment option">
              {[
                {
                  id: 'deposit',
                  title: `25% down · ${formatUSD(Math.round(pricing.total * 0.25))}`,
                  subtitle: `Balance ${formatUSD(pricing.total - Math.round(pricing.total * 0.25))} by ${formatDisplayDate(pricing.balanceDate)}`,
                },
                {
                  id: 'full',
                  title: `Pay in full · ${formatUSD(pricing.total)}`,
                  subtitle: 'Or 0% APR monthly installments',
                },
              ].map((plan) => {
                const active = paymentPlan === plan.id;
                return (
                  <button
                    key={plan.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setPaymentPlan(plan.id)}
                    className={`flex flex-col items-start gap-0.5 rounded-md border p-3 text-left transition-all ${
                      active
                        ? 'border-light-primary bg-light-surface-container ring-1 ring-light-primary'
                        : 'border-light-outline-variant bg-light-surface hover:border-light-primary/50'
                    }`}
                  >
                    <span className="font-label text-label-md text-light-on-surface">{plan.title}</span>
                    <span className="font-body text-label-sm text-light-on-surface-variant">
                      {plan.subtitle}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="flex items-center justify-center gap-1.5 font-body text-label-sm text-light-on-surface-variant">
              <Icon name="lock" size={14} className="text-light-primary" />
              256-bit SSL encrypted · Free cancellation 30+ days before departure
            </p>

            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-between">
              <MotionButton type="button" variant="outline" icon="arrow_back" iconMotion="none" onClick={goBack}>
                Back
              </MotionButton>
              <MotionButton
                type="submit"
                variant="orange"
                icon={submitting ? 'progress_activity' : 'lock_open'}
                iconMotion={submitting ? 'none' : 'click'}
                disabled={submitting}
                className={submitting ? '[&_.material-symbols-outlined]:animate-spin' : ''}
              >
                {submitting
                  ? 'Securing your spot…'
                  : isAdvice
                    ? 'Request my free advisory'
                    : `Reserve · ${formatUSD(pricing.dueToday)} today`}
              </MotionButton>
            </div>
          </motion.form>
        )}

        {step === 2 && (
          <motion.div
            key="step-confirmed"
            custom={direction}
            variants={stepVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: EASE_SURFACE }}
            className="flex flex-col items-center gap-4 py-4 text-center"
          >
            <motion.div
              initial={{ scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 16 }}
              className="relative inline-flex rounded-full bg-light-surface-container p-4 text-light-primary"
            >
              <motion.span
                aria-hidden="true"
                initial={{ scale: 1, opacity: 0.5 }}
                animate={{ scale: 1.8, opacity: 0 }}
                transition={{ duration: 1.2, repeat: Infinity }}
                className="absolute inset-0 rounded-full bg-light-tertiary/40"
              />
              <Icon name="check_circle" size={48} filled />
            </motion.div>

            <div className="flex flex-col gap-1">
              <span className="font-mono text-mono-md text-light-secondary">{reference}</span>
              <h3 className="font-headline text-headline-md text-light-primary">
                {isAdvice ? 'Your advisor is on it!' : 'Your adventure is locked in!'}
              </h3>
              <p className="max-w-md text-pretty font-body text-body-md text-light-on-surface-variant">
                {isAdvice
                  ? `Thanks ${form.name.split(' ')[0]}! A dedicated GoVenture trip designer will reach out at ${form.email} within 5 minutes.`
                  : `Thanks ${form.name.split(' ')[0]}! We sent your digital vouchers, secure checkout link for ${formatUSD(pricing.dueToday)}, and 24/7 concierge contact to ${form.email}.`}
              </p>
            </div>

            <div className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-low p-4 text-left font-body text-body-sm">
              <div className="flex justify-between gap-4">
                <span className="text-light-on-surface-variant">Package</span>
                <span className="text-right font-medium text-light-on-surface">{pkg.shortTitle}</span>
              </div>
              <div className="mt-1.5 flex justify-between gap-4">
                <span className="text-light-on-surface-variant">Departure</span>
                <span className="font-medium text-light-on-surface">{formatDisplayDate(date)}</span>
              </div>
              <div className="mt-1.5 flex justify-between gap-4">
                <span className="text-light-on-surface-variant">Click Guarantee</span>
                <span className="inline-flex items-center gap-1 font-medium text-light-primary">
                  <Icon name="bolt" size={14} className="text-light-secondary" filled />
                  Active · 1-hour rebooking
                </span>
              </div>
            </div>

            <div className="flex w-full flex-col gap-2 sm:flex-row">
              <MotionButton
                href="https://wa.me/18005550194"
                variant="outline"
                icon="support_agent"
                fullWidth
              >
                WhatsApp concierge
              </MotionButton>
              <MotionButton variant="orange" fullWidth onClick={onClose}>
                Done
              </MotionButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
