import {
  DEMO_LEADERBOARD_PLAYERS,
  INITIAL_NOTIFICATIONS,
} from '../data/quizData';
import { BrainBattleState } from '../types/brainbattle';

const STORAGE_KEY = 'brainbattle_app_state_v2';

export function getInitialState(): BrainBattleState {
  return {
    profile: {
      name: 'BrainBattle Student',
      username: 'Student01',
      university: 'My University',
      avatar: '🎓',
    },
    totalXp: 350,
    weeklyXp: 350,
    dailyStreak: 1,
    lastPlayedDate: null,
    battlesWon: 0,
    questionsAnswered: 0,
    unlockedAchievementIds: [],
    history: [],
    settings: {
      theme: 'dark',
      soundEnabled: true,
      notificationsEnabled: true,
    },
    leaderboardPlayers: DEMO_LEADERBOARD_PLAYERS,
    notifications: INITIAL_NOTIFICATIONS,
  };
}

export function loadAppState(): BrainBattleState {
  const defaults = getInitialState();
  if (typeof window === 'undefined') return defaults;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;

    const parsed = JSON.parse(raw) as Partial<BrainBattleState>;
    if (!parsed || typeof parsed !== 'object') return defaults;

    return {
      profile: {
        name:
          typeof parsed.profile?.name === 'string' && parsed.profile.name.trim()
            ? parsed.profile.name
            : defaults.profile.name,
        username:
          typeof parsed.profile?.username === 'string' && parsed.profile.username.trim()
            ? parsed.profile.username
            : defaults.profile.username,
        university:
          typeof parsed.profile?.university === 'string' && parsed.profile.university.trim()
            ? parsed.profile.university
            : defaults.profile.university,
        avatar:
          typeof parsed.profile?.avatar === 'string' && parsed.profile.avatar.trim()
            ? parsed.profile.avatar
            : defaults.profile.avatar,
      },
      totalXp:
        typeof parsed.totalXp === 'number' && Number.isFinite(parsed.totalXp) && parsed.totalXp >= 0
          ? parsed.totalXp
          : defaults.totalXp,
      weeklyXp:
        typeof parsed.weeklyXp === 'number' && Number.isFinite(parsed.weeklyXp) && parsed.weeklyXp >= 0
          ? parsed.weeklyXp
          : defaults.weeklyXp,
      dailyStreak:
        typeof parsed.dailyStreak === 'number' && Number.isFinite(parsed.dailyStreak) && parsed.dailyStreak >= 0
          ? parsed.dailyStreak
          : defaults.dailyStreak,
      lastPlayedDate:
        typeof parsed.lastPlayedDate === 'string' ? parsed.lastPlayedDate : null,
      battlesWon:
        typeof parsed.battlesWon === 'number' && Number.isFinite(parsed.battlesWon) && parsed.battlesWon >= 0
          ? parsed.battlesWon
          : 0,
      questionsAnswered:
        typeof parsed.questionsAnswered === 'number' &&
        Number.isFinite(parsed.questionsAnswered) &&
        parsed.questionsAnswered >= 0
          ? parsed.questionsAnswered
          : 0,
      unlockedAchievementIds: Array.isArray(parsed.unlockedAchievementIds)
        ? parsed.unlockedAchievementIds.filter((id): id is string => typeof id === 'string')
        : [],
      history: Array.isArray(parsed.history) ? parsed.history : [],
      settings: {
        theme: parsed.settings?.theme === 'light' ? 'light' : 'dark',
        soundEnabled:
          typeof parsed.settings?.soundEnabled === 'boolean'
            ? parsed.settings.soundEnabled
            : true,
        notificationsEnabled:
          typeof parsed.settings?.notificationsEnabled === 'boolean'
            ? parsed.settings.notificationsEnabled
            : true,
      },
      leaderboardPlayers:
        Array.isArray(parsed.leaderboardPlayers) && parsed.leaderboardPlayers.length > 0
          ? parsed.leaderboardPlayers
          : defaults.leaderboardPlayers,
      notifications:
        Array.isArray(parsed.notifications) && parsed.notifications.length > 0
          ? parsed.notifications
          : defaults.notifications,
    };
  } catch {
    // Handle invalid or corrupted LocalStorage safely
    return defaults;
  }
}

export function saveAppState(state: BrainBattleState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota or storage unavailability errors
  }
}

export function resetAppState(): BrainBattleState {
  const defaults = getInitialState();
  saveAppState(defaults);
  return defaults;
}
