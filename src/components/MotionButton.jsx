import { forwardRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import Icon from './Icon';
import { useSectionNavigation } from '../hooks/useSectionNavigation';
import { SPRING_BUTTON } from '../lib/motion';

const MotionLink = motion.create(Link);

const VARIANTS = {
  orange:
    'bg-light-secondary text-light-on-secondary shadow-sm hover:shadow-[0_10px_24px_-8px_rgba(255,123,0,0.55)] focus-visible:ring-light-secondary',
  primary:
    'bg-light-primary text-light-on-primary hover:bg-light-primary-container shadow-sm hover:shadow-[0_10px_24px_-8px_rgba(11,92,131,0.5)] focus-visible:ring-light-primary',
  outline:
    'bg-light-surface text-light-primary border border-light-outline-variant hover:border-light-primary hover:bg-light-surface-container-low focus-visible:ring-light-primary',
  white:
    'bg-light-surface text-light-primary shadow-sm hover:shadow-md focus-visible:ring-light-surface',
  ghost:
    'bg-transparent text-light-primary hover:bg-light-surface-container focus-visible:ring-light-primary',
};

const SIZES = {
  sm: 'px-4 py-2 text-label-md',
  md: 'px-gutter-lg py-3 text-label-lg',
  lg: 'px-gutter-xl py-3.5 text-label-lg',
};

const ICON_HOVER = {
  nudge: 'group-hover/btn:translate-x-1',
  takeoff: 'group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 group-hover/btn:-rotate-12',
  click: 'group-hover/btn:scale-110 group-hover/btn:rotate-6',
  down: 'group-hover/btn:translate-y-0.5',
  none: '',
};

const MotionButton = forwardRef(function MotionButton(
  {
    children,
    variant = 'orange',
    size = 'md',
    icon,
    iconSize = 20,
    iconPosition = 'left',
    iconMotion = 'nudge',
    to,
    section,
    quote,
    href,
    onClick,
    className = '',
    fullWidth = false,
    shine = true,
    type = 'button',
    disabled = false,
    ariaLabel,
    state,
    ...rest
  },
  ref,
) {
  const { goToSection, openQuote } = useSectionNavigation();

  const classes = [
    'group/btn relative isolate inline-flex max-w-full items-center justify-center gap-gutter-sm overflow-hidden rounded-full font-label transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 max-[419px]:px-5 max-[419px]:py-3',
    VARIANTS[variant] || VARIANTS.orange,
    SIZES[size] || SIZES.md,
    fullWidth ? 'w-full' : '',
    disabled ? 'opacity-50 pointer-events-none' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const handleClick = (event) => {
    if (onClick) onClick(event);
    if (event.defaultPrevented) return;
    if (section) {
      event.preventDefault();
      goToSection(section);
    } else if (quote) {
      event.preventDefault();
      openQuote(typeof quote === 'object' ? quote : {});
    }
  };

  const content = (
    <>
      {shine && !disabled && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-full"
        >
          <span className="absolute -left-1/2 top-0 h-full w-1/3 -skew-x-[20deg] bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover/btn:translate-x-[450%]" />
        </span>
      )}
      {icon && iconPosition === 'left' && (
        <Icon
          name={icon}
          size={iconSize}
          className={`transition-transform duration-200 ease-out ${ICON_HOVER[iconMotion] ?? ICON_HOVER.nudge}`}
        />
      )}
      <span className="relative z-10 text-center min-[420px]:whitespace-nowrap">{children}</span>
      {icon && iconPosition === 'right' && (
        <Icon
          name={icon}
          size={iconSize}
          className={`transition-transform duration-200 ease-out ${ICON_HOVER[iconMotion] ?? ICON_HOVER.nudge}`}
        />
      )}
    </>
  );

  const motionProps = {
    ref,
    className: classes,
    onClick: handleClick,
    'aria-label': ariaLabel,
    whileHover: disabled ? undefined : { scale: 1.03, y: -1 },
    whileTap: disabled ? undefined : { scale: 0.965, y: 0 },
    transition: SPRING_BUTTON,
    ...rest,
  };

  if (to) {
    return (
      <MotionLink to={to} state={state} {...motionProps}>
        {content}
      </MotionLink>
    );
  }

  if (href) {
    const external = /^https?:|^mailto:|^tel:/.test(href);
    return (
      <motion.a
        href={href}
        {...(external && href.startsWith('http')
          ? { target: '_blank', rel: 'noopener noreferrer' }
          : {})}
        {...motionProps}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button type={type} disabled={disabled} {...motionProps}>
      {content}
    </motion.button>
  );
});

export default MotionButton;
