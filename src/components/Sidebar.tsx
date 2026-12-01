import {
  Award,
  Flame,
  Gamepad2,
  Home,
  Trophy,
  User,
} from 'lucide-react';
import { EMBLEM_IMAGE_PATH } from '../data/quizData';
import { NavPageId } from '../types/brainbattle';
import { BrandImage } from './BrandImage';
import { XPBar } from './XPBar';

interface SidebarProps {
  activePage: NavPageId;
  onNavigate: (page: NavPageId) => void;
  totalXp: number;
  dailyStreak: number;
}

const NAV_ITEMS: Array<{ id: NavPageId; label: string; icon: typeof Home }> = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'play', label: 'Play', icon: Gamepad2 },
  { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
  { id: 'achievements', label: 'Achievements', icon: Award },
  { id: 'profile', label: 'Profile', icon: User },
];

export function Sidebar({
  activePage,
  onNavigate,
  totalXp,
  dailyStreak,
}: SidebarProps) {
  return (
    <aside className="hidden lg:flex flex-col justify-between w-64 shrink-0 border-r border-outline-variant/25 bg-surface-container-low/80 backdrop-blur-xl min-h-screen sticky top-0 p-5">
      <div className="flex flex-col gap-6">
        {/* Brand */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-3 text-left"
        >
          <div className="w-10 h-10 rounded-xl overflow-hidden bg-surface-container border border-outline-variant/25 shrink-0">
            <BrandImage
              src={EMBLEM_IMAGE_PATH}
              alt="BrainBattle Logo"
              className="w-full h-full object-cover"
              fallbackIcon="psychology"
            />
          </div>
          <div>
            <span className="font-display text-lg font-extrabold text-on-surface tracking-tight block leading-none">
              BrainBattle
            </span>
            <span className="text-[11px] font-semibold text-primary mt-1 block">
              Academic Arena
            </span>
          </div>
        </button>

        {/* Nav Links */}
        <nav aria-label="Sidebar Navigation" className="flex flex-col gap-1.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all min-h-[44px] ${
                  isActive
                    ? 'bg-gradient-to-r from-secondary-container/25 to-primary/15 text-primary border border-primary/30 shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/60'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Sidebar Bottom XP & Streak Summary */}
      <div className="flex flex-col gap-3 p-3.5 rounded-xl bg-surface-container border border-outline-variant/20">
        <XPBar totalXp={totalXp} compact />
        <div className="flex items-center justify-between pt-2 border-t border-outline-variant/20 text-xs">
          <span className="text-on-surface-variant font-medium">Daily Streak</span>
          <span className="inline-flex items-center gap-1 font-bold text-tertiary tabular-nums">
            <Flame className="w-3.5 h-3.5" />
            {dailyStreak} {dailyStreak === 1 ? 'Day' : 'Days'}
          </span>
        </div>
      </div>
    </aside>
  );
}
