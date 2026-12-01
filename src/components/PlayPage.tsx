import {
  Clock,
  Loader2,
  Play,
  Search,
  Sparkles,
  Swords,
  Target,
  Zap,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  getDailyChallengeConfig,
  SIMULATED_OPPONENTS,
  SUBJECTS,
} from '../data/quizData';
import {
  Difficulty,
  QuizMode,
  SimulatedOpponent,
  SubjectId,
} from '../types/brainbattle';
import { SubjectCard } from './SubjectCard';

interface PlayPageProps {
  initialSubject?: SubjectId;
  initialMode?: QuizMode;
  subjectProgress: Record<SubjectId, number>;
  onLaunchQuiz: (config: {
    mode: QuizMode;
    subject: SubjectId | 'mixed';
    difficulty: Difficulty;
    count: number;
    title: string;
    opponent?: SimulatedOpponent;
  }) => void;
}

const QUESTION_COUNTS = [5, 10, 15] as const;
const DIFFICULTIES: Difficulty[] = ['Easy', 'Medium', 'Hard'];

export function PlayPage({
  initialSubject = 'computer-science',
  initialMode = 'solo',
  subjectProgress,
  onLaunchQuiz,
}: PlayPageProps) {
  const [mode, setMode] = useState<QuizMode>(initialMode);
  const [selectedSubject, setSelectedSubject] = useState<SubjectId>(initialSubject);
  const [difficulty, setDifficulty] = useState<Difficulty>('Medium');
  const [questionCount, setQuestionCount] = useState<5 | 10 | 15>(10);
  const [search, setSearch] = useState('');

  // Matchmaking state for Multiplayer Battle
  const [matchState, setMatchState] = useState<
    'idle' | 'searching' | 'matched'
  >('idle');
  const [matchedOpponent, setMatchedOpponent] =
    useState<SimulatedOpponent | null>(null);
  const [countdown, setCountdown] = useState(3);

  const daily = getDailyChallengeConfig();

  const filteredSubjects = SUBJECTS.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.description.toLowerCase().includes(search.toLowerCase())
  );

  const selectedSubjectObj =
    SUBJECTS.find((s) => s.id === selectedSubject) || SUBJECTS[0];

  const secondsPerQ = difficulty === 'Easy' ? 25 : difficulty === 'Medium' ? 20 : 15;
  const estMinutes = Math.max(1, Math.round((questionCount * secondsPerQ) / 60));
  const maxXpReward =
    questionCount * 25 + 50 + 100 + (mode === 'battle' ? 75 : 0);

  // Matchmaking timer flow
  useEffect(() => {
    if (matchState === 'searching') {
      const t = window.setTimeout(() => {
        const pick =
          SIMULATED_OPPONENTS[
            Math.floor(Math.random() * SIMULATED_OPPONENTS.length)
          ];
        setMatchedOpponent(pick);
        setCountdown(3);
        setMatchState('matched');
      }, 1500);
      return () => window.clearTimeout(t);
    }
  }, [matchState]);

  useEffect(() => {
    if (matchState !== 'matched' || !matchedOpponent) return;
    if (countdown <= 0) {
      onLaunchQuiz({
        mode: 'battle',
        subject: selectedSubject,
        difficulty,
        count: questionCount,
        title: `1v1 Battle: ${selectedSubjectObj.name}`,
        opponent: matchedOpponent,
      });
      setMatchState('idle');
      return;
    }

    const tick = window.setTimeout(() => {
      setCountdown((c) => c - 1);
    }, 1000);
    return () => window.clearTimeout(tick);
  }, [
    matchState,
    countdown,
    matchedOpponent,
    onLaunchQuiz,
    selectedSubject,
    difficulty,
    questionCount,
    selectedSubjectObj.name,
  ]);

  const handleStart = () => {
    if (mode === 'daily') {
      onLaunchQuiz({
        mode: 'daily',
        subject: daily.subject,
        difficulty: daily.difficulty,
        count: daily.count,
        title: daily.title,
      });
      return;
    }

    if (mode === 'battle') {
      setMatchState('searching');
      return;
    }

    onLaunchQuiz({
      mode: 'solo',
      subject: selectedSubject,
      difficulty,
      count: questionCount,
      title: `${selectedSubjectObj.name} Practice`,
    });
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Header & Mode Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-on-surface">
            Play Quiz Arena
          </h1>
          <p className="text-sm text-on-surface-variant mt-0.5">
            Choose a mode, subject, difficulty, and question count
          </p>
        </div>

        <div className="inline-flex p-1 rounded-xl bg-surface-container-lowest border border-outline-variant/25 self-start">
          {(
            [
              { id: 'solo', label: 'Solo Practice', icon: Target },
              { id: 'battle', label: 'Multiplayer Battle', icon: Swords },
              { id: 'daily', label: 'Daily Challenge', icon: Zap },
            ] as const
          ).map((m) => {
            const Icon = m.icon;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setMode(m.id);
                  setMatchState('idle');
                }}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap min-h-[38px] ${
                  mode === m.id
                    ? 'bg-surface-container-high text-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{m.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Daily Challenge Banner Mode */}
      {mode === 'daily' ? (
        <div className="rounded-2xl bg-gradient-to-br from-surface-container-high to-tertiary-container/15 border border-tertiary/35 p-6 sm:p-8 flex flex-col gap-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-tertiary">
            <Zap className="w-4 h-4" />
            <span>Special Daily Challenge</span>
          </div>
          <h2 className="font-display text-2xl font-bold text-on-surface">
            {daily.title}
          </h2>
          <p className="text-sm text-on-surface-variant max-w-xl">
            Compete in today’s curated 10-question Medium difficulty blitz. Earn 100 points per correct answer plus completion and perfect score XP bonuses.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-on-surface-variant">
            <span>10 Questions</span>
            <span aria-hidden="true">·</span>
            <span>Medium Difficulty</span>
            <span aria-hidden="true">·</span>
            <span className="text-primary font-bold">Up to +400 XP</span>
          </div>
          <button
            type="button"
            onClick={handleStart}
            className="mt-2 w-full sm:w-auto self-start px-6 py-3.5 rounded-xl bg-tertiary text-on-secondary font-display font-bold text-sm flex items-center justify-center gap-2 min-h-[48px]"
          >
            <Play className="w-4 h-4" />
            <span>Start Daily Challenge</span>
          </button>
        </div>
      ) : (
        <>
          {/* Configuration Bar: Difficulty + Question Count + Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 p-4 sm:p-5 rounded-2xl bg-surface-container-low border border-outline-variant/25">
            {/* Difficulty */}
            <div className="lg:col-span-4 flex flex-col gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                Difficulty
              </span>
              <div className="grid grid-cols-3 gap-2">
                {DIFFICULTIES.map((diff) => (
                  <button
                    key={diff}
                    type="button"
                    onClick={() => setDifficulty(diff)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all min-h-[42px] ${
                      difficulty === diff
                        ? 'bg-primary text-on-primary border-primary shadow-sm'
                        : 'bg-surface-container-high text-on-surface-variant border-outline-variant/20 hover:text-on-surface'
                    }`}
                  >
                    {diff}
                  </button>
                ))}
              </div>
            </div>

            {/* Number of Questions */}
            <div className="lg:col-span-4 flex flex-col gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                Number of Questions
              </span>
              <div className="grid grid-cols-3 gap-2">
                {QUESTION_COUNTS.map((cnt) => (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() => setQuestionCount(cnt)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all tabular-nums min-h-[42px] ${
                      questionCount === cnt
                        ? 'bg-secondary text-on-secondary border-secondary shadow-sm'
                        : 'bg-surface-container-high text-on-surface-variant border-outline-variant/20 hover:text-on-surface'
                    }`}
                  >
                    {cnt} Questions
                  </button>
                ))}
              </div>
            </div>

            {/* Est Time, XP & Launch */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-2">
              <div className="flex items-center justify-between text-xs text-on-surface-variant">
                <span className="inline-flex items-center gap-1 font-semibold">
                  <Clock className="w-3.5 h-3.5 text-primary" />
                  Est. ~{estMinutes} min ({secondsPerQ}s/Q)
                </span>
                <span className="inline-flex items-center gap-1 font-bold text-tertiary tabular-nums">
                  <Sparkles className="w-3.5 h-3.5" />
                  Up to +{maxXpReward} XP
                </span>
              </div>

              <button
                type="button"
                onClick={handleStart}
                className="w-full py-3 px-5 rounded-xl bg-gradient-to-r from-secondary-container via-primary-container to-primary text-on-primary font-display font-bold text-sm flex items-center justify-center gap-2 shadow-lg active:scale-[0.98] transition-transform min-h-[46px]"
              >
                {mode === 'battle' ? (
                  <>
                    <Swords className="w-4 h-4" />
                    <span>Find Opponent ({selectedSubjectObj.name})</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    <span>Start {selectedSubjectObj.name} Quiz</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Subject Search & Selection Grid */}
          <div className="flex flex-col gap-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h2 className="font-display text-lg font-bold text-on-surface">
                Select Subject ({selectedSubjectObj.name})
              </h2>

              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search subjects..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/30 text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            {filteredSubjects.length === 0 ? (
              <div className="p-8 rounded-xl bg-surface-container-low border border-outline-variant/20 text-center">
                <p className="text-sm text-on-surface-variant">
                  No subjects match &ldquo;{search}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  className="mt-2 text-xs font-bold text-primary hover:underline"
                >
                  Show all subjects
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {filteredSubjects.map((subj) => (
                  <SubjectCard
                    key={subj.id}
                    subject={subj}
                    progressPct={subjectProgress[subj.id] ?? 0}
                    selected={selectedSubject === subj.id}
                    onClick={() => setSelectedSubject(subj.id)}
                  />
                ))}
              </div>
            )}
          </div>
        </>
      )}

      {/* Matchmaking Modal Overlay for Simulated Multiplayer Battle */}
      {matchState !== 'idle' && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-surface-container border border-outline-variant/35 p-6 text-center shadow-2xl">
            {matchState === 'searching' ? (
              <div className="flex flex-col items-center gap-4 py-4">
                <div className="w-16 h-16 rounded-2xl bg-primary/15 text-primary flex items-center justify-center">
                  <Loader2 className="w-8 h-8 animate-spin" />
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold text-on-surface">
                    Finding Simulated Opponent...
                  </h2>
                  <p className="text-sm text-on-surface-variant mt-1">
                    Matching {selectedSubjectObj.name} · {difficulty} ({questionCount} Qs)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setMatchState('idle')}
                  className="px-4 py-2 rounded-xl bg-surface-container-high text-xs font-bold text-on-surface-variant hover:text-on-surface"
                >
                  Cancel Search
                </button>
              </div>
            ) : (
              matchedOpponent && (
                <div className="flex flex-col items-center gap-4 py-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-primary">
                    Simulated Opponent Matched
                  </span>

                  <div className="w-20 h-20 rounded-2xl bg-secondary/20 border border-secondary/40 flex items-center justify-center font-display text-2xl font-extrabold text-secondary">
                    {matchedOpponent.avatar}
                  </div>

                  <div>
                    <h2 className="font-display text-xl font-bold text-on-surface">
                      {matchedOpponent.name}
                    </h2>
                    <p className="text-xs text-on-surface-variant mt-0.5">
                      @{matchedOpponent.username} · {matchedOpponent.university} · Lvl{' '}
                      {matchedOpponent.level}
                    </p>
                    <p className="text-xs text-primary font-semibold mt-1">
                      Simulated Player · Specialty: {matchedOpponent.specialty}
                    </p>
                  </div>

                  <div className="w-full p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/25">
                    <div className="text-xs text-on-surface-variant">
                      Battle starting in
                    </div>
                    <div className="font-display text-3xl font-extrabold text-tertiary tabular-nums mt-0.5">
                      {countdown > 0 ? countdown : 'GO!'}
                    </div>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
}
