import { Flame, Sparkles } from 'lucide-react';
import { computeLevelInfo } from '../utils/levelSystem';
import { ProgressBar } from './ProgressBar';

interface XPBarProps {
  totalXp: number;
  dailyStreak?: number;
  compact?: boolean;
}

export function XPBar({ totalXp, dailyStreak, compact = false }: XPBarProps) {
  const info = computeLevelInfo(totalXp);

  if (compact) {
    return (
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span className="text-primary font-display">Lvl {info.level}</span>
          <span className="text-on-surface-variant tabular-nums">
            {totalXp.toLocaleString()} XP
          </span>
        </div>
        <ProgressBar
          value={info.xpIntoLevel}
          max={info.xpRequiredForNext}
          heightClassName="h-1.5"
          ariaLabel="Level XP progress"
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2.5 p-4 rounded-xl bg-surface-container-low border border-outline-variant/30">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary/15 text-primary flex items-center justify-center shrink-0">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <div className="text-sm font-display font-bold text-on-surface">
              Level {info.level} · {info.title}
            </div>
            <div className="text-xs text-on-surface-variant tabular-nums">
              {info.xpIntoLevel.toLocaleString()} / {info.xpRequiredForNext.toLocaleString()} XP to Level {info.level + 1}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {typeof dailyStreak === 'number' && (
            <div className="flex items-center gap-1 text-xs font-bold text-tertiary tabular-nums">
              <Flame className="w-4 h-4" />
              <span>{dailyStreak}-Day Streak</span>
            </div>
          )}
          <span className="text-sm font-display font-bold text-primary tabular-nums">
            {info.progressPct}%
          </span>
        </div>
      </div>

      <ProgressBar
        value={info.xpIntoLevel}
        max={info.xpRequiredForNext}
        heightClassName="h-2.5"
        ariaLabel="XP toward next level"
      />
    </div>
  );
}
