import { Award, Gamepad2, Home, Trophy, User } from 'lucide-react';
import { NavPageId } from '../types/brainbattle';

interface BottomNavigationProps {
  activePage: NavPageId;
  onNavigate: (page: NavPageId) => void;
}

const ITEMS: Array<{ id: NavPageId; label: string; icon: typeof Home }> = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'play', label: 'Play', icon: Gamepad2 },
  { id: 'leaderboard', label: 'Ranks', icon: Trophy },
  { id: 'achievements', label: 'Awards', icon: Award },
  { id: 'profile', label: 'Profile', icon: User },
];

export function BottomNavigation({ activePage, onNavigate }: BottomNavigationProps) {
  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 pb-safe bg-surface-container-lowest/92 backdrop-blur-xl border-t border-outline-variant/25 shadow-[0_-4px_24px_rgba(0,0,0,0.25)]"
    >
      <div className="h-16 px-2 grid grid-cols-5 items-center max-w-2xl mx-auto">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`relative flex flex-col items-center justify-center min-h-[44px] gap-1 transition-colors ${
                isActive
                  ? 'text-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] font-bold tracking-wide">{item.label}</span>
              {isActive && (
                <span className="absolute bottom-0.5 w-7 h-0.5 rounded-full bg-primary" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
