import { useEffect, useMemo, useState } from 'react';
import { EMBLEM_IMAGE_PATH } from '../data/quizData';
import { ArenaSessionConfig } from '../types/brainbattle';
import { BrandImage } from './BrandImage';

interface QuizArenaProps {
  session: ArenaSessionConfig;
  userName: string;
  onExit: () => void;
  onComplete: (summary: {
    correctCount: number;
    totalQuestions: number;
    earnedXp: number;
    duelWon?: boolean;
    rivalScore?: number;
    playerScore: number;
  }) => void;
}

const QUESTION_DURATION_SEC = 18;
const LETTERS = ['A', 'B', 'C', 'D'] as const;

export function QuizArena({
  session,
  userName,
  onExit,
  onComplete,
}: QuizArenaProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [timedOut, setTimedOut] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(QUESTION_DURATION_SEC);
  const [isPaused, setIsPaused] = useState(false);
  const [exitConfirmOpen, setExitConfirmOpen] = useState(false);

  // Tactical Lifelines (1 of each per match, or 3 total tactical activations)
  const [usedFiftyFifty, setUsedFiftyFifty] = useState(false);
  const [usedHint, setUsedHint] = useState(false);
  const [usedFreeze, setUsedFreeze] = useState(false);
  const [eliminatedOptions, setEliminatedOptions] = useState<number[]>([]);
  const [hintVisible, setHintVisible] = useState(false);
  const [timerFrozen, setTimerFrozen] = useState(false);

  // Match scoring
  const [correctCount, setCorrectCount] = useState(0);
  const [earnedXp, setEarnedXp] = useState(0);
  const [rivalScore, setRivalScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const questions = session.questions;
  const totalQuestions = questions.length;
  const currentQuestion = questions[currentIndex];
  const isAnswered = selectedOption !== null || timedOut;

  // Remaining lifelines count
  const remainingLifelines = useMemo(() => {
    let count = 0;
    if (!usedFiftyFifty) count++;
    if (!usedHint) count++;
    if (!usedFreeze) count++;
    return count;
  }, [usedFiftyFifty, usedHint, usedFreeze]);

  // Countdown timer
  useEffect(() => {
    if (isFinished || isPaused || exitConfirmOpen || isAnswered || timerFrozen) {
      return;
    }

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          setTimedOut(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isFinished, isPaused, exitConfirmOpen, isAnswered, timerFrozen]);

  const handleSelectOption = (optionIdx: number) => {
    if (isAnswered || eliminatedOptions.includes(optionIdx)) return;

    setSelectedOption(optionIdx);
    const isCorrect = optionIdx === currentQuestion.correctIndex;

    if (isCorrect) {
      const speedBonus = Math.round(secondsLeft * 2);
      setCorrectCount((c) => c + 1);
      setEarnedXp((xp) => xp + session.bountyPerQuestion + speedBonus);
    }

    // In 1v1 Duel mode, simulate rival's answer for this question
    if (session.mode === 'duel') {
      const rivalHit = Math.random() < 0.72;
      if (rivalHit) {
        setRivalScore((s) => s + 1);
      }
    }
  };

  const handleUseFiftyFifty = () => {
    if (usedFiftyFifty || isAnswered) return;
    const wrongIndices = [0, 1, 2, 3].filter(
      (idx) => idx !== currentQuestion.correctIndex
    );
    const shuffled = [...wrongIndices].sort(() => Math.random() - 0.5);
    setEliminatedOptions(shuffled.slice(0, 2));
    setUsedFiftyFifty(true);
  };

  const handleUseHint = () => {
    if (usedHint || isAnswered) return;
    setHintVisible(true);
    setUsedHint(true);
  };

  const handleUseFreeze = () => {
    if (usedFreeze || isAnswered) return;
    setTimerFrozen(true);
    setUsedFreeze(true);
  };

  const handleNext = () => {
    if (currentIndex + 1 >= totalQuestions) {
      setIsFinished(true);
      return;
    }

    setCurrentIndex((i) => i + 1);
    setSelectedOption(null);
    setTimedOut(false);
    setSecondsLeft(QUESTION_DURATION_SEC);
    setEliminatedOptions([]);
    setHintVisible(false);
    setTimerFrozen(false);
  };

  const progressPct = Math.round(((currentIndex + 1) / totalQuestions) * 100);
  const accuracyPct = Math.round((correctCount / totalQuestions) * 100);
  const duelWon = session.mode === 'duel' ? correctCount >= rivalScore : undefined;

  if (isFinished) {
    return (
      <div className="bg-surface text-on-surface min-h-screen flex flex-col pt-safe pb-safe">
        <header className="w-full bg-surface/85 backdrop-blur-xl border-b border-outline-variant/15">
          <div className="h-16 max-w-3xl mx-auto px-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg overflow-hidden bg-surface-container-low">
                <BrandImage
                  src={EMBLEM_IMAGE_PATH}
                  alt="BrainBattle Logo"
                  className="w-full h-full object-cover"
                  fallbackIcon="psychology"
                />
              </div>
              <span className="font-display text-lg font-bold text-on-surface">
                Match Summary
              </span>
            </div>
            <span className="text-xs font-bold text-primary uppercase tracking-wider">
              {session.mode === 'duel' ? '1v1 Duel Complete' : 'Arena Complete'}
            </span>
          </div>
        </header>

        <main className="flex-1 flex items-center justify-center p-4 sm:p-6">
          <div className="w-full max-w-xl rounded-2xl bg-surface-container p-6 sm:p-8 shadow-2xl border border-outline-variant/25 relative overflow-hidden">
            <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-primary/15 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-secondary/15 blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-surface-container-high flex items-center justify-center mb-4 shadow-lg border border-primary/25">
                <span className="material-symbols-outlined material-symbols-filled text-[34px] text-tertiary">
                  {session.mode === 'duel'
                    ? duelWon
                      ? 'emoji_events'
                      : 'sports_esports'
                    : 'workspace_premium'}
                </span>
              </div>

              <span className="text-[11px] font-bold uppercase tracking-widest text-primary">
                {session.title}
              </span>

              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-on-surface mt-1">
                {session.mode === 'duel'
                  ? duelWon
                    ? `Victory over ${session.rival?.name || 'Rival'}!`
                    : `Close Match vs. ${session.rival?.name || 'Rival'}`
                  : accuracyPct >= 80
                    ? 'Masterful Performance!'
                    : 'Arena Round Complete!'}
              </h1>

              <p className="text-sm text-on-surface-variant mt-1.5">
                You answered {correctCount} of {totalQuestions} collegiate questions accurately.
              </p>

              {/* Score Metrics Grid */}
              <div className="grid grid-cols-3 gap-3 w-full mt-6">
                <div className="p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/15">
                  <span className="text-[11px] text-on-surface-variant block">Total XP</span>
                  <span className="font-display text-xl font-bold text-primary tabular-nums mt-0.5 block">
                    +{earnedXp}
                  </span>
                </div>
                <div className="p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/15">
                  <span className="text-[11px] text-on-surface-variant block">Accuracy</span>
                  <span className="font-display text-xl font-bold text-tertiary tabular-nums mt-0.5 block">
                    {accuracyPct}%
                  </span>
                </div>
                <div className="p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/15">
                  <span className="text-[11px] text-on-surface-variant block">
                    {session.mode === 'duel' ? 'Duel Score' : 'Score'}
                  </span>
                  <span className="font-display text-xl font-bold text-secondary tabular-nums mt-0.5 block">
                    {session.mode === 'duel'
                      ? `${correctCount} - ${rivalScore}`
                      : `${correctCount}/${totalQuestions}`}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 w-full mt-7">
                <button
                  type="button"
                  onClick={() =>
                    onComplete({
                      correctCount,
                      totalQuestions,
                      earnedXp,
                      duelWon,
                      rivalScore,
                      playerScore: correctCount,
                    })
                  }
                  className="flex-1 py-3.5 px-5 rounded-xl bg-gradient-to-r from-secondary-container via-primary-container to-primary text-on-primary font-bold text-sm flex items-center justify-center gap-2 shadow-[0_0_24px_rgba(76,215,246,0.35)] min-h-[48px]"
                >
                  <span>Claim +{earnedXp} XP & Return</span>
                  <span className="material-symbols-outlined text-[18px]">check_circle</span>
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="bg-surface text-on-surface flex flex-col min-h-screen pt-safe pb-safe">
      {/* Stack Header (matches Solo_Quiz_Arena.html) */}
      <header className="fixed top-0 w-full z-40 pt-safe bg-surface/85 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.25)] border-b border-outline-variant/15">
        <div className="h-16 max-w-3xl mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              aria-label="Go Back"
              onClick={() => setExitConfirmOpen(true)}
              className="w-11 h-11 flex items-center justify-center rounded-full text-on-surface hover:bg-surface-container-high/60 transition-colors shrink-0"
            >
              <span className="material-symbols-outlined text-[24px]">arrow_back</span>
            </button>
            <div className="w-7 h-7 rounded-md overflow-hidden bg-surface-container-low shrink-0">
              <BrandImage
                src={EMBLEM_IMAGE_PATH}
                alt="BrainBattle Logo"
                className="w-full h-full object-cover"
                fallbackIcon="psychology"
              />
            </div>
            <h1 className="font-display text-lg font-bold text-on-surface tracking-tight truncate">
              {session.mode === 'duel'
                ? `1v1 vs ${session.rival?.name || 'Rival'}`
                : 'Live Arena Match'}
            </h1>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden sm:inline text-xs font-semibold text-on-surface-variant">
              {userName}
            </span>
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary">
              <span className="material-symbols-outlined text-[18px]">person</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Arena Stage */}
      <main className="flex flex-col relative w-full pt-20 pb-10 bg-surface flex-1">
        <div className="w-full max-w-3xl mx-auto px-4 flex flex-col gap-4">
          {/* Top Gameplay HUD Strip */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Exit Match"
                onClick={() => setExitConfirmOpen(true)}
                className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface hover:bg-surface-variant active:scale-95 transition-transform shadow-sm"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
              <button
                type="button"
                aria-label="Pause Match"
                onClick={() => setIsPaused(true)}
                className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface hover:bg-surface-variant active:scale-95 transition-transform shadow-sm"
              >
                <span className="material-symbols-outlined text-[20px]">pause</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              {/* Live Countdown Timer */}
              <div
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-highest shadow-md ${
                  secondsLeft <= 5 && !isAnswered && !timerFrozen ? 'animate-pulse ring-1 ring-error' : ''
                }`}
              >
                <span
                  className={`material-symbols-outlined text-[16px] ${
                    timerFrozen
                      ? 'text-primary'
                      : secondsLeft <= 5
                        ? 'text-error'
                        : 'text-tertiary'
                  }`}
                >
                  {timerFrozen ? 'ac_unit' : 'timer'}
                </span>
                <span
                  className={`font-display text-xs tracking-wider font-bold tabular-nums ${
                    timerFrozen
                      ? 'text-primary'
                      : secondsLeft <= 5
                        ? 'text-error'
                        : 'text-tertiary'
                  }`}
                >
                  {timerFrozen
                    ? 'FROZEN'
                    : `00:${secondsLeft.toString().padStart(2, '0')}s`}
                </span>
              </div>

              {/* XP Bounty Chip */}
              <div className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-tertiary-container/20 shadow-sm">
                <span className="material-symbols-outlined material-symbols-filled text-tertiary-fixed-dim text-[16px]">
                  stars
                </span>
                <span className="text-xs text-tertiary font-bold tracking-wide tabular-nums">
                  +{session.bountyPerQuestion} XP
                </span>
              </div>
            </div>
          </div>

          {/* 1v1 Duel Live Scoreboard (when in Duel Mode) */}
          {session.mode === 'duel' && session.rival && (
            <div className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/20">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-primary">{userName}</span>
                <span className="font-display text-base font-extrabold text-on-surface tabular-nums">
                  {correctCount}
                </span>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-error">
                1v1 Live Duel
              </span>
              <div className="flex items-center gap-2">
                <span className="font-display text-base font-extrabold text-on-surface tabular-nums">
                  {rivalScore}
                </span>
                <span className="text-xs font-bold text-secondary">
                  {session.rival.name}
                </span>
              </div>
            </div>
          )}

          {/* Match Stepper Bar & Counter */}
          <div className="w-full flex flex-col gap-2 bg-surface-container-low p-3 rounded-xl border border-outline-variant/10">
            <div className="flex items-center justify-between text-on-surface-variant px-0.5">
              <div className="flex items-center gap-2">
                <span className="inline-flex w-2 h-2 rounded-full bg-primary animate-ping" />
                <span className="text-xs uppercase tracking-wider text-primary font-bold">
                  In Arena
                </span>
              </div>
              <span className="text-xs font-semibold text-on-surface tabular-nums">
                Question <span className="text-primary font-bold">{currentIndex + 1}</span> of{' '}
                {totalQuestions}
              </span>
            </div>

            <div className="w-full h-2 rounded-full bg-surface-container-highest overflow-hidden flex relative">
              <div
                className="h-full bg-gradient-to-r from-secondary-container via-primary to-primary-container rounded-full transition-all duration-300 shadow-[0_0_12px_rgba(76,215,246,0.6)]"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {/* Main Question Arena Tile */}
          <div className="relative w-full rounded-2xl bg-surface-container p-5 sm:p-6 shadow-xl overflow-hidden border border-outline-variant/15">
            <div className="absolute -right-12 -top-12 w-36 h-36 rounded-full bg-primary/10 blur-2xl pointer-events-none" />
            <div className="absolute -left-12 -bottom-12 w-36 h-36 rounded-full bg-secondary/10 blur-2xl pointer-events-none" />

            <div className="relative z-10 flex flex-col gap-3">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant">
                  <span className="material-symbols-outlined text-primary text-[14px]">
                    memory
                  </span>
                  <span className="text-[10px] uppercase tracking-wider font-semibold">
                    {currentQuestion.subjectLabel}
                  </span>
                </div>
                <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-tertiary-container/30 text-tertiary font-bold">
                  <span className="material-symbols-outlined text-[12px]">
                    signal_cellular_alt_2_bar
                  </span>
                  <span className="text-[10px] tracking-wider uppercase">
                    {currentQuestion.difficulty}
                  </span>
                </div>
              </div>

              <h2 className="font-display text-lg sm:text-xl font-semibold text-on-surface pt-1 leading-snug">
                {currentQuestion.prompt}
              </h2>
            </div>
          </div>

          {/* AI Hint Banner (when activated) */}
          {hintVisible && !isAnswered && (
            <div className="w-full rounded-xl bg-secondary-container/25 border border-secondary/35 p-3.5 flex items-start gap-2.5">
              <span className="material-symbols-outlined text-secondary text-[20px] shrink-0">
                psychology
              </span>
              <div className="flex flex-col gap-0.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                  AI Tactical Hint
                </span>
                <p className="text-xs sm:text-sm text-on-surface leading-relaxed">
                  {currentQuestion.aiHint}
                </p>
              </div>
            </div>
          )}

          {/* Answer Options Matrix */}
          <div className="flex flex-col gap-2.5 w-full">
            {currentQuestion.options.map((optionText, idx) => {
              const isEliminated = eliminatedOptions.includes(idx);
              const isCorrectOption = idx === currentQuestion.correctIndex;
              const isSelected = idx === selectedOption;

              let cardStyle =
                'bg-surface-container-high hover:bg-surface-variant text-on-surface border border-transparent';
              let badgeStyle = 'bg-surface-container-highest text-on-surface-variant';
              let textStyle = 'text-on-surface';

              if (isEliminated) {
                cardStyle =
                  'bg-surface-container-lowest/50 text-outline opacity-35 cursor-not-allowed border border-transparent';
              } else if (isAnswered) {
                if (isCorrectOption) {
                  cardStyle =
                    'bg-emerald-950/45 text-on-surface shadow-[0_0_20px_rgba(16,185,129,0.3)] border border-emerald-500/40 scale-[1.01]';
                  badgeStyle = 'bg-emerald-500 text-on-primary shadow-md';
                  textStyle = 'font-bold text-emerald-300';
                } else if (isSelected && !isCorrectOption) {
                  cardStyle =
                    'bg-error-container/35 text-error border border-error/40';
                  badgeStyle = 'bg-error text-on-error';
                  textStyle = 'font-semibold text-error';
                } else {
                  cardStyle =
                    'bg-surface-container-low text-on-surface-variant opacity-60 border border-transparent';
                }
              }

              return (
                <button
                  key={optionText}
                  type="button"
                  disabled={isAnswered || isEliminated}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full text-left relative flex items-center justify-between gap-3 p-3.5 sm:p-4 rounded-xl active:scale-[0.99] transition-all min-h-[60px] ${cardStyle}`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`w-10 h-10 shrink-0 rounded-lg font-display text-lg flex items-center justify-center font-bold ${badgeStyle}`}
                    >
                      {LETTERS[idx]}
                    </div>
                    <span className={`text-[15px] sm:text-base leading-snug ${textStyle}`}>
                      {optionText}
                    </span>
                  </div>

                  {isAnswered && isCorrectOption && (
                    <div className="flex items-center gap-1 shrink-0 px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400">
                      <span className="material-symbols-outlined text-[16px] font-bold">
                        check_circle
                      </span>
                      <span className="text-xs font-bold tracking-wide">Correct!</span>
                    </div>
                  )}

                  {isAnswered && isSelected && !isCorrectOption && (
                    <div className="flex items-center gap-1 shrink-0 px-2.5 py-1 rounded-full bg-error/20 text-error">
                      <span className="material-symbols-outlined text-[16px] font-bold">
                        cancel
                      </span>
                      <span className="text-xs font-bold tracking-wide">Missed</span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Educational Reveal / Explanation Module */}
          {isAnswered && (
            <div className="w-full rounded-xl bg-surface-container-low p-4 flex gap-3 items-start shadow-md border border-outline-variant/15">
              <div className="w-8 h-8 rounded-full bg-tertiary-container/30 text-tertiary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[18px]">lightbulb</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-xs font-bold text-tertiary uppercase tracking-wider">
                  {timedOut ? 'Time Expired — Key Takeaway' : 'Key Takeaway'}
                </span>
                <p className="text-[13px] sm:text-sm text-on-surface-variant leading-relaxed">
                  {currentQuestion.explanation}
                </p>
              </div>
            </div>
          )}

          {/* Tactical Lifelines Section */}
          <div className="flex flex-col gap-2 pt-1">
            <div className="flex items-center justify-between px-1">
              <span className="text-[10px] uppercase tracking-wider text-outline font-bold">
                Tournament Lifelines
              </span>
              <span className="text-[11px] text-secondary font-semibold tabular-nums">
                {remainingLifelines} Remaining
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {/* 50:50 */}
              <button
                type="button"
                disabled={usedFiftyFifty || isAnswered}
                onClick={handleUseFiftyFifty}
                className={`flex flex-col items-center justify-center gap-0.5 py-2.5 px-3 rounded-xl transition-all min-h-[60px] ${
                  usedFiftyFifty || isAnswered
                    ? 'opacity-40 cursor-not-allowed bg-surface-container-lowest text-outline'
                    : 'bg-surface-container-high hover:bg-surface-variant text-on-surface active:scale-95'
                }`}
              >
                <span className="font-display text-lg text-primary font-bold">50:50</span>
                <span className="text-[10px] font-semibold text-on-surface-variant">
                  Halve Odds
                </span>
              </button>

              {/* AI Hint */}
              <button
                type="button"
                disabled={usedHint || isAnswered}
                onClick={handleUseHint}
                className={`relative flex flex-col items-center justify-center gap-0.5 py-2.5 px-3 rounded-xl transition-all min-h-[60px] ${
                  usedHint || isAnswered
                    ? 'opacity-40 cursor-not-allowed bg-surface-container-lowest text-outline'
                    : 'bg-surface-container-high hover:bg-surface-variant text-on-surface active:scale-95 shadow-[0_0_12px_rgba(208,188,255,0.2)]'
                }`}
              >
                <span className="material-symbols-outlined text-secondary text-[20px]">
                  psychology
                </span>
                <span className="text-[10px] text-secondary font-semibold">AI Hint</span>
                {!usedHint && !isAnswered && (
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-secondary" />
                )}
              </button>

              {/* Time Freeze */}
              <button
                type="button"
                disabled={usedFreeze || isAnswered}
                onClick={handleUseFreeze}
                className={`flex flex-col items-center justify-center gap-0.5 py-2.5 px-3 rounded-xl transition-all min-h-[60px] ${
                  usedFreeze || isAnswered
                    ? 'opacity-40 cursor-not-allowed bg-surface-container-lowest text-outline'
                    : 'bg-surface-container-high hover:bg-surface-variant text-on-surface active:scale-95'
                }`}
              >
                <span className="material-symbols-outlined text-tertiary text-[20px]">
                  ac_unit
                </span>
                <span className="text-[10px] font-semibold text-on-surface-variant">
                  Freeze
                </span>
              </button>
            </div>
          </div>

          {/* Bottom Action CTA */}
          <div className="w-full pt-1">
            <button
              type="button"
              disabled={!isAnswered}
              onClick={handleNext}
              className={`w-full py-4 px-6 rounded-xl flex items-center justify-center gap-2 font-display text-sm font-bold transition-all min-h-[52px] ${
                isAnswered
                  ? 'bg-gradient-to-r from-secondary-container to-primary text-on-primary shadow-[0_0_24px_rgba(139,92,246,0.35)] active:scale-[0.98]'
                  : 'bg-surface-container-high text-on-surface-variant opacity-55 cursor-not-allowed'
              }`}
            >
              <span>
                {!isAnswered
                  ? 'Select an Answer Above'
                  : currentIndex + 1 >= totalQuestions
                    ? 'Finish Match'
                    : 'Next Question'}
              </span>
              <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
            </button>
          </div>
        </div>
      </main>

      {/* Pause Overlay */}
      {isPaused && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-sm rounded-2xl bg-surface-container p-6 text-center shadow-2xl border border-outline-variant/25">
            <div className="w-14 h-14 rounded-2xl bg-primary/15 text-primary flex items-center justify-center mx-auto mb-3">
              <span className="material-symbols-outlined text-[30px]">pause</span>
            </div>
            <h2 className="font-display text-xl font-bold text-on-surface">
              Match Paused
            </h2>
            <p className="text-sm text-on-surface-variant mt-1">
              Clock halted at 00:{secondsLeft.toString().padStart(2, '0')}s on Question{' '}
              {currentIndex + 1}.
            </p>
            <div className="flex flex-col gap-2.5 mt-6">
              <button
                type="button"
                onClick={() => setIsPaused(false)}
                className="w-full py-3 rounded-xl bg-primary text-on-primary font-bold text-sm"
              >
                Resume Match
              </button>
              <button
                type="button"
                onClick={onExit}
                className="w-full py-3 rounded-xl bg-surface-container-high text-on-surface-variant font-semibold text-sm hover:text-error"
              >
                Forfeit & Exit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Exit Confirmation Modal */}
      {exitConfirmOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-sm rounded-2xl bg-surface-container p-6 text-center shadow-2xl border border-outline-variant/25">
            <h2 className="font-display text-lg font-bold text-on-surface">
              Leave Live Arena Match?
            </h2>
            <p className="text-sm text-on-surface-variant mt-1.5">
              Exiting before completing all {totalQuestions} questions forfeits this round&apos;s XP bounty.
            </p>
            <div className="flex gap-2.5 mt-6">
              <button
                type="button"
                onClick={() => setExitConfirmOpen(false)}
                className="flex-1 py-3 rounded-xl bg-surface-container-high text-on-surface font-semibold text-sm"
              >
                Stay
              </button>
              <button
                type="button"
                onClick={onExit}
                className="flex-1 py-3 rounded-xl bg-error-container text-on-error-container font-bold text-sm"
              >
                Exit Match
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
