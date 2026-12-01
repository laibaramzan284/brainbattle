import {
  Award,
  BookOpenCheck,
  CheckCircle2,
  Compass,
  Flame,
  Lock,
  Sparkles,
  Swords,
  Target,
  Timer,
  Zap,
} from 'lucide-react';
import { AchievementDef } from '../types/brainbattle';

interface AchievementCardProps {
  achievement: AchievementDef;
  unlocked: boolean;
}

const ICON_MAP = {
  Sparkles,
  Award,
  Target,
  Swords,
  Compass,
  Flame,
  Zap,
  Timer,
  BookOpenCheck,
};

export function AchievementCard({ achievement, unlocked }: AchievementCardProps) {
  const Icon =
    ICON_MAP[achievement.iconName as keyof typeof ICON_MAP] || Award;

  return (
    <div
      className={`flex items-start gap-3.5 p-4 rounded-xl border transition-all ${
        unlocked
          ? 'bg-surface-container-low border-primary/35 shadow-sm'
          : 'bg-surface-container-low/60 border-outline-variant/20 opacity-65'
      }`}
    >
      <div
        className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
          unlocked
            ? 'bg-tertiary/15 text-tertiary'
            : 'bg-surface-container-high text-outline'
        }`}
      >
        <Icon className="w-5 h-5" />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-sm sm:text-base font-bold text-on-surface truncate">
            {achievement.title}
          </h3>
          {unlocked ? (
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400 shrink-0">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Unlocked
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-on-surface-variant shrink-0">
              <Lock className="w-3.5 h-3.5" />
              Locked
            </span>
          )}
        </div>

        <p className="text-xs sm:text-sm text-on-surface-variant mt-0.5 leading-snug">
          {achievement.description}
        </p>

        <div className="text-xs font-bold text-primary mt-2 tabular-nums">
          +{achievement.xpReward} XP Milestone
        </div>
      </div>
    </div>
  );
}
