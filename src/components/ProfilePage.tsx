import {
  CheckCircle2,
  Clock,
  History,
  Search,
  Settings,
  Swords,
} from 'lucide-react';
import { useState } from 'react';
import { SUBJECTS } from '../data/quizData';
import {
  BrainBattleState,
  Difficulty,
  QuizResultRecord,
  UserProfile,
} from '../types/brainbattle';
import { Modal } from './Modal';
import { ProfileCard } from './ProfileCard';
import { ResultCard } from './ResultCard';
import { XPBar } from './XPBar';

interface ProfilePageProps {
  state: BrainBattleState;
  onUpdateProfile: (next: UserProfile) => void;
  onOpenSettings: () => void;
}

export function ProfilePage({
  state,
  onUpdateProfile,
  onOpenSettings,
}: ProfilePageProps) {
  const [search, setSearch] = useState('');
  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('all');
  const [selectedHistory, setSelectedHistory] =
    useState<QuizResultRecord | null>(null);

  const filteredHistory = state.history.filter((item) => {
    const matchesSearch =
      item.quizName.toLowerCase().includes(search.toLowerCase()) ||
      item.subjectName.toLowerCase().includes(search.toLowerCase());
    const matchesSubject =
      subjectFilter === 'all' || item.subject === subjectFilter;
    const matchesDiff =
      difficultyFilter === 'all' ||
      item.difficulty === (difficultyFilter as Difficulty);
    return matchesSearch && matchesSubject && matchesDiff;
  });

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return m > 0 ? `${m}m ${s}s` : `${s}s`;
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-3">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-on-surface">
          Student Profile &amp; History
        </h1>
        <button
          type="button"
          onClick={onOpenSettings}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-surface-container-low hover:bg-surface-container-high border border-outline-variant/25 text-xs font-bold text-on-surface min-h-[40px]"
        >
          <Settings className="w-4 h-4 text-primary" />
          <span>Settings</span>
        </button>
      </div>

      {/* Editable Local Profile Card */}
      <ProfileCard
        profile={state.profile}
        totalXp={state.totalXp}
        dailyStreak={state.dailyStreak}
        onUpdateProfile={onUpdateProfile}
      />

      {/* Level Progress */}
      <XPBar totalXp={state.totalXp} dailyStreak={state.dailyStreak} />

      {/* Quiz History Section */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-on-surface">
              Quiz History
            </h2>
            <p className="text-xs text-on-surface-variant">
              Click any completed quiz to inspect full question-by-question results
            </p>
          </div>
          <span className="text-xs font-bold text-primary tabular-nums">
            {filteredHistory.length} {filteredHistory.length === 1 ? 'entry' : 'entries'}
          </span>
        </div>

        {/* Search & Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search quiz history..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/30 text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary"
            />
          </div>

          <select
            aria-label="Filter by subject"
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/30 text-sm text-on-surface focus:outline-none focus:border-primary"
          >
            <option value="all">All Subjects</option>
            <option value="mixed">Mixed Subjects</option>
            {SUBJECTS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by difficulty"
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/30 text-sm text-on-surface focus:outline-none focus:border-primary"
          >
            <option value="all">All Difficulties</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </div>

        {/* History List */}
        {filteredHistory.length === 0 ? (
          <div className="p-8 rounded-2xl bg-surface-container-low border border-outline-variant/25 text-center">
            <History className="w-9 h-9 text-outline mx-auto mb-2" />
            <div className="text-sm font-bold text-on-surface">
              {state.history.length === 0
                ? 'No quiz history recorded yet'
                : 'No history items match these filters'}
            </div>
            <p className="text-xs text-on-surface-variant mt-1">
              {state.history.length === 0
                ? 'Complete a quiz to save your scores, accuracy, and detailed answer reviews.'
                : 'Try clearing your search or selecting another subject filter.'}
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-2.5">
            {filteredHistory.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedHistory(item)}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-surface-container-low hover:bg-surface-container border border-outline-variant/25 text-left transition-colors"
              >
                <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-primary/15 text-primary flex items-center justify-center shrink-0">
                    {item.mode === 'battle' ? (
                      <Swords className="w-5 h-5" />
                    ) : (
                      <CheckCircle2 className="w-5 h-5" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="font-display text-sm sm:text-base font-bold text-on-surface truncate">
                      {item.quizName}
                    </div>
                    <div className="text-xs text-on-surface-variant flex flex-wrap items-center gap-1.5 mt-0.5 tabular-nums">
                      <span>{item.subjectName}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.difficulty}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {new Date(item.dateIso).toLocaleDateString(undefined, {
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-0.5">
                        <Clock className="w-3 h-3" />
                        {formatTime(item.timeTakenSec)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0 tabular-nums">
                  <div className="text-left sm:text-right">
                    <div className="text-sm font-bold text-on-surface">
                      {item.score} pts ({item.accuracy}%)
                    </div>
                    <div className="text-xs font-bold text-tertiary">
                      +{item.xpEarned} XP
                    </div>
                  </div>
                  <span className="text-xs font-bold text-primary">Details</span>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Detailed Quiz Results Modal */}
      <Modal
        isOpen={Boolean(selectedHistory)}
        onClose={() => setSelectedHistory(null)}
        title={selectedHistory?.quizName || 'Quiz Result'}
        subtitle={
          selectedHistory
            ? `Completed on ${new Date(selectedHistory.dateIso).toLocaleString()}`
            : undefined
        }
        maxWidthClass="max-w-2xl"
      >
        {selectedHistory && (
          <ResultCard
            result={selectedHistory}
            totalXp={state.totalXp}
            dailyStreak={state.dailyStreak}
            showActions={false}
          />
        )}
      </Modal>
    </div>
  );
}
