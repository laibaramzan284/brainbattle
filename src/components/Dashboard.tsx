import {
  ArrowRight,
  Award,
  CheckCircle2,
  Flame,
  Gamepad2,
  HelpCircle,
  History,
  Play,
  Sparkles,
  Swords,
  Target,
  Trophy,
  Zap,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  getDailyChallengeConfig,
  SUBJECTS,
} from '../data/quizData';
import {
  BrainBattleState,
  Difficulty,
  NavPageId,
  QuizMode,
  QuizResultRecord,
  SubjectId,
} from '../types/brainbattle';
import { computeLevelInfo } from '../utils/levelSystem';
import { AchievementCard } from './AchievementCard';
import { QuizCard } from './QuizCard';
import { StatCard } from './StatCard';
import { SubjectCard } from './SubjectCard';
import { XPBar } from './XPBar';

interface DashboardProps {
  state: BrainBattleState;
  subjectProgress: Record<SubjectId, number>;
  onNavigate: (page: NavPageId) => void;
  onQuickStartQuiz: (params: {
    mode: QuizMode;
    subject: SubjectId | 'mixed';
    difficulty: Difficulty;
    count: number;
    title: string;
  }) => void;
  onStartDailyChallenge: () => void;
  onSelectSubject: (subjectId: SubjectId) => void;
  onInspectHistoryItem: (item: QuizResultRecord) => void;
}

