import { Trophy } from 'lucide-react';
import { useState } from 'react';
import { BrainBattleState, LeaderboardPlayer } from '../types/brainbattle';
import { computeLevelInfo } from '../utils/levelSystem';
import { LeaderboardRow } from './LeaderboardRow';

interface LeaderboardPageProps {
  state: BrainBattleState;
}

type LeaderboardTab = 'weekly' | 'all-time' | 'friends';

export function LeaderboardPage({ state }: LeaderboardPageProps) {
  const [tab, setTab] = useState<LeaderboardTab>('weekly');

  const currentUserEntry: LeaderboardPlayer = {
    id: 'current-user',
    name: state.profile.name,
    username: state.profile.username,
    university: state.profile.university,
    avatar: state.profile.avatar,
    weeklyXp: state.weeklyXp,
    allTimeXp: state.totalXp,
    streak: state.dailyStreak,
    isFriend: true,
    isCurrentUser: true,
  };

  const combined = [...state.leaderboardPlayers, currentUserEntry];
  const filtered =
    tab === 'friends' ? combined.filter((p) => p.isFriend) : combined;

  const sorted = [...filtered].sort((a, b) => {
    if (tab === 'all-time') return b.allTimeXp - a.allTimeXp;
    return b.weeklyXp - a.weeklyXp;
  });

  const topThree = sorted.slice(0, 3);
  const currentUserRank =
    sorted.findIndex((p) => p.isCurrentUser) + 1;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-on-surface">
            Leaderboard
          </h1>
          <p className="text-sm text-on-surface-variant mt-0.5">
            Your current rank: <strong className="text-primary">#{currentUserRank}</strong> · Updated live after every quiz
          </p>
        </div>

        <div className="inline-flex p-1 rounded-xl bg-surface-container-lowest border border-outline-variant/25 self-start">
          {(
            [
              { id: 'weekly', label: 'Weekly' },
              { id: 'all-time', label: 'All-Time' },
              { id: 'friends', label: 'Friends' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors min-h-[38px] ${
                tab === t.id
                  ? 'bg-surface-container-high text-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Top 3 Podium */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        {topThree.map((player, idx) => {
          const xp = tab === 'all-time' ? player.allTimeXp : player.weeklyXp;
          const lvl = computeLevelInfo(player.allTimeXp);
          const cardTone =
            idx === 0
              ? 'border-tertiary/50 bg-gradient-to-br from-surface-container-high to-tertiary-container/15'
              : idx === 1
                ? 'border-primary/45 bg-surface-container-low'
                : 'border-secondary/45 bg-surface-container-low';

          return (
            <div
              key={player.id}
              className={`p-4 rounded-2xl border flex items-center justify-between gap-3 ${cardTone} ${
                player.isCurrentUser ? 'ring-2 ring-primary/40' : ''
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center font-display font-extrabold text-sm shrink-0 ${
                    idx === 0
                      ? 'bg-tertiary text-on-secondary'
                      : idx === 1
                        ? 'bg-primary text-on-primary'
                        : 'bg-secondary text-on-secondary'
                  }`}
                >
                  #{idx + 1}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-base">{player.avatar}</span>
                    <span className="font-display text-sm font-bold text-on-surface truncate">
                      {player.name}
                    </span>
                  </div>
                  <div className="text-xs text-on-surface-variant truncate">
                    {player.university} · Lvl {lvl.level}
                  </div>
                </div>
              </div>

              <div className="text-right shrink-0">
                <div className="font-display text-sm font-bold text-primary tabular-nums">
                  {xp.toLocaleString()} XP
                </div>
                <div className="inline-flex items-center gap-1 text-[11px] text-tertiary font-semibold">
                  <Trophy className="w-3 h-3" />
                  <span>Top {idx + 1}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Full Rankings Table */}
      <div className="rounded-2xl bg-surface-container-low border border-outline-variant/25 overflow-hidden">
        <div className="divide-y divide-outline-variant/15">
          {sorted.map((player, idx) => (
            <LeaderboardRow
              key={player.id}
              rank={idx + 1}
              player={player}
              xpValue={tab === 'all-time' ? player.allTimeXp : player.weeklyXp}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
