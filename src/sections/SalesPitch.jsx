import MotionButton from '../components/MotionButton';
import { Reveal } from '../components/Reveal';

export default function SalesPitch() {
  return (
    <section className="bg-light-surface py-section-md">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-gutter-lg px-4 text-center sm:px-gutter-lg">
        <Reveal>
          <h2 className="text-balance font-headline text-headline-lg text-light-primary">
            We don&apos;t sell tickets—we craft memories that stay with you forever
          </h2>
        </Reveal>

        <Reveal
          delay={0.08}
          className="flex w-full flex-col gap-gutter-md rounded-xl border border-light-outline-variant bg-light-surface-container-low p-gutter-lg text-left sm:p-gutter-xl"
        >
          <p className="text-pretty font-body text-body-lg text-light-on-surface">
            Picture the ancient crunch of Perito Moreno glacier beneath your crampons on our{' '}
            <strong>Limitless</strong> expedition, or watching your kids&apos; eyes light up at
            spotting a wild sloth in Costa Rica while you unwind in volcanic hot springs on our{' '}
            <strong>Family</strong> getaway. Every excursion is personally vetted so you experience
            each destination from the inside—no endless lines, no generic tourist traps.
          </p>
          <p className="text-pretty font-body text-body-lg text-light-on-surface-variant">
            And if romance is calling, <strong>Couples</strong> invites you to toast with volcanic
            wine on the deck of a private catamaran as Santorini&apos;s sky turns vibrant orange. At
            GoVenture, we pair the speed of a single click with warm human curation so your only job
            is collecting unforgettable moments.
          </p>
        </Reveal>

        <Reveal delay={0.14}>
          <MotionButton
            section="#packages"
            variant="orange"
            size="lg"
            icon="flight_takeoff"
            iconMotion="takeoff"
          >
            I want these experiences
          </MotionButton>
        </Reveal>
      </div>
    </section>
  );
}
