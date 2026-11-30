import { useState } from 'react';
import { ONLINE_FRIENDS } from '../data/quizData';
import { ArenaMode, FriendRival, QuizCategory } from '../types/brainbattle';

interface PlayHubProps {
  categories: QuizCategory[];
  onStartQuiz: (mode: ArenaMode, categoryId: string, rival?: FriendRival) => void;
}

export function PlayHub({ categories, onStartQuiz }: PlayHubProps) {
  const [selectedMode, setSelectedMode] = useState<ArenaMode>('solo');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = categories.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.tagline.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-on-surface">
            Arena Mode &amp; Categories
          </h1>
          <p className="text-sm text-on-surface-variant mt-0.5">
            Select a match format and one of 12 collegiate disciplines
          </p>
        </div>

        {/* Mode Segmented Control */}
        <div className="inline-flex p-1 rounded-xl bg-surface-container-lowest border border-outline-variant/20 self-start">
          {(
            [
              { id: 'solo', label: 'Solo Practice', icon: 'target' },
              { id: 'duel', label: '1v1 Duel', icon: 'sports_esports' },
              { id: 'daily', label: 'Daily Blitz', icon: 'bolt' },
            ] as const
          ).map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => setSelectedMode(mode.id)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap min-h-[38px] ${
                selectedMode === mode.id
                  ? 'bg-surface-container-high text-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">{mode.icon}</span>
              <span>{mode.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative flex items-center rounded-xl bg-surface-container-low border border-outline-variant/20 focus-within:border-primary/60 transition-colors">
        <span className="material-symbols-outlined absolute left-3.5 text-on-surface-variant text-[20px]">
          search
        </span>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search academic disciplines (e.g. Physics, Algorithms, Law)..."
          className="w-full pl-11 pr-4 py-3 bg-transparent text-sm text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none"
        />
      </div>

      {/* Categories Grid */}
      {filtered.length === 0 ? (
        <div className="p-8 rounded-2xl bg-surface-container-low text-center border border-outline-variant/15">
          <span className="material-symbols-outlined text-[36px] text-outline mb-2">
            search_off
          </span>
          <p className="text-sm font-semibold text-on-surface">No matching disciplines</p>
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="mt-3 text-xs font-bold text-primary hover:underline"
          >
            Clear filter
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {filtered.map((cat) => {
            const accentClass =
              cat.tone === 'secondary'
                ? 'text-secondary bg-secondary-container/30'
                : cat.tone === 'tertiary'
                  ? 'text-tertiary bg-tertiary-container/25'
                  : 'text-primary bg-primary/15';

            const barClass =
              cat.tone === 'secondary'
                ? 'bg-secondary'
                : cat.tone === 'tertiary'
                  ? 'bg-tertiary'
                  : 'bg-primary';

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() =>
                  onStartQuiz(
                    selectedMode,
                    cat.id,
                    selectedMode === 'duel'
                      ? ONLINE_FRIENDS[Math.floor(Math.random() * 3)]
                      : undefined
                  )
                }
                className="flex flex-col justify-between p-4 rounded-xl bg-surface-container-low hover:bg-surface-container transition-all text-left border border-outline-variant/15 group"
              >
                <div className="flex items-start justify-between gap-2 w-full">
                  <div className="w-11 h-11 rounded-xl bg-surface-container-high flex items-center justify-center shrink-0">
                    <span
                      className={`material-symbols-outlined text-[24px] ${
                        cat.tone === 'secondary'
                          ? 'text-secondary'
                          : cat.tone === 'tertiary'
                            ? 'text-tertiary'
                            : 'text-primary'
                      }`}
                    >
                      {cat.icon}
                    </span>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold tabular-nums ${accentClass}`}
                  >
                    {cat.mastery}% Mastery
                  </span>
                </div>

                <div className="mt-3.5">
                  <h2 className="font-display text-lg font-semibold text-on-surface group-hover:text-primary transition-colors">
                    {cat.name}
                  </h2>
                  <p className="text-xs text-on-surface-variant mt-0.5 line-clamp-1">
                    {cat.tagline}
                  </p>
                </div>

                <div className="mt-4 w-full flex flex-col gap-2">
                  <div className="w-full h-1.5 rounded-full bg-surface-container-lowest overflow-hidden">
                    <div
                      className={`h-full rounded-full ${barClass}`}
                      style={{ width: `${cat.mastery}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-semibold text-on-surface-variant">
                    <span>{cat.quizCount} Arena Quizzes</span>
                    <span className="text-primary flex items-center gap-0.5 font-bold">
                      {selectedMode === 'duel' ? 'Find Rival' : 'Launch'}
                      <span className="material-symbols-outlined text-[14px]">
                        arrow_forward
                      </span>
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
