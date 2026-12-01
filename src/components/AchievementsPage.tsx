import { Award } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/quizData';
import { BrainBattleState } from '../types/brainbattle';
import { AchievementCard } from './AchievementCard';
import { ProgressBar } from './ProgressBar';

interface AchievementsPageProps {
  state: BrainBattleState;
}

export function AchievementsPage({ state }: AchievementsPageProps) {
  const unlockedCount = state.unlockedAchievementIds.length;

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-2xl bg-surface-container-low border border-outline-variant/25 p-5 sm:p-6 flex flex-col gap-4">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-tertiary/15 text-tertiary flex items-center justify-center shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-on-surface">
                Achievements
              </h1>
              <p className="text-sm text-on-surface-variant">
                Milestones unlock automatically as you complete quizzes, battles, and streaks
              </p>
            </div>
          </div>

          <div className="font-display text-lg font-bold text-primary tabular-nums">
            {unlockedCount} / {ACHIEVEMENTS.length} Unlocked
          </div>
        </div>

        <ProgressBar
          value={unlockedCount}
          max={ACHIEVEMENTS.length}
          heightClassName="h-2.5"
          ariaLabel="Achievements unlocked progress"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {ACHIEVEMENTS.map((ach) => (
          <AchievementCard
            key={ach.id}
            achievement={ach}
            unlocked={state.unlockedAchievementIds.includes(ach.id)}
          />
        ))}
      </div>
    </div>
  );
}
