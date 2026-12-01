import {
  ArrowLeft,
  ArrowRight,
  Check,
  Swords,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { selectQuizQuestions, SUBJECTS } from '../data/quizData';
import {
  Difficulty,
  QuestionAttempt,
  QuizMode,
  QuizQuestion,
  QuizResultRecord,
  SimulatedOpponent,
  SubjectId,
} from '../types/brainbattle';
import { playSoundEffect } from '../utils/sound';
import { AnswerOption } from './AnswerOption';
import { Modal } from './Modal';
import { ProgressBar } from './ProgressBar';
import { QuestionCard } from './QuestionCard';
import { ResultCard } from './ResultCard';
import { Timer } from './Timer';

interface QuizEngineProps {
  mode: QuizMode;
  subject: SubjectId | 'mixed';
  difficulty: Difficulty;
  questionCount: number;
  title: string;
  opponent?: SimulatedOpponent;
  soundEnabled: boolean;
  totalXp: number;
  dailyStreak: number;
  onFinishQuiz: (result: QuizResultRecord) => QuizResultRecord;
  onPlayAgain: () => void;
  onExitToHome: () => void;
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export function QuizEngine({
  mode,
  subject,
  difficulty,
  questionCount,
  title,
  opponent,
  soundEnabled,
  totalXp,
  dailyStreak,
  onFinishQuiz,
  onPlayAgain,
  onExitToHome,
}: QuizEngineProps) {
  const secondsPerQuestion =
    difficulty === 'Easy' ? 25 : difficulty === 'Medium' ? 20 : 15;

  const questions: QuizQuestion[] = useMemo(
    () => selectQuizQuestions({ subject, difficulty, count: questionCount }),
    [subject, difficulty, questionCount]
  );

  const [currentIdx, setCurrentIdx] = useState(0);
  const [draftSelections, setDraftSelections] = useState<Record<number, number>>({});
  const [submittedMap, setSubmittedMap] = useState<Record<number, QuestionAttempt>>({});
  const [secondsLeft, setSecondsLeft] = useState(secondsPerQuestion);
  const [exitModalOpen, setExitModalOpen] = useState(false);
  const [completedResult, setCompletedResult] = useState<QuizResultRecord | null>(null);

  // Simulated opponent live progress for Multiplayer Battle
  const [opponentCorrect, setOpponentCorrect] = useState(0);
  const [opponentProgressCount, setOpponentProgressCount] = useState(0);

  const quizStartRef = useRef<number>(Date.now());
  const questionStartRef = useRef<number>(Date.now());

  const currentQuestion = questions[currentIdx];
  const currentAttempt = submittedMap[currentIdx];
  const isCurrentSubmitted = Boolean(currentAttempt);
  const selectedOption = isCurrentSubmitted
    ? currentAttempt.selectedIndex
    : draftSelections[currentIdx] ?? null;

  const submittedCount = Object.keys(submittedMap).length;
  const playerCorrectCount = Object.values(submittedMap).filter((a) => a.isCorrect).length;
  const playerScore = playerCorrectCount * 100;

  // Simulated opponent realistic progression
  useEffect(() => {
    if (mode !== 'battle' || !opponent || completedResult) return;

    const scheduleStep = () => {
      const delayMs = 2800 + Math.random() * 4200;
      return window.setTimeout(() => {
        setOpponentProgressCount((prev) => {
          if (prev >= questions.length) return prev;
          const accuracyRate =
            difficulty === 'Easy'
              ? opponent.accuracyProfile + 0.05
              : difficulty === 'Hard'
                ? opponent.accuracyProfile - 0.1
                : opponent.accuracyProfile;
          if (Math.random() < accuracyRate) {
            setOpponentCorrect((c) => c + 1);
          }
          return prev + 1;
        });
      }, delayMs);
    };

    if (opponentProgressCount < questions.length) {
      const timerId = scheduleStep();
      return () => window.clearTimeout(timerId);
    }
  }, [mode, opponent, completedResult, opponentProgressCount, questions.length, difficulty]);

  const submitCurrentQuestion = useCallback(
    (timedOut = false) => {
      if (submittedMap[currentIdx]) return;

      const chosen = draftSelections[currentIdx] ?? null;
      const isCorrect = chosen !== null && chosen === currentQuestion.correctIndex;
      const elapsedForQ = Math.max(
        1,
        Math.round((Date.now() - questionStartRef.current) / 1000)
      );

      playSoundEffect(isCorrect ? 'correct' : 'incorrect', soundEnabled);

      const attempt: QuestionAttempt = {
        questionId: currentQuestion.id,
        question: currentQuestion.question,
        options: currentQuestion.options,
        correctIndex: currentQuestion.correctIndex,
        selectedIndex: chosen,
        isCorrect,
        timedOut,
        explanation: currentQuestion.explanation,
        timeSpentSec: Math.min(secondsPerQuestion, elapsedForQ),
      };

      setSubmittedMap((prev) => ({ ...prev, [currentIdx]: attempt }));
    },
    [
      submittedMap,
      currentIdx,
      draftSelections,
      currentQuestion,
      soundEnabled,
      secondsPerQuestion,
    ]
  );

  // Per-question countdown timer (runs only when viewing an unsubmitted question)
  useEffect(() => {
    if (completedResult || isCurrentSubmitted || exitModalOpen) return;

    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          submitCurrentQuestion(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(id);
  }, [completedResult, isCurrentSubmitted, exitModalOpen, submitCurrentQuestion]);

  const goToQuestion = (nextIdx: number) => {
    if (nextIdx < 0 || nextIdx >= questions.length) return;
    setCurrentIdx(nextIdx);
    questionStartRef.current = Date.now();
    if (!submittedMap[nextIdx]) {
      setSecondsLeft(secondsPerQuestion);
    }
  };

  const handleFinish = () => {
    const attempts: QuestionAttempt[] = questions.map((q, idx) => {
      if (submittedMap[idx]) return submittedMap[idx];
      return {
        questionId: q.id,
        question: q.question,
        options: q.options,
        correctIndex: q.correctIndex,
        selectedIndex: null,
        isCorrect: false,
        timedOut: false,
        explanation: q.explanation,
        timeSpentSec: 0,
      };
    });

    const correctCount = attempts.filter((a) => a.isCorrect).length;
    const unansweredCount = attempts.filter((a) => a.selectedIndex === null).length;
    const incorrectCount = attempts.length - correctCount - unansweredCount;
    const score = correctCount * 100;
    const accuracy = Math.round((correctCount / attempts.length) * 100);
    const totalTimeSec = Math.max(
      1,
      Math.round((Date.now() - quizStartRef.current) / 1000)
    );

    // Finalize simulated opponent remaining questions if player finished faster
    let finalOpponentCorrect = opponentCorrect;
    if (mode === 'battle' && opponent) {
      const remaining = questions.length - opponentProgressCount;
      for (let i = 0; i < remaining; i++) {
        if (Math.random() < opponent.accuracyProfile) {
          finalOpponentCorrect++;
        }
      }
    }
    const opponentScore = finalOpponentCorrect * 100;
    const wonBattle = mode === 'battle' ? score >= opponentScore : false;

    const baseXp = correctCount * 25;
    const completionBonus = 50;
    const perfectBonus = accuracy === 100 ? 100 : 0;
    const battleBonus = mode === 'battle' && wonBattle ? 75 : 0;
    const xpEarned = baseXp + completionBonus + perfectBonus + battleBonus;

    const subjName =
      subject === 'mixed'
        ? 'Mixed Subjects'
        : SUBJECTS.find((s) => s.id === subject)?.name || 'Academic Quiz';

    const draftRecord: QuizResultRecord = {
      id: `quiz-${Date.now()}`,
      quizName: title,
      mode,
      subject,
      subjectName: subjName,
      difficulty,
      questionCount: questions.length,
      score,
      correctCount,
      incorrectCount,
      unansweredCount,
      accuracy,
      timeTakenSec: totalTimeSec,
      xpEarned,
      xpBreakdown: {
        baseXp,
        completionBonus,
        perfectBonus,
        battleBonus,
      },
      dateIso: new Date().toISOString(),
      opponent:
        mode === 'battle' && opponent
          ? {
              name: opponent.name,
              university: opponent.university,
              avatar: opponent.avatar,
              score: opponentScore,
              correctCount: finalOpponentCorrect,
              wonByPlayer: wonBattle,
            }
          : undefined,
      attempts,
      newlyUnlockedAchievements: [],
    };

    const saved = onFinishQuiz(draftRecord);
    setCompletedResult(saved);
  };

  if (completedResult) {
    return (
      <div className="min-h-screen bg-surface text-on-surface py-6 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <ResultCard
            result={completedResult}
            totalXp={totalXp}
            dailyStreak={dailyStreak}
            onPlayAgain={onPlayAgain}
            onBackHome={onExitToHome}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col">
      {/* Arena Header */}
      <header className="sticky top-0 z-30 pt-safe bg-surface/85 backdrop-blur-xl border-b border-outline-variant/25">
        <div className="h-16 max-w-3xl mx-auto px-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              aria-label="Exit quiz"
              onClick={() => setExitModalOpen(true)}
              className="w-10 h-10 rounded-full bg-surface-container-low hover:bg-surface-container-high flex items-center justify-center text-on-surface border border-outline-variant/25 shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <div className="font-display text-sm sm:text-base font-bold text-on-surface truncate">
                {title}
              </div>
              <div className="text-xs text-on-surface-variant tabular-nums">
                Score: <strong className="text-primary">{playerScore} pts</strong>
              </div>
            </div>
          </div>

          <Timer secondsLeft={isCurrentSubmitted ? 0 : secondsLeft} />
        </div>
      </header>

      {/* Quiz Content */}
      <main className="flex-1 w-full max-w-3xl mx-auto px-4 py-5 flex flex-col gap-4">
        {/* Simulated Multiplayer Battle Live HUD */}
        {mode === 'battle' && opponent && (
          <div className="p-3.5 rounded-xl bg-surface-container-low border border-secondary/35 flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="font-bold text-primary">You</span>
                <span className="font-display font-bold text-on-surface tabular-nums">
                  {playerScore} pts
                </span>
              </div>
              <span className="inline-flex items-center gap-1 font-bold text-secondary">
                <Swords className="w-3.5 h-3.5" />
                Simulated 1v1
              </span>
              <div className="flex items-center gap-2">
                <span className="font-display font-bold text-on-surface tabular-nums">
                  {opponentCorrect * 100} pts
                </span>
                <span className="font-bold text-secondary">{opponent.name}</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] text-on-surface-variant tabular-nums">
              <span>
                Your progress: {submittedCount}/{questions.length}
              </span>
              <span>
                Opponent progress: {opponentProgressCount}/{questions.length}
              </span>
            </div>
          </div>
        )}

        {/* Question Stepper Progress */}
        <div className="flex flex-col gap-2 p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/20">
          <div className="flex items-center justify-between text-xs font-semibold text-on-surface-variant tabular-nums">
            <span>
              Question {currentIdx + 1} of {questions.length}
            </span>
            <span>{submittedCount} Submitted</span>
          </div>
          <ProgressBar
            value={currentIdx + 1}
            max={questions.length}
            ariaLabel="Quiz question progress"
          />
        </div>

        {/* Question Card + Explanation */}
        <QuestionCard
          question={currentQuestion}
          questionNumber={currentIdx + 1}
          totalQuestions={questions.length}
          showExplanation={isCurrentSubmitted}
          timedOut={currentAttempt?.timedOut}
        />

        {/* Answer Options */}
        <div className="flex flex-col gap-2.5">
          {currentQuestion.options.map((opt, idx) => (
            <AnswerOption
              key={`${currentQuestion.id}-${idx}`}
              letter={LETTERS[idx]}
              text={opt}
              isSelected={selectedOption === idx}
              isSubmitted={isCurrentSubmitted}
              isCorrectOption={idx === currentQuestion.correctIndex}
              onSelect={() => {
                if (isCurrentSubmitted) return;
                playSoundEffect('click', soundEnabled);
                setDraftSelections((prev) => ({ ...prev, [currentIdx]: idx }));
              }}
            />
          ))}
        </div>

        {/* Navigation & Submit Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2 pb-6">
          <button
            type="button"
            disabled={currentIdx === 0}
            onClick={() => goToQuestion(currentIdx - 1)}
            className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-surface-container-high hover:bg-surface-container-highest disabled:opacity-40 disabled:cursor-not-allowed text-sm font-bold text-on-surface border border-outline-variant/25 min-h-[46px]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          {!isCurrentSubmitted ? (
            <button
              type="button"
              disabled={selectedOption === null}
              onClick={() => submitCurrentQuestion(false)}
              className="flex-1 sm:flex-initial sm:min-w-[200px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-secondary-container via-primary-container to-primary disabled:opacity-45 disabled:cursor-not-allowed text-on-primary font-display font-bold text-sm shadow-lg min-h-[46px]"
            >
              <Check className="w-4 h-4" />
              <span>Submit Answer</span>
            </button>
          ) : currentIdx + 1 < questions.length ? (
            <button
              type="button"
              onClick={() => goToQuestion(currentIdx + 1)}
              className="flex-1 sm:flex-initial sm:min-w-[200px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-secondary-container via-primary-container to-primary text-on-primary font-display font-bold text-sm shadow-lg min-h-[46px]"
            >
              <span>Next Question</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinish}
              className="flex-1 sm:flex-initial sm:min-w-[200px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-secondary-container via-primary-container to-primary text-on-primary font-display font-bold text-sm shadow-lg min-h-[46px]"
            >
              <span>Finish &amp; View Results</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </main>

      {/* Exit Confirmation Modal */}
      <Modal
        isOpen={exitModalOpen}
        onClose={() => setExitModalOpen(false)}
        title="Leave Current Quiz?"
        subtitle="Progress in this active session will not be saved."
        maxWidthClass="max-w-sm"
      >
        <div className="flex gap-3 mt-2">
          <button
            type="button"
            onClick={() => setExitModalOpen(false)}
            className="flex-1 py-2.5 px-4 rounded-xl bg-surface-container-high text-on-surface text-sm font-semibold min-h-[44px]"
          >
            Resume Quiz
          </button>
          <button
            type="button"
            onClick={onExitToHome}
            className="flex-1 py-2.5 px-4 rounded-xl bg-error text-white dark:text-on-error text-sm font-bold min-h-[44px]"
          >
            Exit to Home
          </button>
        </div>
      </Modal>
    </div>
  );
}
