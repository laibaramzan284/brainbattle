import { ReactNode, useState } from 'react';
import { EMBLEM_IMAGE_PATH } from '../data/quizData';
import { NotificationItem, ScreenId } from '../types/brainbattle';
import { BrandImage } from './BrandImage';

interface AppShellProps {
  activeTab: 'home' | 'play' | 'leaderboard' | 'profile';
  onNavigate: (tab: ScreenId) => void;
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onQuickStartDaily: () => void;
  userName: string;
  children: ReactNode;
}

const TAB_LABELS: Record<AppShellProps['activeTab'], string> = {
  home: 'Home',
  play: 'Play Hub',
  leaderboard: 'Leaderboard',
  profile: 'Profile',
};

export function AppShell({
  activeTab,
  onNavigate,
  notifications,
  onMarkAllRead,
  onQuickStartDaily,
  userName,
  children,
}: AppShellProps) {
  const [notifOpen, setNotifOpen] = useState(false);
  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <div className="bg-surface text-on-surface flex flex-col min-h-screen">
      {/* Top App Header */}
      <header className="fixed top-0 w-full z-40 pt-safe bg-surface/85 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.28)] border-b border-outline-variant/15">
        <div className="h-16 max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          {/* Brand Zone */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 text-left shrink-0"
          >
            <div className="w-9 h-9 rounded-lg overflow-hidden bg-surface-container-low border border-outline-variant/20 shrink-0">
              <BrandImage
                src={EMBLEM_IMAGE_PATH}
                alt="BrainBattle Logo"
                className="w-full h-full object-cover"
                fallbackIcon="psychology"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-lg font-bold tracking-tight text-on-surface leading-none whitespace-nowrap">
                BrainBattle
              </span>
              <span className="text-[10px] font-bold text-primary uppercase tracking-widest leading-none mt-1 md:hidden">
                {TAB_LABELS[activeTab]}
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-semibold"
          >
            {(['home', 'play', 'leaderboard', 'profile'] as const).map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => onNavigate(tab)}
                  className={`relative py-2 whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-primary'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <span>{TAB_LABELS[tab]}</span>
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-primary shadow-[0_0_8px_#4cd7f6]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0 relative">
            <button
              type="button"
              onClick={onQuickStartDaily}
              className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-secondary-container via-primary-container to-primary text-on-primary text-xs font-bold uppercase tracking-wider shadow-[0_0_16px_rgba(76,215,246,0.28)] hover:opacity-95 transition-opacity whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-[16px]">play_arrow</span>
              <span>Daily Blitz</span>
            </button>

            <button
              type="button"
              aria-label="Notifications"
              onClick={() => setNotifOpen((v) => !v)}
              className="relative w-11 h-11 flex items-center justify-center rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/60 transition-colors"
            >
              <span className="material-symbols-outlined text-[24px]">notifications</span>
              {unreadCount > 0 && (
                <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-tertiary shadow-[0_0_8px_rgba(255,185,95,0.8)]" />
              )}
            </button>

            <button
              type="button"
              aria-label={`Open ${userName}'s profile`}
              onClick={() => onNavigate('profile')}
              className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-on-primary font-bold text-sm shadow-sm hover:opacity-90 transition-opacity"
            >
              <span className="material-symbols-outlined text-[19px]">person</span>
            </button>

            {/* Notifications Popover */}
            {notifOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setNotifOpen(false)}
                />
                <div className="absolute right-0 top-14 z-50 w-80 sm:w-96 rounded-2xl bg-surface-container p-4 shadow-2xl border border-outline-variant/30">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-display text-sm font-bold text-on-surface">
                      Arena Alerts
                    </span>
                    {unreadCount > 0 && (
                      <button
                        type="button"
                        onClick={onMarkAllRead}
                        className="text-xs font-semibold text-primary hover:underline"
                      >
                        Mark all read
                      </button>
                    )}
                  </div>
                  <div className="flex flex-col gap-2 max-h-72 overflow-y-auto">
                    {notifications.map((n) => (
                      <div
                        key={n.id}
                        className={`flex items-start gap-3 p-3 rounded-xl transition-colors ${
                          n.unread ? 'bg-surface-container-high/90' : 'bg-surface-container-low'
                        }`}
                      >
                        <div className="w-8 h-8 rounded-lg bg-surface-container-lowest flex items-center justify-center shrink-0">
                          <span
                            className={`material-symbols-outlined text-[18px] ${
                              n.tone === 'tertiary'
                                ? 'text-tertiary'
                                : n.tone === 'secondary'
                                  ? 'text-secondary'
                                  : 'text-primary'
                            }`}
                          >
                            {n.icon}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-on-surface truncate">
                              {n.title}
                            </span>
                            <span className="text-[10px] text-outline shrink-0">{n.time}</span>
                          </div>
                          <p className="text-xs text-on-surface-variant mt-0.5 leading-snug">
                            {n.body}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex flex-col relative w-full pt-20 pb-24 md:pb-12 bg-surface min-h-screen">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6">{children}</div>
      </main>

      {/* Mobile Fixed Bottom Navigation Bar (matches Home_Dashboard.html) */}
      <nav
        aria-label="Mobile bottom navigation"
        className="md:hidden fixed bottom-0 w-full z-40 pb-safe bg-surface-container-lowest/90 backdrop-blur-xl shadow-[0_-4px_24px_rgba(0,0,0,0.45)] border-t border-outline-variant/15"
      >
        <div className="h-16 px-4 flex items-center justify-around">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className={`relative flex flex-col items-center justify-center min-w-[56px] min-h-[44px] gap-1 transition-all ${
              activeTab === 'home'
                ? 'text-primary'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <span className="material-symbols-outlined text-[22px]">home</span>
            <span className="text-[10px] font-bold tracking-wide">Home</span>
            {activeTab === 'home' && (
              <span className="absolute bottom-0.5 w-8 h-0.5 bg-primary rounded-full shadow-[0_0_10px_#4cd7f6]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => onNavigate('play')}
            className={`relative flex flex-col items-center justify-center min-w-[56px] min-h-[44px] gap-1 transition-all ${
              activeTab === 'play'
                ? 'text-primary'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <span className="material-symbols-outlined text-[24px] text-primary drop-shadow-[0_0_8px_rgba(76,215,246,0.6)]">
              sports_esports
            </span>
            <span className="text-[10px] font-bold tracking-wide text-primary">Play</span>
            {activeTab === 'play' && (
              <span className="absolute bottom-0.5 w-8 h-0.5 bg-primary rounded-full shadow-[0_0_10px_#4cd7f6]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => onNavigate('leaderboard')}
            className={`relative flex flex-col items-center justify-center min-w-[56px] min-h-[44px] gap-1 transition-all ${
              activeTab === 'leaderboard'
                ? 'text-primary'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <span className="material-symbols-outlined text-[22px]">trophy</span>
            <span className="text-[10px] font-bold tracking-wide">Leaderboard</span>
            {activeTab === 'leaderboard' && (
              <span className="absolute bottom-0.5 w-8 h-0.5 bg-primary rounded-full shadow-[0_0_10px_#4cd7f6]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => onNavigate('profile')}
            className={`relative flex flex-col items-center justify-center min-w-[56px] min-h-[44px] gap-1 transition-all ${
              activeTab === 'profile'
                ? 'text-primary'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <span className="material-symbols-outlined text-[22px]">person</span>
            <span className="text-[10px] font-bold tracking-wide">Profile</span>
            {activeTab === 'profile' && (
              <span className="absolute bottom-0.5 w-8 h-0.5 bg-primary rounded-full shadow-[0_0_10px_#4cd7f6]" />
            )}
          </button>
        </div>
      </nav>
    </div>
  );
}
