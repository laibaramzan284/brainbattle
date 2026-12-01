import { Sparkles } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { AchievementsPage } from './components/AchievementsPage';
import { AppLayout } from './components/AppLayout';
import { Dashboard } from './components/Dashboard';
import { LeaderboardPage } from './components/LeaderboardPage';
import { Modal } from './components/Modal';
import { PlayPage } from './components/PlayPage';
import { ProfilePage } from './components/ProfilePage';
import { QuizEngine } from './components/QuizEngine';
import { ResultCard } from './components/ResultCard';
import { SettingsModal } from './components/SettingsModal';
import { Toast } from './components/Toast';
import {
  ACHIEVEMENTS,
  getDailyChallengeConfig,
  SUBJECTS,
} from './data/quizData';
import {
  AppSettings,
  BrainBattleState,
  Difficulty,
  NavPageId,
  QuizMode,
  QuizResultRecord,
  SimulatedOpponent,
  SubjectId,
  ToastMessage,
  UserProfile,
} from './types/brainbattle';
import { computeLevelInfo } from './utils/levelSystem';
import { playSoundEffect } from './utils/sound';
import { loadAppState, resetAppState, saveAppState } from './utils/storage';

interface ActiveQuizConfig {
  sessionKey: number;
  mode: QuizMode;
  subject: SubjectId | 'mixed';
  difficulty: Difficulty;
  count: number;
  title: string;
  opponent?: SimulatedOpponent;
}

