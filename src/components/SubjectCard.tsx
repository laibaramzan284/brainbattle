import {
  Atom,
  BookOpen,
  Calculator,
  Code2,
  Cpu,
  FlaskConical,
  Globe,
  Network,
} from 'lucide-react';
import { SubjectId, SubjectInfo } from '../types/brainbattle';
import { ProgressBar } from './ProgressBar';

interface SubjectCardProps {
  subject: SubjectInfo;
  progressPct: number;
  selected?: boolean;
  onClick: () => void;
}

export function getSubjectIcon(id: SubjectId) {
  switch (id) {
    case 'computer-science':
      return Cpu;
    case 'programming':
      return Code2;
    case 'mathematics':
      return Calculator;
    case 'physics':
      return Atom;
    case 'english':
      return BookOpen;
    case 'general-knowledge':
      return Globe;
    case 'chemistry':
      return FlaskConical;
    case 'information-technology':
      return Network;
  }
}

export function SubjectCard({
  subject,
  progressPct,
  selected = false,
  onClick,
}: SubjectCardProps) {
  const Icon = getSubjectIcon(subject.id);

  const toneMap = {
    primary: {
      iconBox: 'bg-primary/15 text-primary',
      bar: 'bg-primary',
      pct: 'text-primary',
    },
    secondary: {
      iconBox: 'bg-secondary/15 text-secondary',
      bar: 'bg-secondary',
      pct: 'text-secondary',
    },
    tertiary: {
      iconBox: 'bg-tertiary/15 text-tertiary',
      bar: 'bg-tertiary',
      pct: 'text-tertiary',
    },
    emerald: {
      iconBox: 'bg-emerald-500/15 text-emerald-500 dark:text-emerald-400',
      bar: 'bg-emerald-500',
      pct: 'text-emerald-500 dark:text-emerald-400',
    },
  }[subject.accent];

  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex flex-col justify-between p-4 rounded-xl text-left transition-all border group ${
        selected
          ? 'bg-surface-container-high border-primary shadow-[0_0_20px_rgba(76,215,246,0.2)]'
          : 'bg-surface-container-low hover:bg-surface-container border-outline-variant/25'
      }`}
    >
      <div className="flex items-start justify-between gap-2 w-full">
        <div
          className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${toneMap.iconBox}`}
        >
          <Icon className="w-5 h-5" />
        </div>
        <span className={`text-xs font-bold tabular-nums ${toneMap.pct}`}>
          {progressPct}%
        </span>
      </div>

      <div className="mt-3.5">
        <h3 className="font-display text-base font-bold text-on-surface group-hover:text-primary transition-colors leading-snug">
          {subject.name}
        </h3>
        <p className="text-xs text-on-surface-variant mt-0.5 line-clamp-1">
          {subject.description}
        </p>
      </div>

      <div className="mt-3.5 w-full flex flex-col gap-1.5">
        <ProgressBar
          value={progressPct}
          max={100}
          heightClassName="h-1.5"
          barClassName={toneMap.bar}
          ariaLabel={`${subject.name} progress`}
        />
        <div className="flex items-center justify-between text-[11px] font-semibold text-on-surface-variant tabular-nums">
          <span>{subject.availableQuizzes} Quizzes Available</span>
          <span className="text-primary font-bold">Select</span>
        </div>
      </div>
    </button>
  );
}
