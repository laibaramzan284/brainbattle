import { Flame } from 'lucide-react';
import { LeaderboardPlayer } from '../types/brainbattle';
import { computeLevelInfo } from '../utils/levelSystem';

interface LeaderboardRowProps {
  rank: number;
  player: LeaderboardPlayer;
  xpValue: number;
}

export function LeaderboardRow({ rank, player, xpValue }: LeaderboardRowProps) {
  const lvl = computeLevelInfo(player.allTimeXp);

  return (
    <div
      className={`flex items-center justify-between gap-4 px-4 sm:px-5 py-3.5 transition-colors ${
        player.isCurrentUser
          ? 'bg-primary/12 border-y border-primary/30'
          : 'hover:bg-surface-container-high/50'
      }`}
    >
      <div className="flex items-center gap-3.5 min-w-0">
        <span
          className={`w-7 font-display text-sm font-bold tabular-nums shrink-0 ${
            rank <= 3 ? 'text-tertiary' : 'text-on-surface-variant'
          }`}
        >
          #{rank}
        </span>

        <div className="w-10 h-10 rounded-full bg-surface-container-high border border-outline-variant/25 flex items-center justify-center font-display text-sm font-bold text-primary shrink-0">
          {player.avatar}
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-on-surface truncate">
              {player.name}
            </span>
            {player.isCurrentUser && (
              <span className="text-[11px] font-bold text-primary">You</span>
            )}
          </div>
          <div className="text-xs text-on-surface-variant truncate">
            {player.university} · Lvl {lvl.level}
          </div>
        </div>
      </div>

      <div className="text-right shrink-0">
        <div className="font-display text-sm font-bold text-on-surface tabular-nums">
          {xpValue.toLocaleString()} XP
        </div>
        <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-tertiary tabular-nums">
          <Flame className="w-3 h-3" />
          <span>{player.streak}d</span>
        </div>
      </div>
    </div>
  );
}
