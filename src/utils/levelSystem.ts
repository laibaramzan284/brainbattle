export interface LevelInfo {
  level: number;
  title: string;
  currentLevelXp: number;
  nextLevelXp: number;
  xpIntoLevel: number;
  xpRequiredForNext: number;
  progressPct: number;
}

const FIXED_LEVEL_THRESHOLDS = [
  { level: 1, minXp: 0, title: 'Rookie Scholar' },
  { level: 2, minXp: 500, title: 'Campus Challenger' },
  { level: 3, minXp: 1200, title: 'Varsity Contender' },
  { level: 4, minXp: 2200, title: 'Dean’s Honor Tactician' },
  { level: 5, minXp: 3500, title: 'Apex Grandmaster' },
];

export function getThresholdForLevel(level: number): number {
  const fixed = FIXED_LEVEL_THRESHOLDS.find((l) => l.level === level);
  if (fixed) return fixed.minXp;
  if (level <= 1) return 0;
  // Beyond Level 5: each subsequent level adds 1500 XP
  return 3500 + (level - 5) * 1500;
}

export function getLevelTitle(level: number): string {
  const fixed = FIXED_LEVEL_THRESHOLDS.find((l) => l.level === level);
  if (fixed) return fixed.title;
  if (level >= 10) return 'Collegiate Legend';
  return 'Apex Grandmaster';
}

export function computeLevelInfo(totalXp: number): LevelInfo {
  const safeXp = Math.max(0, totalXp);
  let level = 1;
  while (safeXp >= getThresholdForLevel(level + 1)) {
    level++;
  }
  const currentLevelXp = getThresholdForLevel(level);
  const nextLevelXp = getThresholdForLevel(level + 1);
  const xpIntoLevel = safeXp - currentLevelXp;
  const xpRequiredForNext = Math.max(1, nextLevelXp - currentLevelXp);
  const progressPct = Math.min(100, Math.round((xpIntoLevel / xpRequiredForNext) * 100));

  return {
    level,
    title: getLevelTitle(level),
    currentLevelXp,
    nextLevelXp,
    xpIntoLevel,
    xpRequiredForNext,
    progressPct,
  };
}
