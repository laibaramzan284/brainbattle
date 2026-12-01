import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string | number;
  sublabel?: string;
  icon: LucideIcon;
  tone?: 'primary' | 'secondary' | 'tertiary' | 'emerald';
}

export function StatCard({
  label,
  value,
  sublabel,
  icon: Icon,
  tone = 'primary',
}: StatCardProps) {
  const toneClasses = {
    primary: 'bg-primary/12 text-primary',
    secondary: 'bg-secondary/15 text-secondary',
    tertiary: 'bg-tertiary/15 text-tertiary',
    emerald: 'bg-emerald-500/15 text-emerald-500 dark:text-emerald-400',
  }[tone];

  return (
    <div className="flex flex-col justify-between p-4 rounded-xl bg-surface-container-low border border-outline-variant/25 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-on-surface-variant">{label}</span>
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${toneClasses}`}>
          <Icon className="w-4 h-4" />
        </div>
      </div>
      <div className="mt-2.5">
        <div className="font-display text-2xl font-bold text-on-surface tabular-nums">
          {value}
        </div>
        {sublabel && (
          <div className="text-xs text-on-surface-variant mt-0.5">{sublabel}</div>
        )}
      </div>
    </div>
  );
}
