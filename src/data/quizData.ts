import {
  AchievementDef,
  AppNotification,
  LeaderboardPlayer,
  QuizQuestion,
  SimulatedOpponent,
  SubjectId,
  SubjectInfo,
} from '../types/brainbattle';
import { QUESTIONS_PART_1 } from './questionsPart1';
import { QUESTIONS_PART_2 } from './questionsPart2';

export const EMBLEM_IMAGE_PATH = '/src/assets/images/brainbattle_emblem_1796062441903.jpg';

export const ALL_QUESTIONS: QuizQuestion[] = [...QUESTIONS_PART_1, ...QUESTIONS_PART_2];

export const SUBJECTS: SubjectInfo[] = [
  {
    id: 'computer-science',
    name: 'Computer Science',
    description: 'Architecture, Algorithms, OS & Complexity',
    availableQuizzes: 15,
    accent: 'primary',
  },
  {
    id: 'programming',
    name: 'Programming',
    description: 'Languages, Concurrency, Git & Design Patterns',
    availableQuizzes: 15,
    accent: 'secondary',
  },
  {
    id: 'mathematics',
    name: 'Mathematics',
    description: 'Calculus, Linear Algebra & Discrete Math',
    availableQuizzes: 15,
    accent: 'tertiary',
  },
  {
    id: 'physics',
    name: 'Physics',
    description: 'Mechanics, Electromagnetism & Quantum',
    availableQuizzes: 15,
    accent: 'emerald',
  },
  {
    id: 'english',
    name: 'English',
    description: 'Rhetoric, Grammar, Literature & Vocabulary',
    availableQuizzes: 15,
    accent: 'secondary',
  },
  {
    id: 'general-knowledge',
    name: 'General Knowledge',
    description: 'World History, Geography & Science Milestones',
    availableQuizzes: 15,
    accent: 'tertiary',
  },
  {
    id: 'chemistry',
    name: 'Chemistry',
    description: 'Bonding, Thermodynamics & Organic Reactions',
    availableQuizzes: 15,
    accent: 'primary',
  },
  {
    id: 'information-technology',
    name: 'Information Technology',
    description: 'Networking, Cybersecurity, Cloud & Databases',
    availableQuizzes: 15,
    accent: 'emerald',
  },
];

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'first-quiz',
    title: 'First Quiz',
    description: 'Complete your very first BrainBattle quiz.',
    xpReward: 50,
    iconName: 'Sparkles',
  },
  {
    id: 'quiz-master',
    title: 'Quiz Master',
    description: 'Complete 10 quizzes across any mode or subject.',
    xpReward: 150,
    iconName: 'Award',
  },
  {
    id: 'perfect-score',
    title: 'Perfect Score',
    description: 'Achieve 100% accuracy on any completed quiz.',
    xpReward: 100,
    iconName: 'Target',
  },
  {
    id: 'battle-champion',
    title: 'Battle Champion',
    description: 'Defeat a simulated opponent in a Multiplayer Battle.',
    xpReward: 120,
    iconName: 'Swords',
  },
  {
    id: 'knowledge-explorer',
    title: 'Knowledge Explorer',
    description: 'Complete quizzes in at least 4 distinct subjects.',
    xpReward: 100,
    iconName: 'Compass',
  },
  {
    id: 'five-day-streak',
    title: '5-Day Streak',
    description: 'Maintain an active study streak for 5 days.',
    xpReward: 120,
    iconName: 'Flame',
  },
  {
    id: 'ten-day-streak',
    title: '10-Day Streak',
    description: 'Maintain an active study streak for 10 days.',
    xpReward: 250,
    iconName: 'Zap',
  },
  {
    id: 'speed-solver',
    title: 'Speed Solver',
    description: 'Finish a quiz averaging under 8s per question with ≥80% accuracy.',
    xpReward: 120,
    iconName: 'Timer',
  },
  {
    id: 'hundred-questions',
    title: '100 Questions Completed',
    description: 'Answer 100 total quiz questions across sessions.',
    xpReward: 200,
    iconName: 'BookOpenCheck',
  },
];

export const SIMULATED_OPPONENTS: SimulatedOpponent[] = [
  {
    id: 'sim-alex',
    name: 'Alex Mercer',
    username: 'AlexM_CS',
    university: 'Stanford Varsity',
    level: 4,
    avatar: 'AM',
    specialty: 'Computer Science',
    accuracyProfile: 0.76,
  },
  {
    id: 'sim-maya',
    name: 'Maya Patel',
    username: 'MayaPhysics',
    university: 'Caltech Apex',
    level: 5,
    avatar: 'MP',
    specialty: 'Physics & Math',
    accuracyProfile: 0.82,
  },
  {
    id: 'sim-liam',
    name: 'Liam O’Connor',
    username: 'LiamK_99',
    university: 'Oxford Scholars',
    level: 3,
    avatar: 'LO',
    specialty: 'English & Literature',
    accuracyProfile: 0.72,
  },
  {
    id: 'sim-zara',
    name: 'Zara Chen',
    username: 'ZaraDev',
    university: 'ETH Zurich',
    level: 4,
    avatar: 'ZC',
    specialty: 'Programming & IT',
    accuracyProfile: 0.79,
  },
];

