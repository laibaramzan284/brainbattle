import { QuizCategory, UserProfile } from '../types/brainbattle';

interface ProfileViewProps {
  user: UserProfile;
  categories: QuizCategory[];
  onReplayOnboarding: () => void;
  onSignOut: () => void;
}

export function ProfileView({
  user,
  categories,
  onReplayOnboarding,
  onSignOut,
}: ProfileViewProps) {
  const topMastery = [...categories].sort((a, b) => b.mastery - a.mastery).slice(0, 4);

  return (
    <div className="flex flex-col gap-6">
      {/* Scholar Identity Banner */}
      <section className="rounded-2xl bg-gradient-to-br from-surface-container-high via-surface-container to-secondary-container/30 p-6 border border-outline-variant/20 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-secondary-container to-primary flex items-center justify-center text-on-primary font-display text-2xl font-extrabold shadow-lg shrink-0">
              {user.name.slice(0, 2).toUpperCase()}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="font-display text-2xl font-bold text-on-surface truncate">
                  {user.name}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full bg-primary/15 text-primary text-xs font-bold">
                  Lvl {user.level} {user.title}
                </span>
              </div>
              <p className="text-sm text-on-surface-variant mt-0.5 truncate">
                {user.university} · {user.email}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onReplayOnboarding}
              className="px-3.5 py-2 rounded-xl bg-surface-container-highest hover:bg-surface-variant text-xs font-bold text-on-surface transition-colors min-h-[40px]"
            >
              Tour Arena
            </button>
            <button
              type="button"
              onClick={onSignOut}
              className="px-3.5 py-2 rounded-xl bg-error-container/35 hover:bg-error-container/50 text-xs font-bold text-error transition-colors min-h-[40px]"
            >
              Sign Out
            </button>
          </div>
        </div>

        {/* Stat Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-5 border-t border-outline-variant/20">
          <div className="p-3 rounded-xl bg-surface-container-lowest/60">
            <span className="text-[11px] text-on-surface-variant block">Season Rank</span>
            <span className="font-display text-xl font-bold text-tertiary tabular-nums">
              #{user.seasonRank}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-surface-container-lowest/60">
            <span className="text-[11px] text-on-surface-variant block">Total XP</span>
            <span className="font-display text-xl font-bold text-primary tabular-nums">
              {user.totalXp.toLocaleString()}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-surface-container-lowest/60">
            <span className="text-[11px] text-on-surface-variant block">Quizzes Played</span>
            <span className="font-display text-xl font-bold text-on-surface tabular-nums">
              {user.quizzesCompleted}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-surface-container-lowest/60">
            <span className="text-[11px] text-on-surface-variant block">Accuracy</span>
            <span className="font-display text-xl font-bold text-secondary tabular-nums">
              {user.accuracyPct}%
            </span>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Badges */}
        <section className="flex flex-col gap-3">
          <h2 className="font-display text-lg font-bold text-on-surface">
            Varsity Badges
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {user.badges.map((badge) => (
              <div
                key={badge.id}
                className={`p-4 rounded-xl border flex items-start gap-3 ${
                  badge.unlocked
                    ? 'bg-surface-container-low border-outline-variant/20'
                    : 'bg-surface-container-lowest/50 border-outline-variant/10 opacity-55'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    badge.unlocked
                      ? 'bg-tertiary/15 text-tertiary'
                      : 'bg-surface-container-high text-outline'
                  }`}
                >
                  <span className="material-symbols-outlined material-symbols-filled text-[22px]">
                    {badge.icon}
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-bold text-on-surface truncate">
                      {badge.name}
                    </span>
                    <span className="text-[10px] font-bold text-primary">
                      {badge.tier}
                    </span>
                  </div>
                  <p className="text-xs text-on-surface-variant mt-0.5 leading-snug">
                    {badge.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Top Disciplines Mastery */}
        <section className="flex flex-col gap-3">
          <h2 className="font-display text-lg font-bold text-on-surface">
            Strongest Disciplines
          </h2>
          <div className="flex flex-col gap-3 p-4 rounded-xl bg-surface-container-low border border-outline-variant/15">
            {topMastery.map((cat) => (
              <div key={cat.id} className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-on-surface">{cat.name}</span>
                  <span className="text-primary tabular-nums">{cat.mastery}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-surface-container-lowest overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-secondary-container via-primary-container to-primary"
                    style={{ width: `${cat.mastery}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