export default function App() {
  const [state, setState] = useState<BrainBattleState>(() => loadAppState());
  const [activePage, setActivePage] = useState<NavPageId>('home');
  const [playInitialSubject, setPlayInitialSubject] =
    useState<SubjectId>('computer-science');
  const [playInitialMode, setPlayInitialMode] = useState<QuizMode>('solo');
  const [activeQuiz, setActiveQuiz] = useState<ActiveQuizConfig | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [inspectedHistory, setInspectedHistory] =
    useState<QuizResultRecord | null>(null);
  const [levelUpCelebration, setLevelUpCelebration] = useState<{
    newLevel: number;
    title: string;
  } | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Sync dark/light class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (state.settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.settings.theme]);

  // Persist to LocalStorage whenever state updates
  useEffect(() => {
    saveAppState(state);
  }, [state]);

  const pushToast = useCallback(
    (title: string, description?: string, tone: ToastMessage['tone'] = 'info') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev, { id, title, description, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4200);
    },
    []
  );

  // Compute progress percentage per subject from completed quizzes
  const subjectProgress = useMemo(() => {
    const map = {} as Record<SubjectId, number>;
    for (const s of SUBJECTS) {
      const entries = state.history.filter((h) => h.subject === s.id);
      if (entries.length === 0) {
        map[s.id] = 0;
      } else {
        const bestOrAvg = Math.round(
          entries.reduce((sum, e) => sum + e.accuracy, 0) / entries.length
        );
        map[s.id] = Math.min(100, Math.max(bestOrAvg, Math.min(100, entries.length * 15)));
      }
    }
    return map;
  }, [state.history]);

  const handleLaunchQuiz = (config: {
    mode: QuizMode;
    subject: SubjectId | 'mixed';
    difficulty: Difficulty;
    count: number;
    title: string;
    opponent?: SimulatedOpponent;
  }) => {
    setActiveQuiz({
      ...config,
      sessionKey: Date.now(),
    });
  };

  const handleStartDailyChallenge = () => {
    const daily = getDailyChallengeConfig();
    handleLaunchQuiz({
      mode: 'daily',
      subject: daily.subject,
      difficulty: daily.difficulty,
      count: daily.count,
      title: daily.title,
    });
  };

  const handleFinishQuiz = (draftResult: QuizResultRecord): QuizResultRecord => {
    const prevLevel = computeLevelInfo(state.totalXp).level;
    const todayKey = new Date().toISOString().slice(0, 10);

    // Update streak
    let nextStreak = state.dailyStreak;
    if (state.lastPlayedDate !== todayKey) {
      if (state.lastPlayedDate) {
        const prevDate = new Date(state.lastPlayedDate);
        const currDate = new Date(todayKey);
        const diffDays = Math.round(
          (currDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24)
        );
        nextStreak = diffDays === 1 ? state.dailyStreak + 1 : 1;
      } else {
        nextStreak = 1;
      }
    }

    const nextHistory = [draftResult, ...state.history];
    const nextBattlesWon =
      state.battlesWon + (draftResult.opponent?.wonByPlayer ? 1 : 0);
    const nextQuestionsAnswered =
      state.questionsAnswered +
      (draftResult.correctCount + draftResult.incorrectCount);

    // Evaluate achievements
    const distinctSubjects = new Set(
      nextHistory
        .map((h) => h.subject)
        .filter((s) => s !== 'mixed')
    );

    const avgSecPerQ =
      draftResult.timeTakenSec / Math.max(1, draftResult.questionCount);

    const newlyUnlocked: string[] = [];
    const checkUnlock = (id: string, condition: boolean) => {
      if (condition && !state.unlockedAchievementIds.includes(id)) {
        newlyUnlocked.push(id);
      }
    };

    checkUnlock('first-quiz', nextHistory.length >= 1);
    checkUnlock('quiz-master', nextHistory.length >= 10);
    checkUnlock('perfect-score', draftResult.accuracy === 100);
    checkUnlock('battle-champion', nextBattlesWon >= 1);
    checkUnlock('knowledge-explorer', distinctSubjects.size >= 4);
    checkUnlock('five-day-streak', nextStreak >= 5);
    checkUnlock('ten-day-streak', nextStreak >= 10);
    checkUnlock(
      'speed-solver',
      avgSecPerQ <= 8 && draftResult.accuracy >= 80
    );
    checkUnlock('hundred-questions', nextQuestionsAnswered >= 100);

    const achievementBonusXp = newlyUnlocked.reduce((sum, id) => {
      const def = ACHIEVEMENTS.find((a) => a.id === id);
      return sum + (def?.xpReward || 0);
    }, 0);

    const finalizedResult: QuizResultRecord = {
      ...draftResult,
      newlyUnlockedAchievements: newlyUnlocked,
    };

    const nextTotalXp = state.totalXp + draftResult.xpEarned + achievementBonusXp;
    const nextWeeklyXp = state.weeklyXp + draftResult.xpEarned + achievementBonusXp;
    const nextLevelInfo = computeLevelInfo(nextTotalXp);

    setState((prev) => ({
      ...prev,
      totalXp: nextTotalXp,
      weeklyXp: nextWeeklyXp,
      dailyStreak: nextStreak,
      lastPlayedDate: todayKey,
      battlesWon: nextBattlesWon,
      questionsAnswered: nextQuestionsAnswered,
      unlockedAchievementIds: [
        ...prev.unlockedAchievementIds,
        ...newlyUnlocked,
      ],
      history: [finalizedResult, ...prev.history],
      notifications: [
        ...(newlyUnlocked.length > 0
          ? [
              {
                id: `notif-ach-${Date.now()}`,
                title: `Achievement Unlocked!`,
                message: newlyUnlocked
                  .map((id) => ACHIEVEMENTS.find((a) => a.id === id)?.title || id)
                  .join(', '),
                time: 'Just now',
                unread: true,
              },
            ]
          : []),
        ...prev.notifications.slice(0, 8),
      ],
    }));

    if (nextLevelInfo.level > prevLevel) {
      playSoundEffect('levelup', state.settings.soundEnabled);
      setLevelUpCelebration({
        newLevel: nextLevelInfo.level,
        title: nextLevelInfo.title,
      });
    } else {
      playSoundEffect('complete', state.settings.soundEnabled);
    }

    for (const achId of newlyUnlocked) {
      const ach = ACHIEVEMENTS.find((a) => a.id === achId);
      if (ach) {
        pushToast(
          `Achievement Unlocked: ${ach.title}`,
          `+${ach.xpReward} XP Milestone`,
          'success'
        );
      }
    }

    return finalizedResult;
  };

  const handleUpdateProfile = (nextProfile: UserProfile) => {
    setState((prev) => ({ ...prev, profile: nextProfile }));
    pushToast('Profile Updated', `Saved changes for ${nextProfile.name}`, 'success');
  };

  const handleUpdateSettings = (nextSettings: AppSettings) => {
    setState((prev) => ({ ...prev, settings: nextSettings }));
  };

  const handleResetAppData = () => {
    const fresh = resetAppState();
    setState(fresh);
    setActiveQuiz(null);
    setActivePage('home');
    pushToast('App Data Reset', 'Progress restored to demo defaults.', 'info');
  };

  return (
    <>
      {activeQuiz ? (
        <QuizEngine
          key={activeQuiz.sessionKey}
          mode={activeQuiz.mode}
          subject={activeQuiz.subject}
          difficulty={activeQuiz.difficulty}
          questionCount={activeQuiz.count}
          title={activeQuiz.title}
          opponent={activeQuiz.opponent}
          soundEnabled={state.settings.soundEnabled}
          totalXp={state.totalXp}
          dailyStreak={state.dailyStreak}
          onFinishQuiz={handleFinishQuiz}
          onPlayAgain={() =>
            setActiveQuiz((prev) =>
              prev ? { ...prev, sessionKey: Date.now() } : null
            )
          }
          onExitToHome={() => {
            setActiveQuiz(null);
            setActivePage('home');
          }}
        />
      ) : (
        <AppLayout
          activePage={activePage}
          onNavigate={setActivePage}
          profile={state.profile}
          totalXp={state.totalXp}
          dailyStreak={state.dailyStreak}
          notifications={state.notifications}
          notificationsEnabled={state.settings.notificationsEnabled}
          onMarkAllRead={() =>
            setState((prev) => ({
              ...prev,
              notifications: prev.notifications.map((n) => ({
                ...n,
                unread: false,
              })),
            }))
          }
          onOpenSettings={() => setSettingsOpen(true)}
        >
          {activePage === 'home' && (
            <Dashboard
              state={state}
              subjectProgress={subjectProgress}
              onNavigate={(page) => {
                if (page === 'play') {
                  setPlayInitialMode('solo');
                }
                setActivePage(page);
              }}
              onQuickStartQuiz={(params) => handleLaunchQuiz(params)}
              onStartDailyChallenge={handleStartDailyChallenge}
              onSelectSubject={(subjectId) => {
                setPlayInitialSubject(subjectId);
                setPlayInitialMode('solo');
                setActivePage('play');
              }}
              onInspectHistoryItem={(item) => setInspectedHistory(item)}
            />
          )}

          {activePage === 'play' && (
            <PlayPage
              initialSubject={playInitialSubject}
              initialMode={playInitialMode}
              subjectProgress={subjectProgress}
              onLaunchQuiz={handleLaunchQuiz}
            />
          )}

          {activePage === 'leaderboard' && <LeaderboardPage state={state} />}

          {activePage === 'achievements' && <AchievementsPage state={state} />}

          {activePage === 'profile' && (
            <ProfilePage
              state={state}
              onUpdateProfile={handleUpdateProfile}
              onOpenSettings={() => setSettingsOpen(true)}
            />
          )}
        </AppLayout>
      )}

      {/* Settings Modal */}
      <SettingsModal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        settings={state.settings}
        onUpdateSettings={handleUpdateSettings}
        onGoToEditProfile={() => setActivePage('profile')}
        onResetAppData={handleResetAppData}
      />

      {/* History Detail Inspection Modal from Dashboard */}
      <Modal
        isOpen={Boolean(inspectedHistory)}
        onClose={() => setInspectedHistory(null)}
        title={inspectedHistory?.quizName || 'Quiz Details'}
        subtitle={
          inspectedHistory
            ? `Completed on ${new Date(inspectedHistory.dateIso).toLocaleString()}`
            : undefined
        }
        maxWidthClass="max-w-2xl"
      >
        {inspectedHistory && (
          <ResultCard
            result={inspectedHistory}
            totalXp={state.totalXp}
            dailyStreak={state.dailyStreak}
            showActions={false}
          />
        )}
      </Modal>

      {/* Level-Up Celebration Modal */}
      <Modal
        isOpen={Boolean(levelUpCelebration)}
        onClose={() => setLevelUpCelebration(null)}
        title="Level Up!"
        maxWidthClass="max-w-sm"
      >
        {levelUpCelebration && (
          <div className="flex flex-col items-center text-center py-2">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-secondary-container to-primary text-on-primary flex items-center justify-center mb-4 animate-bounce shadow-lg">
              <Sparkles className="w-8 h-8" />
            </div>
            <div className="font-display text-3xl font-extrabold text-primary">
              Level {levelUpCelebration.newLevel}
            </div>
            <div className="text-sm font-bold text-on-surface mt-1">
              {levelUpCelebration.title}
            </div>
            <p className="text-xs text-on-surface-variant mt-2">
              Your XP progression unlocked a new BrainBattle tier. Keep the streak alive!
            </p>
            <button
              type="button"
              onClick={() => setLevelUpCelebration(null)}
              className="mt-5 w-full py-3 rounded-xl bg-primary text-on-primary font-display font-bold text-sm"
            >
              Continue
            </button>
          </div>
        )}
      </Modal>

      {/* Toast Stack */}
      <Toast
        toasts={toasts}
        onDismiss={(id) =>
          setToasts((prev) => prev.filter((t) => t.id !== id))
        }
      />
    </>
  );
}