export const DEMO_LEADERBOARD_PLAYERS: LeaderboardPlayer[] = [
  {
    id: 'demo-maya',
    name: 'Maya Patel',
    username: 'MayaPhysics',
    university: 'Caltech Apex',
    avatar: 'MP',
    weeklyXp: 1650,
    allTimeXp: 4120,
    streak: 12,
    isFriend: true,
  },
  {
    id: 'demo-kenji',
    name: 'Kenji Sato',
    username: 'KenjiS',
    university: 'Tokyo Tech',
    avatar: 'KS',
    weeklyXp: 1380,
    allTimeXp: 3640,
    streak: 9,
    isFriend: false,
  },
  {
    id: 'demo-zara',
    name: 'Zara Chen',
    username: 'ZaraDev',
    university: 'ETH Zurich',
    avatar: 'ZC',
    weeklyXp: 1120,
    allTimeXp: 2890,
    streak: 7,
    isFriend: true,
  },
  {
    id: 'demo-alex',
    name: 'Alex Mercer',
    username: 'AlexM_CS',
    university: 'Stanford Varsity',
    avatar: 'AM',
    weeklyXp: 840,
    allTimeXp: 2150,
    streak: 6,
    isFriend: true,
  },
  {
    id: 'demo-elena',
    name: 'Elena Vance',
    username: 'ElenaV',
    university: 'Cambridge Union',
    avatar: 'EV',
    weeklyXp: 610,
    allTimeXp: 1680,
    streak: 4,
    isFriend: false,
  },
  {
    id: 'demo-liam',
    name: 'Liam O’Connor',
    username: 'LiamK_99',
    university: 'Oxford Scholars',
    avatar: 'LO',
    weeklyXp: 450,
    allTimeXp: 1190,
    streak: 3,
    isFriend: true,
  },
  {
    id: 'demo-priya',
    name: 'Priya Nair',
    username: 'PriyaN',
    university: 'IIT Bombay',
    avatar: 'PN',
    weeklyXp: 320,
    allTimeXp: 780,
    streak: 2,
    isFriend: false,
  },
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'n-1',
    title: 'Daily Challenge Ready',
    message: 'Complete today’s featured multi-subject challenge for +150 bonus XP.',
    time: 'Today',
    unread: true,
  },
  {
    id: 'n-2',
    title: 'Multiplayer Arena Open',
    message: 'Simulated university rivals are ready for quick 1v1 knowledge duels.',
    time: 'Active',
    unread: true,
  },
];

export const AVATAR_CHOICES = [
  '🎓',
  '⚡',
  '🧠',
  '🚀',
  '🔬',
  '💻',
  '📐',
  '🏆',
];

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function selectQuizQuestions(params: {
  subject: SubjectId | 'mixed';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  count: number;
}): QuizQuestion[] {
  const { subject, difficulty, count } = params;

  const subjectPool =
    subject === 'mixed'
      ? ALL_QUESTIONS
      : ALL_QUESTIONS.filter((q) => q.subject === subject);

  const exactDiff = shuffleArray(
    subjectPool.filter((q) => q.difficulty === difficulty)
  );
  const otherDiff = shuffleArray(
    subjectPool.filter((q) => q.difficulty !== difficulty)
  );

  // Deduplicate by id strictly so no question repeats in the same quiz
  const seen = new Set<string>();
  const picked: QuizQuestion[] = [];

  for (const q of [...exactDiff, ...otherDiff]) {
    if (!seen.has(q.id)) {
      seen.add(q.id);
      picked.push(q);
    }
    if (picked.length >= count) break;
  }

  // Fallback if ever needed
  if (picked.length < count) {
    for (const q of shuffleArray(ALL_QUESTIONS)) {
      if (!seen.has(q.id)) {
        seen.add(q.id);
        picked.push(q);
      }
      if (picked.length >= count) break;
    }
  }

  return picked;
}

export function getDailyChallengeConfig(): {
  title: string;
  subject: SubjectId | 'mixed';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  count: number;
} {
  const daySeed = new Date().getDate();
  const subjects: Array<SubjectId | 'mixed'> = [
    'mixed',
    'computer-science',
    'programming',
    'mathematics',
    'physics',
    'chemistry',
    'information-technology',
  ];
  const pick = subjects[daySeed % subjects.length];
  const subjName =
    pick === 'mixed'
      ? 'All-Academic Blitz'
      : SUBJECTS.find((s) => s.id === pick)?.name || 'Varsity Blitz';
  return {
    title: `Daily Challenge: ${subjName}`,
    subject: pick,
    difficulty: 'Medium',
    count: 10,
  };
}
