import { useState } from 'react';
import { ONLINE_FRIENDS } from '../data/quizData';
import {
  ActivityItem,
  ArenaMode,
  FriendRival,
  QuizCategory,
  UserProfile,
} from '../types/brainbattle';

interface HomeDashboardProps {
  user: UserProfile;
  categories: QuizCategory[];
  activities: ActivityItem[];
  onStartQuiz: (mode: ArenaMode, categoryId: string, rival?: FriendRival) => void;
  onViewAllCategories: () => void;
}

export function HomeDashboard({
  user,
  categories,
  activities,
  onStartQuiz,
  onViewAllCategories,
}: HomeDashboardProps) {
  const [friendsModalOpen, setFriendsModalOpen] = useState(false);

  const weeklyPct = Math.min(100, Math.round((user.weeklyXp / user.weeklyGoal) * 100));
  const xpRemaining = Math.max(0, user.weeklyGoal - user.weeklyXp);
  const featuredCategories = categories.slice(0, 4);
  const onlineCount = ONLINE_FRIENDS.filter((f) => f.online).length;

  const toneStyles = (tone: QuizCategory['tone']) => {
    switch (tone) {
      case 'primary':
        return {
          glow: 'bg-primary/10',
          icon: 'text-primary',
          badge: 'bg-primary/15 text-primary',
          bar: 'bg-primary shadow-[0_0_8px_#4cd7f6]',
        };
      case 'secondary':
        return {
          glow: 'bg-secondary/15',
          icon: 'text-secondary',
          badge: 'bg-secondary-container/40 text-secondary',
          bar: 'bg-secondary shadow-[0_0_8px_#d0bcff]',
        };
      case 'primary-container':
        return {
          glow: 'bg-primary-container/20',
          icon: 'text-primary-fixed-dim',
          badge: 'bg-primary-container/20 text-primary-fixed-dim',
          bar: 'bg-primary-container shadow-[0_0_8px_#06b6d4]',
        };
      case 'tertiary':
        return {
          glow: 'bg-tertiary/15',
          icon: 'text-tertiary',
          badge: 'bg-tertiary-container/30 text-tertiary-fixed-dim',
          bar: 'bg-tertiary shadow-[0_0_8px_#ffb95f]',
        };
    }
  };

  return (
    <div className="flex flex-col w-full gap-6">
      {/* Top Greeting & Player Status */}
      <section className="flex flex-col gap-2 pt-1">
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-col min-w-0">
            <h1 className="font-display text-[26px] sm:text-3xl font-bold text-on-surface tracking-tight truncate">
              Hey, {user.name}! 👋
            </h1>
            <p className="text-[15px] text-on-surface-variant">
              Ready for today&apos;s academic challenge?
            </p>
          </div>

          <div className="flex flex-col items-end shrink-0 pl-2">
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-high shadow-[0_0_16px_rgba(76,215,246,0.28)]">
              <span className="material-symbols-outlined material-symbols-filled text-[16px] text-primary">
                military_tech
              </span>
              <span className="text-xs font-bold text-primary tracking-wide whitespace-nowrap">
                Lvl {user.level} {user.title}
              </span>
            </div>
            <span className="text-[11px] font-bold text-tertiary mt-1.5 flex items-center gap-1.5 tabular-nums">
              <span className="w-1.5 h-1.5 rounded-full bg-tertiary animate-pulse" />
              Season Rank #{user.seasonRank}
            </span>
          </div>
        </div>
      </section>

      {/* Hero Banner + Weekly Goal: Stacked on mobile, 12-col split on desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Hero Banner: Daily Academic Challenge */}
        <section className="lg:col-span-7 relative overflow-hidden rounded-2xl bg-gradient-to-br from-surface-container-high via-surface-container to-secondary-container/40 p-6 shadow-xl border border-outline-variant/20 flex flex-col justify-between">
          <div className="absolute -right-8 -top-8 w-44 h-44 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
          <div className="absolute -left-6 -bottom-6 w-36 h-36 rounded-full bg-secondary/15 blur-2xl pointer-events-none" />

          <div className="relative z-10 flex flex-col gap-4 h-full justify-between">
            <div className="flex items-center justify-between gap-2">
              <span className="px-2.5 py-1 rounded-full bg-primary/15 text-primary text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">bolt</span>
                Featured Blitz
              </span>
              <div className="flex items-center gap-1 text-tertiary text-xs font-bold bg-surface-container-lowest/65 px-2.5 py-1 rounded-full backdrop-blur-sm">
                <span className="material-symbols-outlined material-symbols-filled text-[16px] text-tertiary">
                  local_fire_department
                </span>
                <span>{user.streakDays}-Day Streak</span>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-on-surface leading-snug">
                Daily Challenge: Data Structures Blitz
              </h2>
              <p className="text-[13px] sm:text-sm text-on-surface-variant leading-relaxed">
                Master binary trees, graph traversals, and dynamic queues under tournament time-trial pressure.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 py-0.5">
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-container-lowest/70 text-on-surface backdrop-blur-sm">
                <span className="material-symbols-outlined material-symbols-filled text-[15px] text-primary">
                  diamond
                </span>
                <span className="text-[11px] font-bold text-primary-fixed-dim">+250 XP</span>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-container-lowest/70 text-on-surface-variant backdrop-blur-sm">
                <span className="material-symbols-outlined text-[15px]">timer</span>
                <span className="text-[11px] font-semibold">5 Mins</span>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-container-lowest/70 text-tertiary backdrop-blur-sm">
                <span className="material-symbols-outlined material-symbols-filled text-[15px] text-tertiary">
                  workspace_premium
                </span>
                <span className="text-[11px] font-bold text-tertiary-fixed-dim">
                  Varsity Token
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onStartQuiz('daily', 'data-structures')}
              className="group w-full mt-1 py-3.5 px-4 rounded-xl bg-gradient-to-r from-secondary-container via-primary-container to-primary text-on-primary text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_24px_rgba(76,215,246,0.35)] active:scale-[0.98] transition-transform min-h-[48px]"
            >
              <span>Start Quiz Now</span>
              <span className="material-symbols-outlined text-[20px] transition-transform group-hover:translate-x-1">
                play_arrow
              </span>
            </button>
          </div>
        </section>

        {/* Weekly XP Progress Widget */}
        <section className="lg:col-span-5 flex flex-col justify-between gap-4 p-5 sm:p-6 rounded-2xl bg-surface-container-low shadow-md border border-outline-variant/15">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-[18px] text-primary">
                  trending_up
                </span>
              </div>
              <span className="font-display text-lg font-bold text-on-surface">
                Weekly Goal
              </span>
            </div>

            <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-secondary-container/30 text-secondary text-[10px] font-bold">
              <span className="material-symbols-outlined text-[14px]">school</span>
              <span>Top 5% in University</span>
            </div>
          </div>

          <div className="flex flex-col gap-3 my-auto">
            <div className="flex items-baseline justify-between">
              <div className="flex items-baseline gap-1.5 tabular-nums">
                <span className="font-display text-2xl sm:text-3xl font-bold text-primary tracking-tight">
                  {user.weeklyXp.toLocaleString()}
                </span>
                <span className="text-[13px] text-on-surface-variant">
                  / {user.weeklyGoal.toLocaleString()} XP
                </span>
              </div>
              <span className="text-sm font-bold text-primary tabular-nums">{weeklyPct}%</span>
            </div>

            <div className="relative w-full h-3 rounded-full bg-surface-container-lowest overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-secondary via-primary-container to-primary shadow-[0_0_12px_rgba(76,215,246,0.7)] transition-all duration-500"
                style={{ width: `${weeklyPct}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-on-surface-variant text-[13px] pt-1">
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[15px] text-tertiary">flag</span>
                {xpRemaining > 0
                  ? `${xpRemaining.toLocaleString()} XP to Silver Tier IV`
                  : 'Silver Tier IV Unlocked!'}
              </span>
              <span className="text-[10px] font-semibold text-outline">Resets Sun 23:59</span>
            </div>
          </div>

          {/* Desktop Quick Stats Strip */}
          <div className="grid grid-cols-3 gap-2 pt-3 border-t border-outline-variant/20">
            <div className="flex flex-col">
              <span className="text-[11px] text-on-surface-variant">Accuracy</span>
              <span className="font-display text-base font-bold text-on-surface tabular-nums">
                {user.accuracyPct}%
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-[11px] text-on-surface-variant">Duels Won</span>
              <span className="font-display text-base font-bold text-primary tabular-nums">
                {user.duelsWon}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-[11px] text-on-surface-variant">Total XP</span>
              <span className="font-display text-base font-bold text-tertiary tabular-nums">
                {user.totalXp.toLocaleString()}
              </span>
            </div>
          </div>
        </section>
      </div>

      {/* Match Hub (2x2 on mobile, 4-col on desktop) */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-on-surface">Match Hub</h2>
          <span className="text-[10px] font-bold text-primary uppercase tracking-widest">
            Instant Queue
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Solo Practice */}
          <button
            type="button"
            onClick={onViewAllCategories}
            className="relative flex flex-col items-start p-4 rounded-xl bg-surface-container hover:bg-surface-container-high transition-colors text-left group border border-outline-variant/15"
          >
            <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center mb-2.5 group-active:scale-95 transition-transform">
              <span className="material-symbols-outlined text-[24px] text-primary">target</span>
            </div>
            <span className="font-display text-base sm:text-lg font-semibold text-on-surface leading-tight">
              Solo Practice
            </span>
            <span className="text-[13px] text-on-surface-variant mt-0.5">12 categories</span>
            <div className="absolute top-4 right-4">
              <span className="material-symbols-outlined text-[18px] text-outline-variant group-hover:text-primary transition-colors">
                chevron_right
              </span>
            </div>
          </button>

          {/* 1v1 Duel */}
          <button
            type="button"
            onClick={() => onStartQuiz('duel', 'computer-science', ONLINE_FRIENDS[0])}
            className="relative flex flex-col items-start p-4 rounded-xl bg-surface-container hover:bg-surface-container-high transition-colors text-left group overflow-hidden border border-outline-variant/15"
          >
            <div className="absolute -right-4 -bottom-4 w-16 h-16 rounded-full bg-error-container/20 blur-xl pointer-events-none" />
            <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center mb-2.5 group-active:scale-95 transition-transform">
              <span className="material-symbols-outlined text-[24px] text-error">
                sports_esports
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-display text-base sm:text-lg font-semibold text-on-surface leading-tight">
                1v1 Duel
              </span>
              <span className="w-2 h-2 rounded-full bg-error animate-ping" />
            </div>
            <span className="text-[13px] text-error mt-0.5 font-bold">Live Now</span>
            <div className="absolute top-4 right-4">
              <span className="material-symbols-outlined text-[18px] text-outline-variant group-hover:text-error transition-colors">
                chevron_right
              </span>
            </div>
          </button>

          {/* Friends */}
          <button
            type="button"
            onClick={() => setFriendsModalOpen(true)}
            className="relative flex flex-col items-start p-4 rounded-xl bg-surface-container hover:bg-surface-container-high transition-colors text-left group border border-outline-variant/15"
          >
            <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center mb-2.5 group-active:scale-95 transition-transform">
              <span className="material-symbols-outlined text-[24px] text-secondary">group</span>
            </div>
            <span className="font-display text-base sm:text-lg font-semibold text-on-surface leading-tight">
              Friends
            </span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="w-2 h-2 rounded-full bg-primary shadow-[0_0_6px_#4cd7f6]" />
              <span className="text-[13px] text-primary font-semibold">
                {onlineCount} online
              </span>
            </div>
            <div className="absolute top-4 right-4">
              <span className="material-symbols-outlined text-[18px] text-outline-variant group-hover:text-secondary transition-colors">
                chevron_right
              </span>
            </div>
          </button>

          {/* Daily Blitz */}
          <button
            type="button"
            onClick={() => onStartQuiz('daily', 'data-structures')}
            className="relative flex flex-col items-start p-4 rounded-xl bg-surface-container hover:bg-surface-container-high transition-colors text-left group border border-outline-variant/15"
          >
            <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center mb-2.5 group-active:scale-95 transition-transform">
              <span className="material-symbols-outlined text-[24px] text-tertiary">bolt</span>
            </div>
            <span className="font-display text-base sm:text-lg font-semibold text-on-surface leading-tight">
              Daily Blitz
            </span>
            <span className="text-[10px] text-tertiary font-bold uppercase tracking-wider mt-1">
              New Round
            </span>
            <div className="absolute top-4 right-4">
              <span className="material-symbols-outlined text-[18px] text-outline-variant group-hover:text-tertiary transition-colors">
                chevron_right
              </span>
            </div>
          </button>
        </div>
      </section>

      {/* Explore Categories */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <h2 className="font-display text-xl font-bold text-on-surface">
              Explore Categories
            </h2>
            <span className="text-[13px] text-on-surface-variant">
              Collegiate Tournament Ladders
            </span>
          </div>
          <button
            type="button"
            onClick={onViewAllCategories}
            className="text-xs font-bold text-primary hover:underline flex items-center gap-0.5 min-h-[36px] px-2"
          >
            <span>View All</span>
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </button>
        </div>

        {/* Horizontal scroll on mobile, 4-col grid on md+ */}
        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-3 overflow-x-auto md:overflow-visible pb-1 -mx-4 px-4 md:mx-0 md:px-0 no-scrollbar">
          {featuredCategories.map((cat) => {
            const st = toneStyles(cat.tone);
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onStartQuiz('solo', cat.id)}
                className="flex flex-col justify-between w-64 md:w-auto shrink-0 p-4 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors shadow-md relative overflow-hidden group text-left border border-outline-variant/15"
              >
                <div
                  className={`absolute -right-6 -bottom-6 w-24 h-24 rounded-full ${st.glow} blur-xl pointer-events-none`}
                />
                <div className="flex items-start justify-between w-full">
                  <div className="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center shadow-inner">
                    <span className={`material-symbols-outlined text-[26px] ${st.icon}`}>
                      {cat.icon}
                    </span>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold tabular-nums ${st.badge}`}
                  >
                    {cat.mastery}% Mastery
                  </span>
                </div>

                <div className="mt-4">
                  <h3 className="font-display text-lg font-semibold text-on-surface">
                    {cat.name}
                  </h3>
                  <p className="text-[13px] text-on-surface-variant mt-0.5 tabular-nums">
                    {cat.quizCount} Arena Quizzes
                  </p>
                </div>

                <div className="w-full bg-surface-container-lowest h-1.5 rounded-full mt-3 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${st.bar}`}
                    style={{ width: `${cat.mastery}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Recent Arena Activity Feed */}
      <section className="flex flex-col gap-3 mb-2">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-on-surface">
            Recent Arena Activity
          </h2>
          <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">
            Live Log
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {activities.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-3.5 p-4 rounded-xl bg-surface-container-low shadow-sm border border-outline-variant/10"
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                  item.tone === 'tertiary'
                    ? 'bg-tertiary/10 text-tertiary'
                    : item.tone === 'secondary'
                      ? 'bg-secondary/10 text-secondary'
                      : 'bg-primary/10 text-primary'
                }`}
              >
                <span className="material-symbols-outlined material-symbols-filled text-[22px]">
                  {item.icon}
                </span>
              </div>

              <div className="flex flex-col min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-base font-semibold text-on-surface truncate">
                    {item.title}
                  </span>
                  <span
                    className={`text-xs font-bold shrink-0 tabular-nums ${
                      item.tone === 'tertiary'
                        ? 'text-tertiary'
                        : item.tone === 'secondary'
                          ? 'text-secondary'
                          : 'text-primary'
                    }`}
                  >
                    {item.reward}
                  </span>
                </div>
                <p className="text-[13px] text-on-surface-variant truncate">{item.subtitle}</p>
              </div>

              <span className="text-[10px] font-semibold text-outline shrink-0">
                {item.timestamp}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Friends Challenge Modal */}
      {friendsModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setFriendsModalOpen(false)}
        >
          <div
            className="w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl bg-surface-container p-6 shadow-2xl border border-outline-variant/25"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1.5 bg-outline-variant rounded-full mx-auto mb-4 sm:hidden" />
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-display text-lg font-bold text-on-surface">
                  Challenge Varsity Friends
                </h2>
                <p className="text-xs text-on-surface-variant">
                  Launch a synchronous 1v1 duel against an online rival
                </p>
              </div>
              <button
                type="button"
                aria-label="Close friends modal"
                onClick={() => setFriendsModalOpen(false)}
                className="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant hover:text-on-surface"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            <div className="flex flex-col gap-2.5">
              {ONLINE_FRIENDS.map((friend) => (
                <div
                  key={friend.id}
                  className="flex items-center justify-between gap-3 p-3 rounded-xl bg-surface-container-low border border-outline-variant/15"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="relative w-10 h-10 rounded-full bg-secondary-container/50 text-secondary font-display font-bold text-sm flex items-center justify-center shrink-0">
                      {friend.avatarInitials}
                      <span
                        className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-surface-container-low ${
                          friend.online ? 'bg-primary' : 'bg-outline'
                        }`}
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-sm font-bold text-on-surface truncate">
                          {friend.name}
                        </span>
                        <span className="text-[10px] font-semibold text-primary">
                          Lvl {friend.level}
                        </span>
                      </div>
                      <p className="text-xs text-on-surface-variant truncate">
                        {friend.university} · {friend.specialty} ({friend.winRate}% WR)
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setFriendsModalOpen(false);
                      onStartQuiz('duel', 'computer-science', friend);
                    }}
                    className="px-3.5 py-2 rounded-lg bg-primary text-on-primary text-xs font-bold hover:opacity-90 transition-opacity shrink-0 min-h-[36px]"
                  >
                    Duel
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
