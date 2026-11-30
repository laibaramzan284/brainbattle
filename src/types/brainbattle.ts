export type ScreenId =
  | 'splash'
  | 'onboarding'
  | 'auth'
  | 'home'
  | 'play'
  | 'leaderboard'
  | 'profile'
  | 'arena';

export type ArenaMode = 'daily' | 'solo' | 'duel';

export type AccentTone = 'primary' | 'secondary' | 'tertiary' | 'primary-container';

export interface QuizQuestion {
  id: string;
  categoryId: string;
  subjectLabel: string;
  difficulty: 'Foundational' | 'Intermediate' | 'Varsity';
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  aiHint: string;
}

export interface QuizCategory {
  id: string;
  name: string;
  icon: string;
  quizCount: number;
  mastery: number;
  tone: AccentTone;
  tagline: string;
}

export interface ActivityItem {
  id: string;
  title: string;
  subtitle: string;
  reward: string;
  timestamp: string;
  icon: string;
  tone: 'primary' | 'tertiary' | 'secondary';
}

export interface FriendRival {
  id: string;
  name: string;
  university: string;
  level: number;
  online: boolean;
  specialty: string;
  winRate: number;
  avatarInitials: string;
}

export interface LeaderboardEntry {
  rank: number;
  id: string;
  name: string;
  university: string;
  level: number;
  xp: number;
  streak: number;
  isCurrentUser?: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  time: string;
  unread: boolean;
  icon: string;
  tone: 'primary' | 'tertiary' | 'secondary';
}

export interface UserProfile {
  name: string;
  email: string;
  university: string;
  level: number;
  title: string;
  seasonRank: number;
  totalXp: number;
  weeklyXp: number;
  weeklyGoal: number;
  streakDays: number;
  duelsWon: number;
  quizzesCompleted: number;
  accuracyPct: number;
  badges: Array<{
    id: string;
    name: string;
    tier: string;
    icon: string;
    unlocked: boolean;
    description: string;
  }>;
}

export interface ArenaSessionConfig {
  mode: ArenaMode;
  categoryId: string;
  title: string;
  rival?: FriendRival;
  questions: QuizQuestion[];
  bountyPerQuestion: number;
}
