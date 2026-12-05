import { Reveal } from './Reveal';

export default function SectionHeader({
  title,
  subtitle,
  action,
  align = 'between',
  titleClassName = 'text-light-on-surface',
  className = '',
}) {
  if (align === 'center') {
    return (
      <Reveal className={`flex max-w-2xl flex-col gap-gutter-xs text-center ${className}`}>
        <h2 className={`font-headline text-headline-lg ${titleClassName}`}>{title}</h2>
        {subtitle && (
          <p className="font-body text-body-md text-light-on-surface-variant">{subtitle}</p>
        )}
      </Reveal>
    );
  }

  return (
    <Reveal
      className={`flex flex-col justify-between gap-gutter-md md:flex-row md:items-end ${className}`}
    >
      <div className="flex max-w-2xl flex-col gap-gutter-xs">
        <h2 className={`font-headline text-headline-lg ${titleClassName}`}>{title}</h2>
        {subtitle && (
          <p className="font-body text-body-md text-light-on-surface-variant">{subtitle}</p>
        )}
      </div>
      {action && <div className="max-w-full shrink-0 self-start md:self-auto">{action}</div>}
    </Reveal>
  );
}
