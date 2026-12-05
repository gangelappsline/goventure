export default function Icon({
  name,
  size = 20,
  className = '',
  filled = false,
  ariaHidden = true,
  label,
  style,
}) {
  return (
    <span
      className={`material-symbols-outlined shrink-0 select-none ${className}`}
      style={{
        fontSize: `${size}px`,
        ...(filled ? { fontVariationSettings: "'FILL' 1" } : {}),
        ...style,
      }}
      aria-hidden={ariaHidden ? 'true' : undefined}
      aria-label={!ariaHidden ? label : undefined}
      role={!ariaHidden ? 'img' : undefined}
    >
      {name}
    </span>
  );
}
