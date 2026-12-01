import { CheckCircle2, XCircle } from 'lucide-react';

interface AnswerOptionProps {
  letter: 'A' | 'B' | 'C' | 'D';
  text: string;
  isSelected: boolean;
  isSubmitted: boolean;
  isCorrectOption: boolean;
  disabled?: boolean;
  onSelect: () => void;
}

export function AnswerOption({
  letter,
  text,
  isSelected,
  isSubmitted,
  isCorrectOption,
  disabled = false,
  onSelect,
}: AnswerOptionProps) {
  let containerClass =
    'bg-surface-container-high hover:bg-surface-variant border-outline-variant/25 text-on-surface';
  let badgeClass = 'bg-surface-container-highest text-on-surface-variant';
  let textClass = 'text-on-surface';

  if (isSubmitted) {
    if (isCorrectOption) {
      containerClass =
        'bg-emerald-500/15 border-emerald-500/60 shadow-[0_0_20px_rgba(16,185,129,0.2)]';
      badgeClass = 'bg-emerald-500 text-white';
      textClass = 'font-bold text-emerald-700 dark:text-emerald-300';
    } else if (isSelected && !isCorrectOption) {
      containerClass = 'bg-error-container/50 border-error/60';
      badgeClass = 'bg-error text-white dark:text-on-error';
      textClass = 'font-semibold text-on-error-container dark:text-error';
    } else {
      containerClass =
        'bg-surface-container-low border-outline-variant/15 opacity-60';
    }
  } else if (isSelected) {
    containerClass =
      'bg-primary/15 border-primary shadow-[0_0_16px_rgba(76,215,246,0.2)]';
    badgeClass = 'bg-primary text-on-primary';
    textClass = 'font-bold text-on-surface';
  }

  return (
    <button
      type="button"
      disabled={disabled || isSubmitted}
      onClick={onSelect}
      className={`w-full text-left flex items-center justify-between gap-3 p-3.5 sm:p-4 rounded-xl border transition-all active:scale-[0.99] min-h-[60px] ${containerClass}`}
    >
      <div className="flex items-center gap-3.5 min-w-0">
        <span
          className={`w-10 h-10 shrink-0 rounded-lg font-display text-base font-bold flex items-center justify-center ${badgeClass}`}
        >
          {letter}
        </span>
        <span className={`text-[15px] sm:text-base leading-snug ${textClass}`}>
          {text}
        </span>
      </div>

      {isSubmitted && isCorrectOption && (
        <div className="flex items-center gap-1.5 shrink-0 text-emerald-600 dark:text-emerald-400 text-xs font-bold">
          <CheckCircle2 className="w-4 h-4" />
          <span>Correct</span>
        </div>
      )}

      {isSubmitted && isSelected && !isCorrectOption && (
        <div className="flex items-center gap-1.5 shrink-0 text-on-error-container dark:text-error text-xs font-bold">
          <XCircle className="w-4 h-4" />
          <span>Incorrect</span>
        </div>
      )}
    </button>
  );
}
