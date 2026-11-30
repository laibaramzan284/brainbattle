import { useState } from 'react';
import { TROPHY_IMAGE_PATH } from '../data/quizData';
import { BrandImage } from './BrandImage';

interface OnboardingScreenProps {
  onStartJourney: () => void;
  onLogIn: () => void;
}

const STAGES = [
  {
    id: 0,
    stageTag: 'Onboarding • Stage 01',
    kicker: 'Varsity Trivia Circuit',
    headlineStart: 'Learn. Play.',
    headlineAccent: 'Compete.',
    description:
      'Challenge yourself with exciting quizzes, compete with friends in real-time battles, and become the ultimate university quiz champion.',
    pillars: [
      {
        icon: 'electric_bolt',
        iconColor: 'text-primary',
        title: 'Real-time 1v1 Arena',
        subtitle: 'Fast-paced synchronous duels',
        tag: 'INSTANT',
        tagColor: 'text-primary-fixed-dim',
      },
      {
        icon: 'military_tech',
        iconColor: 'text-tertiary',
        filled: true,
        title: 'Campus Leaderboard',
        subtitle: 'Represent your faculty prestige',
        tag: 'TIER S',
        tagColor: 'text-tertiary',
      },
      {
        icon: 'menu_book',
        iconColor: 'text-secondary',
        title: '12+ Academic Disciplines',
        subtitle: 'STEM, humanities, law, & finance',
        tag: 'UPDATED',
        tagColor: 'text-secondary-fixed-dim',
      },
    ],
  },
  {
    id: 1,
    stageTag: 'Onboarding • Stage 02',
    kicker: 'Tactical Match Engine',
    headlineStart: 'Outsmart.',
    headlineAccent: 'Outpace.',
    description:
      'Deploy tournament lifelines—50:50 Halve Odds, AI Hints, and Time Freeze—to turn high-pressure questions into clutch XP streaks.',
    pillars: [
      {
        icon: 'filter_2',
        iconColor: 'text-primary',
        title: '50:50 Halve Odds',
        subtitle: 'Eliminate two distractors instantly',
        tag: 'TACTICAL',
        tagColor: 'text-primary-fixed-dim',
      },
      {
        icon: 'psychology',
        iconColor: 'text-secondary',
        title: 'Contextual AI Hint',
        subtitle: 'Pinpoint core concepts mid-timer',
        tag: 'SMART',
        tagColor: 'text-secondary-fixed-dim',
      },
      {
        icon: 'ac_unit',
        iconColor: 'text-tertiary',
        title: 'Time Freeze',
        subtitle: 'Pause the 18-second match clock',
        tag: 'CLUTCH',
        tagColor: 'text-tertiary',
      },
    ],
  },
  {
    id: 2,
    stageTag: 'Onboarding • Stage 03',
    kicker: 'Collegiate Season 2025',
    headlineStart: 'Claim Your',
    headlineAccent: 'Crown.',
    description:
      'Build daily streaks for up to 2.5x XP multipliers, unlock varsity badges, and elevate your university to Top 3 national standings.',
    pillars: [
      {
        icon: 'local_fire_department',
        iconColor: 'text-tertiary',
        filled: true,
        title: 'Streak Multipliers',
        subtitle: 'Consecutive days amplify XP gains',
        tag: '2.5X XP',
        tagColor: 'text-tertiary',
      },
      {
        icon: 'school',
        iconColor: 'text-primary',
        title: '142 University Chapters',
        subtitle: 'Verified .edu campus ladders',
        tag: 'VERIFIED',
        tagColor: 'text-primary-fixed-dim',
      },
      {
        icon: 'workspace_premium',
        iconColor: 'text-secondary',
        filled: true,
        title: 'Varsity Tokens & Tiers',
        subtitle: 'Advance from Bronze to Apex Master',
        tag: 'RANKED',
        tagColor: 'text-secondary-fixed-dim',
      },
    ],
  },
];

