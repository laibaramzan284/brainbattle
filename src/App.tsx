import { useState } from 'react';
import { AppShell } from './components/AppShell';
import { AuthScreen } from './components/AuthScreen';
import { HomeDashboard } from './components/HomeDashboard';
import { LeaderboardView } from './components/LeaderboardView';
import { OnboardingScreen } from './components/OnboardingScreen';
import { PlayHub } from './components/PlayHub';
import { ProfileView } from './components/ProfileView';
import { QuizArena } from './components/QuizArena';
import { SplashScreen } from './components/SplashScreen';
import {
  buildQuizQuestions,
  INITIAL_ACTIVITY,
  INITIAL_LEADERBOARD,
  INITIAL_NOTIFICATIONS,
  INITIAL_USER_PROFILE,
  QUIZ_CATEGORIES,
} from './data/quizData';
import {
  ActivityItem,
  ArenaMode,
  ArenaSessionConfig,
  FriendRival,
  LeaderboardEntry,
  NotificationItem,
  QuizCategory,
  ScreenId,
  UserProfile,
} from './types/brainbattle';

export default function App() {
  const [screen, setScreen] = useState<ScreenId>('splash');
  const [authInitialMode, setAuthInitialMode] = useState<'login' | 'signup'>('login');
  const [user, setUser] = useState<UserProfile>(INITIAL_USER_PROFILE);
  const [categories, setCategories] = useState<QuizCategory[]>(QUIZ_CATEGORIES);
  const [activities, setActivities] = useState<ActivityItem[]>(INITIAL_ACTIVITY);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(INITIAL_LEADERBOARD);
  const [activeSession, setActiveSession] = useState<ArenaSessionConfig | null>(null);

  const handleAuthenticate = (payload: {
    name: string;
    email: string;
    university: string;
  }) => {
    setUser((prev) => ({
      ...prev,
      name: payload.name,
      email: payload.email,
      university: payload.university,
    }));
    setLeaderboard((prev) =>
      prev.map((entry) =>
        entry.isCurrentUser
          ? { ...entry, name: payload.name, university: payload.university }
          : entry
      )
    );
    setScreen('home');
  };

  const handleStartQuiz = (
    mode: ArenaMode,
    categoryId: string,
    rival?: FriendRival
  ) => {
    const cat = categories.find((c) => c.id === categoryId) || categories[0];
    const questionCount = mode === 'daily' ? 5 : 5;
    const questions = buildQuizQuestions(cat.id, questionCount);
    const title =
      mode === 'daily'
        ? 'Daily Challenge: Data Structures Blitz'
        : mode === 'duel' && rival
          ? `1v1 Duel vs. ${rival.name}`
          : `${cat.name} Practice`;

    setActiveSession({
      mode,
      categoryId: cat.id,
      title,
      rival,
      questions,
      bountyPerQuestion: mode === 'daily' ? 50 : mode === 'duel' ? 60 : 40,
    });
    setScreen('arena');
  };

  const handleArenaComplete = (summary: {
    correctCount: number;
    totalQuestions: number;
    earnedXp: number;
    duelWon?: boolean;
    rivalScore?: number;
    playerScore: number;
  }) => {
    if (!activeSession) {
      setScreen('home');
      return;
    }

    const bonusXp =
      activeSession.mode === 'daily' && summary.correctCount >= 3 ? 100 : 0;
    const totalAddedXp = summary.earnedXp + bonusXp;

    setUser((prev) => {
      const nextTotalXp = prev.totalXp + totalAddedXp;
      const nextWeeklyXp = prev.weeklyXp + totalAddedXp;
      const nextLevel = Math.max(prev.level, 18 + Math.floor((nextTotalXp - 14850) / 500));
      const newRank =
        nextTotalXp >= 16420
          ? 1
          : nextTotalXp >= 15890
            ? 2
            : nextTotalXp >= 15210
              ? 3
              : 4;

      return {
        ...prev,
        totalXp: nextTotalXp,
        weeklyXp: nextWeeklyXp,
        level: nextLevel,
        seasonRank: newRank,
        duelsWon: summary.duelWon ? prev.duelsWon + 1 : prev.duelsWon,
        quizzesCompleted: prev.quizzesCompleted + 1,
        accuracyPct: Math.min(
          99,
          Math.round(
            (prev.accuracyPct * 0.85) +
              ((summary.correctCount / summary.totalQuestions) * 100 * 0.15)
          )
        ),
      };
    });

    // Update category mastery
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id === activeSession.categoryId
          ? {
              ...cat,
              mastery: Math.min(
                100,
                cat.mastery + Math.max(1, Math.round(summary.correctCount * 1.2))
              ),
              quizCount: cat.quizCount + 1,
            }
          : cat
      )
    );

    // Update leaderboard user XP
    setLeaderboard((prev) =>
      prev.map((entry) =>
        entry.isCurrentUser ? { ...entry, xp: entry.xp + totalAddedXp } : entry
      )
    );

    // Prepend live activity item
    const activityTitle =
      activeSession.mode === 'duel' && activeSession.rival
        ? summary.duelWon
          ? `Defeated ${activeSession.rival.name}`
          : `Dueled ${activeSession.rival.name}`
        : `Completed ${activeSession.title}`;

    setActivities((prev) => [
      {
        id: `act-${Date.now()}`,
        title: activityTitle,
        subtitle: `${summary.correctCount}/${summary.totalQuestions} accurate · Live Arena`,
        reward: `+${totalAddedXp} XP`,
        timestamp: 'Just now',
        icon: activeSession.mode === 'duel' ? 'trophy' : 'bolt',
        tone: activeSession.mode === 'daily' ? 'tertiary' : 'primary',
      },
      ...prev.slice(0, 5),
    ]);

    setActiveSession(null);
    setScreen('home');
  };

  if (screen === 'splash') {
    return <SplashScreen onComplete={() => setScreen('onboarding')} />;
  }

  if (screen === 'onboarding') {
    return (
      <OnboardingScreen
        onStartJourney={() => {
          setAuthInitialMode('signup');
          setScreen('auth');
        }}
        onLogIn={() => {
          setAuthInitialMode('login');
          setScreen('auth');
        }}
      />
    );
  }

  if (screen === 'auth') {
    return (
      <AuthScreen
        initialMode={authInitialMode}
        onAuthenticate={handleAuthenticate}
        onBackToOnboarding={() => setScreen('onboarding')}
      />
    );
  }

  if (screen === 'arena' && activeSession) {
    return (
      <QuizArena
        session={activeSession}
        userName={user.name}
        onExit={() => {
          setActiveSession(null);
          setScreen('home');
        }}
        onComplete={handleArenaComplete}
      />
    );
  }

  const activeTab: 'home' | 'play' | 'leaderboard' | 'profile' =
    screen === 'play' || screen === 'leaderboard' || screen === 'profile'
      ? screen
      : 'home';

  return (
    <AppShell
      activeTab={activeTab}
      onNavigate={(tab) => setScreen(tab)}
      notifications={notifications}
      onMarkAllRead={() =>
        setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))
      }
      onQuickStartDaily={() => handleStartQuiz('daily', 'data-structures')}
      userName={user.name}
    >
      {activeTab === 'home' && (
        <HomeDashboard
          user={user}
          categories={categories}
          activities={activities}
          onStartQuiz={handleStartQuiz}
          onViewAllCategories={() => setScreen('play')}
        />
      )}
      {activeTab === 'play' && (
        <PlayHub categories={categories} onStartQuiz={handleStartQuiz} />
      )}
      {activeTab === 'leaderboard' && (
        <LeaderboardView entries={leaderboard} userUniversity={user.university} />
      )}
      {activeTab === 'profile' && (
        <ProfileView
          user={user}
          categories={categories}
          onReplayOnboarding={() => setScreen('onboarding')}
          onSignOut={() => {
            setAuthInitialMode('login');
            setScreen('auth');
          }}
        />
      )}
    </AppShell>
  );
}
