interface ProgressBarProps {
  value: number;
  max?: number;
  barClassName?: string;
  trackClassName?: string;
  heightClassName?: string;
  ariaLabel?: string;
}

export function ProgressBar({
  value,
  max = 100,
  barClassName = 'bg-gradient-to-r from-secondary-container via-primary-container to-primary shadow-[0_0_10px_rgba(76,215,246,0.45)]',
  trackClassName = 'bg-surface-container-lowest',
  heightClassName = 'h-2',
  ariaLabel = 'Progress',
}: ProgressBarProps) {
  const safeMax = max <= 0 ? 100 : max;
  const pct = Math.min(100, Math.max(0, Math.round((value / safeMax) * 100)));

  return (
    <div
      role="progressbar"
      aria-label={ariaLabel}
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      className={`w-full rounded-full overflow-hidden ${heightClassName} ${trackClassName}`}
    >
      <div
        className={`h-full rounded-full transition-all duration-300 ${barClassName}`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
