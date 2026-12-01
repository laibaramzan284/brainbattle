import { Bell, Settings } from 'lucide-react';
import { ReactNode, useState } from 'react';
import { EMBLEM_IMAGE_PATH } from '../data/quizData';
import { AppNotification, NavPageId, UserProfile } from '../types/brainbattle';
import { BottomNavigation } from './BottomNavigation';
import { BrandImage } from './BrandImage';
import { Sidebar } from './Sidebar';

interface AppLayoutProps {
  activePage: NavPageId;
  onNavigate: (page: NavPageId) => void;
  profile: UserProfile;
  totalXp: number;
  dailyStreak: number;
  notifications: AppNotification[];
  notificationsEnabled: boolean;
  onMarkAllRead: () => void;
  onOpenSettings: () => void;
  children: ReactNode;
}

export function AppLayout({
  activePage,
  onNavigate,
  profile,
  totalXp,
  dailyStreak,
  notifications,
  notificationsEnabled,
  onMarkAllRead,
  onOpenSettings,
  children,
}: AppLayoutProps) {
  const [notifOpen, setNotifOpen] = useState(false);
  const unreadCount = notificationsEnabled
    ? notifications.filter((n) => n.unread).length
    : 0;

  return (
    <div className="min-h-screen bg-surface text-on-surface flex">
      {/* Desktop Sidebar */}
      <Sidebar
        activePage={activePage}
        onNavigate={onNavigate}
        totalXp={totalXp}
        dailyStreak={dailyStreak}
      />

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="sticky top-0 z-30 pt-safe bg-surface/85 backdrop-blur-xl border-b border-outline-variant/20">
          <div className="h-16 max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="lg:hidden w-9 h-9 rounded-xl overflow-hidden bg-surface-container border border-outline-variant/25 shrink-0">
                <BrandImage
                  src={EMBLEM_IMAGE_PATH}
                  alt="BrainBattle Logo"
                  className="w-full h-full object-cover"
                  fallbackIcon="psychology"
                />
              </div>
              <div className="min-w-0">
                <div className="font-display text-sm sm:text-base font-bold text-on-surface truncate">
                  Welcome to BrainBattle! 👋
                </div>
                <div className="text-xs text-on-surface-variant truncate hidden sm:block">
                  Challenge Your Mind. Beat the Competition.
                </div>
              </div>
            </div>

            {/* Right Header Controls */}
            <div className="flex items-center gap-2 shrink-0 relative">
              <button
                type="button"
                aria-label="Notifications"
                onClick={() => setNotifOpen((v) => !v)}
                className="relative w-10 h-10 rounded-full flex items-center justify-center bg-surface-container-low hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface border border-outline-variant/25 transition-colors"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-tertiary" />
                )}
              </button>

              <button
                type="button"
                aria-label="Settings"
                onClick={onOpenSettings}
                className="w-10 h-10 rounded-full flex items-center justify-center bg-surface-container-low hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface border border-outline-variant/25 transition-colors"
              >
                <Settings className="w-5 h-5" />
              </button>

              <button
                type="button"
                aria-label={`Open ${profile.name} profile`}
                onClick={() => onNavigate('profile')}
                className="w-10 h-10 rounded-full bg-surface-container-high border border-primary/35 flex items-center justify-center text-lg hover:scale-105 transition-transform"
              >
                {profile.avatar}
              </button>

              {notifOpen && (
                <>
                  <div
                    className="fixed inset-0 z-30"
                    onClick={() => setNotifOpen(false)}
                  />
                  <div className="absolute right-0 top-12 z-40 w-80 rounded-2xl bg-surface-container border border-outline-variant/35 p-4 shadow-2xl">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-display text-sm font-bold text-on-surface">
                        Notifications
                      </span>
                      {unreadCount > 0 && (
                        <button
                          type="button"
                          onClick={onMarkAllRead}
                          className="text-xs font-bold text-primary hover:underline"
                        >
                          Mark all read
                        </button>
                      )}
                    </div>
                    {!notificationsEnabled ? (
                      <p className="text-xs text-on-surface-variant py-3">
                        Notifications are turned off in Settings.
                      </p>
                    ) : (
                      <div className="flex flex-col gap-2 max-h-64 overflow-y-auto">
                        {notifications.map((n) => (
                          <div
                            key={n.id}
                            className={`p-3 rounded-xl border ${
                              n.unread
                                ? 'bg-surface-container-high border-primary/25'
                                : 'bg-surface-container-low border-outline-variant/15'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-bold text-on-surface">
                                {n.title}
                              </span>
                              <span className="text-[10px] text-outline">{n.time}</span>
                            </div>
                            <p className="text-xs text-on-surface-variant mt-0.5">
                              {n.message}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        {/* Main Viewport */}
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 pb-24 lg:pb-10">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <BottomNavigation activePage={activePage} onNavigate={onNavigate} />
    </div>
  );
}