export function OnboardingScreen({ onStartJourney, onLogIn }: OnboardingScreenProps) {
  const [stageIdx, setStageIdx] = useState(0);
  const current = STAGES[stageIdx];

  const handlePrimary = () => {
    if (stageIdx < STAGES.length - 1) {
      setStageIdx((prev) => prev + 1);
    } else {
      onStartJourney();
    }
  };

  return (
    <main className="flex flex-col relative w-full bg-surface min-h-screen pt-safe pb-safe overflow-x-hidden">
      <div className="flex flex-col w-full max-w-md lg:max-w-5xl mx-auto px-4 sm:px-6 pb-10 pt-2 flex-1 justify-between">
        {/* Top Utility Bar */}
        <div className="flex items-center justify-between w-full py-3">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-primary animate-pulse shadow-sm" />
            <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
              {current.stageTag}
            </span>
          </div>
          <button
            type="button"
            onClick={onStartJourney}
            className="group flex items-center gap-1 px-3 py-1.5 rounded-full bg-surface-container hover:bg-surface-container-high transition-colors min-h-[38px]"
          >
            <span className="text-xs font-semibold text-on-surface-variant group-hover:text-primary transition-colors">
              Skip
            </span>
            <span className="material-symbols-outlined text-[16px] text-on-surface-variant group-hover:text-primary transition-colors">
              arrow_forward
            </span>
          </button>
        </div>

        {/* Main Content: Single column on mobile, balanced 2-col split on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-12 lg:items-center my-auto">
          {/* Hero Visual Stage */}
          <div className="relative w-full aspect-[4/3] lg:aspect-square max-h-[420px] rounded-2xl bg-surface-container-low overflow-hidden mt-1 flex items-center justify-center shadow-2xl border border-outline-variant/20">
            <div className="absolute -top-12 -left-12 w-44 h-44 rounded-full bg-secondary-container/40 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-10 -right-10 w-44 h-44 rounded-full bg-primary-container/30 blur-3xl pointer-events-none" />

            {/* Central Arena Hologram Visual */}
            <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-full bg-surface-container-high/80 p-1.5 flex items-center justify-center shadow-2xl border border-primary/25">
              <BrandImage
                src={TROPHY_IMAGE_PATH}
                alt="Futuristic glowing 3D academic esports trophy with neon violet and cyan circuit rings"
                className="w-full h-full object-cover rounded-full"
                fallbackIcon="sports_esports"
              />
            </div>

            {/* Top Left: XP Multiplier */}
            <div className="absolute top-4 left-4 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-surface-container-highest/90 backdrop-blur-md shadow-md -rotate-3 border border-outline-variant/20">
              <span className="material-symbols-outlined material-symbols-filled text-tertiary text-[14px]">
                bolt
              </span>
              <span className="text-[10px] font-bold tracking-wider text-tertiary">
                2.5X XP BOOST
              </span>
            </div>

            {/* Top Right: Live Match Indicator */}
            <div className="absolute top-4 right-4 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-surface-container-highest/90 backdrop-blur-md shadow-md rotate-2 border border-outline-variant/20">
              <span className="w-1.5 h-1.5 rounded-full bg-error animate-ping" />
              <span className="text-[10px] font-bold tracking-wider text-on-surface">
                3.8K RIVALS LIVE
              </span>
            </div>

            {/* Bottom Left Floating Card: Algorithms */}
            <div className="absolute bottom-4 left-3 sm:left-4 flex items-center gap-2 px-3 py-2 rounded-xl bg-surface-container-highest/95 backdrop-blur-md shadow-lg border border-outline-variant/20">
              <div className="w-7 h-7 rounded-lg bg-secondary-container flex items-center justify-center text-secondary shrink-0">
                <span className="material-symbols-outlined text-[16px]">code_blocks</span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[11px] text-on-surface font-semibold truncate">
                  Algorithms
                </span>
                <span className="text-[10px] font-bold text-primary">+50 XP CLUTCH</span>
              </div>
            </div>

            {/* Bottom Right Floating Card: Physics Blitz */}
            <div className="absolute bottom-9 right-3 sm:right-4 flex items-center gap-2 px-3 py-2 rounded-xl bg-surface-container-highest/95 backdrop-blur-md shadow-lg border border-outline-variant/20">
              <div className="w-7 h-7 rounded-lg bg-primary-container/20 flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined text-[16px]">science</span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[11px] text-on-surface font-semibold truncate">
                  Physics Blitz
                </span>
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined material-symbols-filled text-tertiary text-[11px]">
                    star
                  </span>
                  <span className="text-[10px] font-bold text-tertiary">Rank #1 Duo</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Copy + Pillars + Actions */}
          <div className="flex flex-col">
            {/* Editorial Headline & Copy */}
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left mt-6 lg:mt-0">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-container/25 mb-2.5">
                <span className="material-symbols-outlined text-secondary text-[16px]">
                  school
                </span>
                <span className="text-[10px] font-bold text-secondary uppercase tracking-widest">
                  {current.kicker}
                </span>
              </div>

              <h1 className="font-display text-[26px] sm:text-3xl lg:text-4xl font-bold text-on-surface leading-tight">
                {current.headlineStart}{' '}
                <span className="text-primary">{current.headlineAccent}</span>
              </h1>

              <p className="text-[15px] text-on-surface-variant mt-2.5 max-w-sm lg:max-w-md leading-relaxed">
                {current.description}
              </p>
            </div>

            {/* Interactive Pillars */}
            <div className="flex flex-col gap-2.5 mt-6">
              {current.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="flex items-center justify-between p-3 rounded-xl bg-surface-container hover:bg-surface-container-high transition-colors border border-outline-variant/15"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-surface-container-highest flex items-center justify-center shrink-0">
                      <span
                        className={`material-symbols-outlined ${pillar.filled ? 'material-symbols-filled' : ''} text-[20px] ${pillar.iconColor}`}
                      >
                        {pillar.icon}
                      </span>
                    </div>
                    <div className="flex flex-col min-w-0 text-left">
                      <span className="text-sm font-bold text-on-surface truncate">
                        {pillar.title}
                      </span>
                      <span className="text-[13px] text-on-surface-variant truncate">
                        {pillar.subtitle}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2.5 py-1 rounded-full bg-surface-container-low shrink-0 ml-2 ${pillar.tagColor}`}
                  >
                    {pillar.tag}
                  </span>
                </div>
              ))}
            </div>

            {/* Pagination Dot Micro-Telemetry */}
            <div className="flex items-center justify-center lg:justify-start gap-2 my-6">
              {STAGES.map((stage, idx) => (
                <button
                  key={stage.id}
                  type="button"
                  aria-label={`Go to onboarding stage ${idx + 1}`}
                  onClick={() => setStageIdx(idx)}
                  className={`h-2 rounded-full transition-all duration-200 ${
                    idx === stageIdx
                      ? 'w-7 bg-secondary shadow-md'
                      : 'w-2 bg-surface-container-highest hover:bg-outline'
                  }`}
                />
              ))}
            </div>

            {/* Primary Action & Login Fallback */}
            <div className="flex flex-col items-center lg:items-stretch w-full gap-3">
              <button
                type="button"
                onClick={handlePrimary}
                className="relative group w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-secondary-container via-primary-container to-primary flex items-center justify-center gap-2 shadow-[0_0_24px_rgba(76,215,246,0.3)] active:scale-[0.98] transition-transform min-h-[48px]"
              >
                <span className="text-sm font-bold text-on-primary tracking-wide">
                  {stageIdx < STAGES.length - 1 ? 'Continue' : 'Start Your Journey'}
                </span>
                <span className="material-symbols-outlined text-on-primary text-[20px] group-hover:translate-x-1 transition-transform">
                  bolt
                </span>
              </button>

              <div className="flex items-center justify-center gap-1.5 py-1">
                <span className="text-[13px] text-on-surface-variant">
                  Already have an account?
                </span>
                <button
                  type="button"
                  onClick={onLogIn}
                  className="text-xs text-primary hover:underline font-bold transition-all min-h-[36px] px-1"
                >
                  Log In
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
