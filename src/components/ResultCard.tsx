import {
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Home,
  RotateCcw,
  Swords,
  Trophy,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import { ACHIEVEMENTS } from '../data/quizData';
import { QuizResultRecord } from '../types/brainbattle';
import { XPBar } from './XPBar';

interface ResultCardProps {
  result: QuizResultRecord;
  totalXp: number;
  dailyStreak: number;
  onPlayAgain?: () => void;
  onBackHome?: () => void;
  showActions?: boolean;
}

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m > 0 ? `${m}m ${s}s` : `${s}s`;
}

export function ResultCard({
  result,
  totalXp,
  dailyStreak,
  onPlayAgain,
  onBackHome,
  showActions = true,
}: ResultCardProps) {
  const [showReview, setShowReview] = useState(false);

  const summaryText =
    result.accuracy === 100
      ? 'Flawless run! You earned the Perfect Score +100 XP bonus.'
      : result.accuracy >= 80
        ? 'Outstanding command of the subject. Strong speed and accuracy.'
        : result.accuracy >= 60
          ? 'Solid session. Review missed explanations below to sharpen mastery.'
          : 'Good warm-up round. Revisit the explanations below and try again!';

  const unlockedObjects = ACHIEVEMENTS.filter((a) =>
    result.newlyUnlockedAchievements.includes(a.id)
  );

  return (
    <div className="flex flex-col gap-5">
      {/* Main Result Banner */}
      <div className="rounded-2xl bg-surface-container border border-outline-variant/30 p-6 sm:p-7 shadow-xl relative overflow-hidden">
        <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
        <div className="absolute -left-12 -bottom-12 w-48 h-48 rounded-full bg-secondary/15 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-2xl bg-surface-container-high border border-primary/30 flex items-center justify-center mb-3 shadow-md">
            {result.mode === 'battle' ? (
              <Swords className="w-8 h-8 text-primary" />
            ) : (
              <Trophy className="w-8 h-8 text-tertiary" />
            )}
          </div>

          <div className="text-xs font-bold uppercase tracking-wider text-primary">
            {result.subjectName} · {result.difficulty}
          </div>

          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-on-surface mt-1">
            {result.opponent
              ? result.opponent.wonByPlayer
                ? `Battle Won vs. ${result.opponent.name}!`
                : `Battle Complete vs. ${result.opponent.name}`
              : result.accuracy === 100
                ? 'Perfect Score!'
                : 'Quiz Complete!'}
          </h1>

          <p className="text-sm text-on-surface-variant mt-1.5 max-w-md">
            {summaryText}
          </p>

          {/* Simulated Opponent Score Comparison */}
          {result.opponent && (
            <div className="w-full max-w-md mt-5 p-4 rounded-xl bg-surface-container-low border border-outline-variant/25 flex items-center justify-between gap-4">
              <div className="text-left">
                <div className="text-xs text-on-surface-variant">You</div>
                <div className="font-display text-xl font-bold text-primary tabular-nums">
                  {result.score} pts
                </div>
                <div className="text-xs text-on-surface-variant tabular-nums">
                  {result.correctCount}/{result.questionCount} correct
                </div>
              </div>

              <div className="text-xs font-display font-bold uppercase tracking-widest text-on-surface-variant">
                VS
              </div>

              <div className="text-right">
                <div className="text-xs text-on-surface-variant">
                  {result.opponent.name} (Simulated)
                </div>
                <div className="font-display text-xl font-bold text-secondary tabular-nums">
                  {result.opponent.score} pts
                </div>
                <div className="text-xs text-on-surface-variant tabular-nums">
                  {result.opponent.correctCount}/{result.questionCount} correct
                </div>
              </div>
            </div>
          )}

          {/* Core Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full mt-6">
            <div className="p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/20">
              <div className="text-xs text-on-surface-variant">Total Score</div>
              <div className="font-display text-xl font-bold text-on-surface tabular-nums mt-0.5">
                {result.score}
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/20">
              <div className="text-xs text-on-surface-variant">Accuracy</div>
              <div className="font-display text-xl font-bold text-primary tabular-nums mt-0.5">
                {result.accuracy}%
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/20">
              <div className="text-xs text-on-surface-variant">XP Earned</div>
              <div className="font-display text-xl font-bold text-tertiary tabular-nums mt-0.5">
                +{result.xpEarned} XP
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/20">
              <div className="text-xs text-on-surface-variant">Time Taken</div>
              <div className="font-display text-xl font-bold text-secondary tabular-nums mt-0.5 flex items-center justify-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{formatTime(result.timeTakenSec)}</span>
              </div>
            </div>
          </div>

          {/* Correct / Incorrect / Unanswered Breakdown */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-4 text-xs font-semibold text-on-surface-variant tabular-nums">
            <span className="text-emerald-600 dark:text-emerald-400">
              {result.correctCount} Correct
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-error">{result.incorrectCount} Incorrect</span>
            <span aria-hidden="true">·</span>
            <span>{result.unansweredCount} Unanswered</span>
          </div>

          {/* XP Breakdown */}
          <div className="mt-3 text-xs text-on-surface-variant tabular-nums">
            XP Breakdown: {result.xpBreakdown.baseXp} accuracy +{' '}
            {result.xpBreakdown.completionBonus} completion
            {result.xpBreakdown.perfectBonus > 0 &&
              ` + ${result.xpBreakdown.perfectBonus} perfect`}
            {result.xpBreakdown.battleBonus > 0 &&
              ` + ${result.xpBreakdown.battleBonus} battle victory`}
          </div>
        </div>
      </div>

      {/* Level Progress */}
      <XPBar totalXp={totalXp} dailyStreak={dailyStreak} />

      {/* Newly Unlocked Achievements */}
      {unlockedObjects.length > 0 && (
        <div className="rounded-xl bg-surface-container-low border border-tertiary/40 p-4 flex flex-col gap-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-tertiary">
            <Award className="w-4 h-4" />
            <span>Achievements Unlocked This Session</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-1">
            {unlockedObjects.map((ach) => (
              <div
                key={ach.id}
                className="flex items-center justify-between gap-2 p-3 rounded-lg bg-surface-container border border-outline-variant/20"
              >
                <div>
                  <div className="text-sm font-bold text-on-surface">{ach.title}</div>
                  <div className="text-xs text-on-surface-variant">{ach.description}</div>
                </div>
                <span className="text-xs font-bold text-primary shrink-0">
                  +{ach.xpReward} XP
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      {showActions && (
        <div className="flex flex-col sm:flex-row gap-3">
          {onPlayAgain && (
            <button
              type="button"
              onClick={onPlayAgain}
              className="flex-1 py-3.5 px-5 rounded-xl bg-gradient-to-r from-secondary-container via-primary-container to-primary text-on-primary font-display font-bold text-sm flex items-center justify-center gap-2 shadow-lg active:scale-[0.99] transition-transform min-h-[48px]"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Play Again</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowReview((v) => !v)}
            className="flex-1 py-3.5 px-5 rounded-xl bg-surface-container-high hover:bg-surface-container-highest text-on-surface font-display font-bold text-sm flex items-center justify-center gap-2 border border-outline-variant/30 min-h-[48px]"
          >
            <span>Review Answers</span>
            {showReview ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </button>

          {onBackHome && (
            <button
              type="button"
              onClick={onBackHome}
              className="flex-1 py-3.5 px-5 rounded-xl bg-surface-container-low hover:bg-surface-container text-on-surface font-display font-bold text-sm flex items-center justify-center gap-2 border border-outline-variant/30 min-h-[48px]"
            >
              <Home className="w-4 h-4" />
              <span>Back to Home</span>
            </button>
          )}
        </div>
      )}

      {/* Expandable Review Answers Breakdown */}
      {(showReview || !showActions) && result.attempts.length > 0 && (
        <div className="flex flex-col gap-3">
          <h3 className="font-display text-base font-bold text-on-surface">
            Answer Review ({result.attempts.length} Questions)
          </h3>
          {result.attempts.map((attempt, idx) => (
            <div
              key={`${attempt.questionId}-${idx}`}
              className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/25 flex flex-col gap-2"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-sm font-bold text-on-surface">
                  {idx + 1}. {attempt.question}
                </span>
                {attempt.isCorrect ? (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                    Correct
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-error shrink-0">
                    <XCircle className="w-4 h-4" />
                    {attempt.timedOut && attempt.selectedIndex === null
                      ? 'Timed Out'
                      : 'Incorrect'}
                  </span>
                )}
              </div>

              <div className="text-xs text-on-surface-variant space-y-1">
                <div>
                  Your answer:{' '}
                  <span className="font-semibold text-on-surface">
                    {attempt.selectedIndex !== null
                      ? attempt.options[attempt.selectedIndex]
                      : 'No selection'}
                  </span>
                </div>
                {!attempt.isCorrect && (
                  <div>
                    Correct answer:{' '}
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                      {attempt.options[attempt.correctIndex]}
                    </span>
                  </div>
                )}
              </div>

              <p className="text-xs text-on-surface-variant bg-surface-container p-2.5 rounded-lg leading-relaxed">
                {attempt.explanation}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
