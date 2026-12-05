export const EASE_SURFACE = [0.2, 0, 0, 1];
export const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

export const SPRING_BUTTON = {
  type: 'spring',
  stiffness: 400,
  damping: 24,
};

export const SPRING_NAV = {
  type: 'spring',
  stiffness: 380,
  damping: 30,
};

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: EASE_SURFACE },
  },
};

export const staggerContainer = (stagger = 0.08, delay = 0.04) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger,
      delayChildren: delay,
    },
  },
});

export const pageTransition = {
  initial: { opacity: 0, y: 16 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: EASE_SURFACE },
  },
  exit: {
    opacity: 0,
    y: -12,
    transition: { duration: 0.25, ease: 'easeIn' },
  },
};
