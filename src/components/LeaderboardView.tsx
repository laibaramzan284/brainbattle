import { useState } from 'react';
import { LeaderboardEntry } from '../types/brainbattle';

interface LeaderboardViewProps {
  entries: LeaderboardEntry[];
  userUniversity: string;
}

export function LeaderboardView({ entries, userUniversity }: LeaderboardViewProps) {
  const [scope, setScope] = useState<'national' | 'friends'>('national');

  const sorted = [...entries].sort((a, b) => b.xp - a.xp).map((e, i) => ({
    ...e,
    rank: i + 1,
  }));

  const displayed =
    scope === 'friends'
      ? sorted.filter((e) =>
          e.isCurrentUser || ['Maya R.', 'Alex M.', 'Liam K.', 'Zara T.'].includes(e.name)
        )
      : sorted;

  const topThree = displayed.slice(0, 3);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-on-surface">
            Collegiate Varsity Ladder
          </h1>
          <p className="text-sm text-on-surface-variant mt-0.5">
            Season 4 Standings · Representing {userUniversity}
          </p>
        </div>

        <div className="inline-flex p-1 rounded-xl bg-surface-container-lowest border border-outline-variant/20 self-start">
          <button
            type="button"
            onClick={() => setScope('national')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors min-h-[38px] ${
              scope === 'national'
                ? 'bg-surface-container-high text-primary'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            National Season
          </button>
          <button
            type="button"
            onClick={() => setScope('friends')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors min-h-[38px] ${
              scope === 'friends'
                ? 'bg-surface-container-high text-secondary'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Varsity Friends
          </button>
        </div>
      </div>

      {/* Top 3 Podium Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {topThree.map((entry, idx) => {
          const medalTone =
            idx === 0
              ? 'border-tertiary/50 bg-gradient-to-br from-surface-container-high to-tertiary-container/15'
              : idx === 1
                ? 'border-primary/40 bg-surface-container'
                : 'border-secondary/40 bg-surface-container';
          return (
            <div
              key={entry.id}
              className={`p-4 rounded-2xl border flex items-center justify-between gap-3 ${medalTone}`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center font-display font-extrabold text-base shrink-0 ${
                    idx === 0
                      ? 'bg-tertiary text-on-tertiary'
                      : idx === 1
                        ? 'bg-primary text-on-primary'
                        : 'bg-secondary text-on-secondary'
                  }`}
                >
                  #{entry.rank}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-display text-base font-bold text-on-surface truncate">
                      {entry.name}
                    </span>
                    {entry.isCurrentUser && (
                      <span className="text-[10px] font-bold text-primary">You</span>
                    )}
                  </div>
                  <p className="text-xs text-on-surface-variant truncate">
                    {entry.university} · Lvl {entry.level}
                  </p>
                </div>
              </div>
              <div className="text-right shrink-0">
                <span className="font-display text-sm font-bold text-primary tabular-nums block">
                  {entry.xp.toLocaleString()} XP
                </span>
                <span className="text-[10px] font-semibold text-tertiary tabular-nums">
                  {entry.streak}d streak
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Full Ranked Table */}
      <div className="rounded-2xl bg-surface-container-low border border-outline-variant/15 overflow-hidden">
        <div className="divide-y divide-outline-variant/15">
          {displayed.map((entry) => (
            <div
              key={entry.id}
              className={`flex items-center justify-between gap-4 px-4 sm:px-5 py-3.5 transition-colors ${
                entry.isCurrentUser
                  ? 'bg-primary/10 border-y border-primary/25'
                  : 'hover:bg-surface-container'
              }`}
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span
                  className={`w-7 font-display text-sm font-bold tabular-nums shrink-0 ${
                    entry.rank <= 3 ? 'text-tertiary' : 'text-on-surface-variant'
                  }`}
                >
                  #{entry.rank}
                </span>
                <div className="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center font-display text-xs font-bold text-primary shrink-0">
                  {entry.name.slice(0, 2).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-on-surface truncate">
                      {entry.name}
                    </span>
                    {entry.isCurrentUser && (
                      <span className="text-[10px] font-bold text-primary bg-primary/15 px-2 py-0.5 rounded-full">
                        You
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-on-surface-variant truncate block">
                    {entry.university} · Lvl {entry.level}
                  </span>
                </div>
              </div>

              <div className="text-right shrink-0">
                <span className="font-display text-sm font-bold text-on-surface tabular-nums block">
                  {entry.xp.toLocaleString()} XP
                </span>
                <span className="text-[11px] text-tertiary font-semibold tabular-nums">
                  {entry.streak}-day streak
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
