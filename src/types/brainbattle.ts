export type NavPageId = 'home' | 'play' | 'leaderboard' | 'achievements' | 'profile';

export type QuizMode = 'solo' | 'battle' | 'daily';

export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type SubjectId =
  | 'computer-science'
  | 'programming'
  | 'mathematics'
  | 'physics'
  | 'english'
  | 'general-knowledge'
  | 'chemistry'
  | 'information-technology';

export interface SubjectInfo {
  id: SubjectId;
  name: string;
  description: string;
  availableQuizzes: number;
  accent: 'primary' | 'secondary' | 'tertiary' | 'emerald';
}

export interface QuizQuestion {
  id: string;
  subject: SubjectId;
  subjectName: string;
  difficulty: Difficulty;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface QuestionAttempt {
  questionId: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  selectedIndex: number | null;
  isCorrect: boolean;
  timedOut: boolean;
  explanation: string;
  timeSpentSec: number;
}

export interface QuizResultRecord {
  id: string;
  quizName: string;
  mode: QuizMode;
  subject: SubjectId | 'mixed';
  subjectName: string;
  difficulty: Difficulty;
  questionCount: number;
  score: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  accuracy: number;
  timeTakenSec: number;
  xpEarned: number;
  xpBreakdown: {
    baseXp: number;
    completionBonus: number;
    perfectBonus: number;
    battleBonus: number;
  };
  dateIso: string;
  opponent?: {
    name: string;
    university: string;
    avatar: string;
    score: number;
    correctCount: number;
    wonByPlayer: boolean;
  };
  attempts: QuestionAttempt[];
  newlyUnlockedAchievements: string[];
}

export interface SimulatedOpponent {
  id: string;
  name: string;
  username: string;
  university: string;
  level: number;
  avatar: string;
  specialty: string;
  accuracyProfile: number;
}

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  iconName: string;
}

export interface LeaderboardPlayer {
  id: string;
  name: string;
  username: string;
  university: string;
  avatar: string;
  weeklyXp: number;
  allTimeXp: number;
  streak: number;
  isFriend: boolean;
  isCurrentUser?: boolean;
}

export interface UserProfile {
  name: string;
  username: string;
  university: string;
  avatar: string;
}

export interface AppSettings {
  theme: 'dark' | 'light';
  soundEnabled: boolean;
  notificationsEnabled: boolean;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  time: string;
  unread: boolean;
}

export interface BrainBattleState {
  profile: UserProfile;
  totalXp: number;
  weeklyXp: number;
  dailyStreak: number;
  lastPlayedDate: string | null;
  battlesWon: number;
  questionsAnswered: number;
  unlockedAchievementIds: string[];
  history: QuizResultRecord[];
  settings: AppSettings;
  leaderboardPlayers: LeaderboardPlayer[];
  notifications: AppNotification[];
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  tone?: 'info' | 'success' | 'warning';
}
