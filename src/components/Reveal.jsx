import { motion } from 'motion/react';
import { EASE_SURFACE, fadeUp, staggerContainer } from '../lib/motion';

const DEFAULT_VIEWPORT = { once: true, amount: 0.15, margin: '0px 0px -48px 0px' };

export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 28,
  x = 0,
  duration = 0.65,
  as = 'div',
  viewport = DEFAULT_VIEWPORT,
  ...rest
}) {
  const Component = motion[as] || motion.div;
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={viewport}
      transition={{ duration, delay, ease: EASE_SURFACE }}
      {...rest}
    >
      {children}
    </Component>
  );
}

export function StaggerGroup({
  children,
  className = '',
  stagger = 0.08,
  delay = 0.04,
  as = 'div',
  viewport = DEFAULT_VIEWPORT,
  ...rest
}) {
  const Component = motion[as] || motion.div;
  return (
    <Component
      className={className}
      variants={staggerContainer(stagger, delay)}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      {...rest}
    >
      {children}
    </Component>
  );
}

export function StaggerItem({
  children,
  className = '',
  as = 'div',
  ...rest
}) {
  const Component = motion[as] || motion.div;
  return (
    <Component className={className} variants={fadeUp} {...rest}>
      {children}
    </Component>
  );
}

export default Reveal;