export function Dashboard({
  state,
  subjectProgress,
  onNavigate,
  onQuickStartQuiz,
  onStartDailyChallenge,
  onSelectSubject,
  onInspectHistoryItem,
}: DashboardProps) {
  const lvl = computeLevelInfo(state.totalXp);
  const daily = getDailyChallengeConfig();

  const totalQuizzes = state.history.length;
  const averageAccuracy =
    totalQuizzes > 0
      ? Math.round(
          state.history.reduce((sum, r) => sum + r.accuracy, 0) / totalQuizzes
        )
      : 0;

  const recentHistory = state.history.slice(0, 4);

  return (
    <div className="flex flex-col gap-7">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-surface-container-high via-surface-container to-secondary-container/35 border border-outline-variant/30 p-6 sm:p-7 shadow-xl">
        <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-primary/15 blur-3xl pointer-events-none" />
        <div className="absolute -left-10 -bottom-12 w-48 h-48 rounded-full bg-secondary/20 blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 flex flex-col gap-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
              <Sparkles className="w-4 h-4" />
              <span>University Quiz Arena</span>
            </div>

            <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-on-surface tracking-tight leading-tight">
              Ready to challenge your brain?
            </h1>

            <p className="text-sm sm:text-base text-on-surface-variant max-w-xl">
              Practice across 8 academic disciplines, battle simulated university opponents, and level up your BrainBattle rank.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('play')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gradient-to-r from-secondary-container via-primary-container to-primary text-on-primary font-display font-bold text-sm shadow-[0_0_24px_rgba(76,215,246,0.35)] active:scale-[0.98] transition-transform min-h-[48px]"
              >
                <Play className="w-4 h-4" />
                <span>Start Quiz</span>
              </button>

              <button
                type="button"
                onClick={onStartDailyChallenge}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-surface-container-lowest/80 hover:bg-surface-container-highest text-on-surface border border-outline-variant/40 font-display font-bold text-sm transition-colors min-h-[48px]"
              >
                <Zap className="w-4 h-4 text-tertiary" />
                <span>Daily Challenge</span>
              </button>
            </div>
          </div>

          {/* Hero Level / Total XP / Daily Streak Panel */}
          <div className="lg:col-span-5 grid grid-cols-3 gap-2.5 sm:gap-3">
            <div className="p-3.5 rounded-xl bg-surface-container-lowest/75 border border-outline-variant/25 backdrop-blur-sm">
              <div className="text-[11px] font-semibold text-on-surface-variant">
                Current Level
              </div>
              <div className="font-display text-xl sm:text-2xl font-extrabold text-primary tabular-nums mt-1">
                Lvl {lvl.level}
              </div>
              <div className="text-[11px] text-on-surface-variant truncate mt-0.5">
                {lvl.title}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-surface-container-lowest/75 border border-outline-variant/25 backdrop-blur-sm">
              <div className="text-[11px] font-semibold text-on-surface-variant">
                Total XP
              </div>
              <div className="font-display text-xl sm:text-2xl font-extrabold text-secondary tabular-nums mt-1">
                {state.totalXp.toLocaleString()}
              </div>
              <div className="text-[11px] text-on-surface-variant truncate mt-0.5">
                {lvl.progressPct}% to Lvl {lvl.level + 1}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-surface-container-lowest/75 border border-outline-variant/25 backdrop-blur-sm">
              <div className="text-[11px] font-semibold text-on-surface-variant">
                Daily Streak
              </div>
              <div className="font-display text-xl sm:text-2xl font-extrabold text-tertiary tabular-nums mt-1 flex items-center gap-1">
                <Flame className="w-5 h-5" />
                <span>{state.dailyStreak}</span>
              </div>
              <div className="text-[11px] text-on-surface-variant truncate mt-0.5">
                {state.dailyStreak === 1 ? 'Day Active' : 'Days Active'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* XP Progress Bar */}
      <XPBar totalXp={state.totalXp} dailyStreak={state.dailyStreak} />

      {/* Statistics Row */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <StatCard
          label="Total Quizzes"
          value={totalQuizzes}
          sublabel="Completed sessions"
          icon={Gamepad2}
          tone="primary"
        />
        <StatCard
          label="Average Accuracy"
          value={`${averageAccuracy}%`}
          sublabel={totalQuizzes > 0 ? 'Across all attempts' : 'Play a quiz to track'}
          icon={Target}
          tone="emerald"
        />
        <StatCard
          label="Battles Won"
          value={state.battlesWon}
          sublabel="Simulated 1v1 victories"
          icon={Trophy}
          tone="tertiary"
        />
        <StatCard
          label="Questions Answered"
          value={state.questionsAnswered}
          sublabel="Total questions solved"
          icon={HelpCircle}
          tone="secondary"
        />
      </section>

      {/* Quick Play & Daily Challenge */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Quick Play */}
        <section className="lg:col-span-7 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg sm:text-xl font-bold text-on-surface">
              Quick Play
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('play')}
              className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
            >
              <span>All Modes</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <QuizCard
              title="Solo Practice"
              subtitle="Pick any subject, difficulty & length"
              metaText="5–15 Qs"
              icon={Target}
              tone="primary"
              actionLabel="Configure"
              onClick={() =>
                onQuickStartQuiz({
                  mode: 'solo',
                  subject: 'computer-science',
                  difficulty: 'Medium',
                  count: 5,
                  title: 'Quick Computer Science Solo',
                })
              }
            />
            <QuizCard
              title="Multiplayer Battle"
              subtitle="Compete live vs simulated rivals"
              metaText="1v1 Duel"
              icon={Swords}
              tone="secondary"
              actionLabel="Find Opponent"
              onClick={() => onNavigate('play')}
            />
            <QuizCard
              title="Daily Challenge"
              subtitle="Today’s featured 10-question blitz"
              metaText="+Bonus XP"
              icon={Zap}
              tone="tertiary"
              actionLabel="Launch"
              onClick={onStartDailyChallenge}
            />
          </div>
        </section>

        {/* Daily Challenge Highlight */}
        <section className="lg:col-span-5 flex flex-col gap-3">
          <h2 className="font-display text-lg sm:text-xl font-bold text-on-surface">
            Daily Challenge
          </h2>
          <div className="flex-1 flex flex-col justify-between p-5 rounded-2xl bg-gradient-to-br from-surface-container-high to-tertiary-container/15 border border-tertiary/30">
            <div>
              <div className="flex items-center justify-between gap-2 text-xs font-bold text-tertiary">
                <span className="inline-flex items-center gap-1 uppercase tracking-wider">
                  <Zap className="w-3.5 h-3.5" />
                  Featured Daily
                </span>
                <span>10 Questions · Medium</span>
              </div>
              <h3 className="font-display text-lg font-bold text-on-surface mt-2">
                {daily.title}
              </h3>
              <p className="text-xs sm:text-sm text-on-surface-variant mt-1">
                Complete today’s special quiz for +50 completion XP and +100 XP if you score 100%.
              </p>
            </div>

            <button
              type="button"
              onClick={onStartDailyChallenge}
              className="mt-4 w-full py-3 px-4 rounded-xl bg-tertiary text-on-secondary font-display font-bold text-sm flex items-center justify-center gap-2 hover:opacity-95 transition-opacity min-h-[44px]"
            >
              <Play className="w-4 h-4" />
              <span>Play Daily Challenge</span>
            </button>
          </div>
        </section>
      </div>

      {/* Choose Your Subject (All 8 Subjects) */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-on-surface">
              Choose Your Subject
            </h2>
            <p className="text-xs sm:text-sm text-on-surface-variant">
              8 university subjects · Tap any subject to start practicing
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('play')}
            className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
          >
            <span>Configure Quiz</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {SUBJECTS.map((subj) => (
            <SubjectCard
              key={subj.id}
              subject={subj}
              progressPct={subjectProgress[subj.id] ?? 0}
              onClick={() => onSelectSubject(subj.id)}
            />
          ))}
        </div>
      </section>

      {/* Bottom Split: Recent Activity & Achievements */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-on-surface">
              Recent Activity
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('profile')}
              className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
            >
              <span>Full History</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {recentHistory.length === 0 ? (
            <div className="p-6 rounded-xl bg-surface-container-low border border-outline-variant/25 text-center">
              <History className="w-8 h-8 text-outline mx-auto mb-2" />
              <div className="text-sm font-bold text-on-surface">No quizzes completed yet</div>
              <p className="text-xs text-on-surface-variant mt-1">
                Finish a Solo Practice, Multiplayer Battle, or Daily Challenge to see your results here.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-2.5">
              {recentHistory.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onInspectHistoryItem(item)}
                  className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-surface-container-low hover:bg-surface-container border border-outline-variant/25 text-left transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-primary/15 text-primary flex items-center justify-center shrink-0">
                      {item.mode === 'battle' ? (
                        <Swords className="w-5 h-5" />
                      ) : (
                        <CheckCircle2 className="w-5 h-5" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-on-surface truncate">
                        {item.quizName}
                      </div>
                      <div className="text-xs text-on-surface-variant truncate tabular-nums">
                        {item.subjectName} · {item.difficulty} · {item.accuracy}% accuracy
                      </div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-xs font-bold text-tertiary tabular-nums">
                      +{item.xpEarned} XP
                    </div>
                    <div className="text-[11px] text-on-surface-variant tabular-nums">
                      {item.score} pts
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Achievements Preview */}
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-on-surface">
              Achievements
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('achievements')}
              className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
            >
              <span>View All ({state.unlockedAchievementIds.length}/{ACHIEVEMENTS.length})</span>
              <Award className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex flex-col gap-2.5">
            {ACHIEVEMENTS.slice(0, 3).map((ach) => (
              <AchievementCard
                key={ach.id}
                achievement={ach}
                unlocked={state.unlockedAchievementIds.includes(ach.id)}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
