import { ArrowRight, LucideIcon } from 'lucide-react';

interface QuizCardProps {
  title: string;
  subtitle: string;
  metaText: string;
  icon: LucideIcon;
  tone?: 'primary' | 'secondary' | 'tertiary';
  actionLabel?: string;
  onClick: () => void;
}

export function QuizCard({
  title,
  subtitle,
  metaText,
  icon: Icon,
  tone = 'primary',
  actionLabel = 'Play',
  onClick,
}: QuizCardProps) {
  const iconStyles = {
    primary: 'bg-primary/15 text-primary',
    secondary: 'bg-secondary/15 text-secondary',
    tertiary: 'bg-tertiary/15 text-tertiary',
  }[tone];

  return (
    <button
      type="button"
      onClick={onClick}
      className="flex flex-col justify-between p-4 sm:p-5 rounded-xl bg-surface-container-low hover:bg-surface-container border border-outline-variant/25 transition-all text-left group min-h-[140px]"
    >
      <div className="flex items-start justify-between gap-3 w-full">
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${iconStyles}`}>
          <Icon className="w-5 h-5" />
        </div>
        <span className="text-xs font-semibold text-on-surface-variant">{metaText}</span>
      </div>

      <div className="mt-3">
        <h3 className="font-display text-base sm:text-lg font-bold text-on-surface">
          {title}
        </h3>
        <p className="text-xs sm:text-sm text-on-surface-variant mt-0.5">{subtitle}</p>
      </div>

      <div className="mt-3 flex items-center gap-1 text-xs font-bold text-primary">
        <span>{actionLabel}</span>
        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
      </div>
    </button>
  );
}
