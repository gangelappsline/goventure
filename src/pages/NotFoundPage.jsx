import { motion } from 'motion/react';
import Icon from '../components/Icon';
import MotionButton from '../components/MotionButton';

export default function NotFoundPage() {
  return (
    <div className="bg-light-surface py-section-lg">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-gutter-lg px-4 text-center">
        <motion.span
          animate={{ rotate: [0, 20, -20, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="inline-flex rounded-full bg-light-surface-container p-6 text-light-primary"
        >
          <Icon name="explore" size={64} />
        </motion.span>
        <div className="flex flex-col gap-gutter-sm">
          <span className="font-mono text-mono-md text-light-secondary">ERROR 404</span>
          <h1 className="text-balance font-display text-display-md-mobile text-light-primary md:text-display-md">
            Looks like you wandered off the map.
          </h1>
          <p className="text-pretty font-body text-body-lg text-light-on-surface-variant">
            The page you&apos;re looking for took an unexpected detour. Let&apos;s get your next
            adventure back on route in one click.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-gutter-md">
          <MotionButton to="/" variant="primary" icon="home">
            Back to home
          </MotionButton>
          <MotionButton
            to="/#packages"
            variant="orange"
            icon="flight_takeoff"
            iconMotion="takeoff"
          >
            Explore packages
          </MotionButton>
        </div>
      </div>
    </div>
  );
}
