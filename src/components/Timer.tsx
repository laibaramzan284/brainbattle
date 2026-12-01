import { Clock } from 'lucide-react';

interface TimerProps {
  secondsLeft: number;
  urgentThreshold?: number;
}

export function Timer({ secondsLeft, urgentThreshold = 5 }: TimerProps) {
  const isUrgent = secondsLeft <= urgentThreshold;

  return (
    <div
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-display font-bold tabular-nums transition-colors ${
        isUrgent
          ? 'bg-error-container/40 border-error/50 text-error animate-pulse'
          : 'bg-surface-container-high border-outline-variant/30 text-tertiary'
      }`}
    >
      <Clock className="w-3.5 h-3.5" />
      <span>00:{Math.max(0, secondsLeft).toString().padStart(2, '0')}s</span>
    </div>
  );
}
