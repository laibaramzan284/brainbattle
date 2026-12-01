import { Lightbulb } from 'lucide-react';
import { QuizQuestion } from '../types/brainbattle';

interface QuestionCardProps {
  question: QuizQuestion;
  questionNumber: number;
  totalQuestions: number;
  showExplanation: boolean;
  timedOut?: boolean;
}

export function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  showExplanation,
  timedOut = false,
}: QuestionCardProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="relative w-full rounded-2xl bg-surface-container p-5 sm:p-6 shadow-md border border-outline-variant/25 overflow-hidden">
        <div className="relative z-10 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2 text-xs text-on-surface-variant flex-wrap">
            <span className="font-semibold text-primary">
              {question.subjectName} · {question.difficulty}
            </span>
            <span className="font-semibold tabular-nums">
              Question {questionNumber} of {totalQuestions}
            </span>
          </div>

          <h2 className="font-display text-lg sm:text-xl font-bold text-on-surface leading-snug">
            {question.question}
          </h2>
        </div>
      </div>

      {showExplanation && (
        <div className="w-full rounded-xl bg-surface-container-low border border-outline-variant/25 p-4 flex gap-3 items-start">
          <div className="w-8 h-8 rounded-full bg-tertiary/15 text-tertiary flex items-center justify-center shrink-0">
            <Lightbulb className="w-4 h-4" />
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-xs font-bold text-tertiary uppercase tracking-wider">
              {timedOut ? 'Time Expired · Explanation' : 'Explanation'}
            </span>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              {question.explanation}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
