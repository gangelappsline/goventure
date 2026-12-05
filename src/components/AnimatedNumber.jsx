import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'motion/react';

export default function AnimatedNumber({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  duration = 1.6,
  className = '',
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(
    reduceMotion ? value.toFixed(decimals) : (0).toFixed(decimals),
  );

  useEffect(() => {
    if (!inView) return undefined;
    if (reduceMotion) {
      setDisplay(value.toFixed(decimals));
      return undefined;
    }
    const controls = animate(0, value, {
      duration,
      ease: [0.2, 0, 0, 1],
      onUpdate: (latest) => setDisplay(latest.toFixed(decimals)),
    });
    return () => controls.stop();
  }, [inView, value, decimals, duration, reduceMotion]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
