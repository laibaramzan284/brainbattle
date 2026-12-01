import { Check, Pencil } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { AVATAR_CHOICES } from '../data/quizData';
import { UserProfile } from '../types/brainbattle';
import { computeLevelInfo } from '../utils/levelSystem';

interface ProfileCardProps {
  profile: UserProfile;
  totalXp: number;
  dailyStreak: number;
  onUpdateProfile: (next: UserProfile) => void;
}

export function ProfileCard({
  profile,
  totalXp,
  dailyStreak,
  onUpdateProfile,
}: ProfileCardProps) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(profile.name);
  const [username, setUsername] = useState(profile.username);
  const [university, setUniversity] = useState(profile.university);
  const [avatar, setAvatar] = useState(profile.avatar);

  const lvl = computeLevelInfo(totalXp);

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      name: name.trim() || 'BrainBattle Student',
      username: username.trim() || 'Student01',
      university: university.trim() || 'My University',
      avatar,
    });
    setEditing(false);
  };

  return (
    <div className="rounded-2xl bg-gradient-to-br from-surface-container-high via-surface-container to-secondary-container/25 border border-outline-variant/30 p-5 sm:p-6 shadow-md">
      {!editing ? (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <div className="w-16 h-16 rounded-2xl bg-surface-container-lowest border border-primary/30 flex items-center justify-center text-3xl shrink-0 shadow-inner">
              {profile.avatar}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-on-surface truncate">
                  {profile.name}
                </h2>
                <span className="text-xs font-bold text-primary">
                  Lvl {lvl.level}
                </span>
              </div>
              <p className="text-sm text-on-surface-variant truncate">
                @{profile.username} · {profile.university}
              </p>
              <p className="text-xs text-tertiary font-semibold mt-1 tabular-nums">
                {totalXp.toLocaleString()} Total XP · {dailyStreak}-Day Streak
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setName(profile.name);
              setUsername(profile.username);
              setUniversity(profile.university);
              setAvatar(profile.avatar);
              setEditing(true);
            }}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-surface-container-highest hover:bg-primary hover:text-on-primary text-xs font-bold text-on-surface transition-colors self-start sm:self-center min-h-[40px]"
          >
            <Pencil className="w-3.5 h-3.5" />
            <span>Edit Profile</span>
          </button>
        </div>
      ) : (
        <form onSubmit={handleSave} className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-on-surface">
              Edit Demo Profile
            </h2>
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="text-xs font-semibold text-on-surface-variant hover:text-on-surface"
            >
              Cancel
            </button>
          </div>

          <div>
            <span className="text-xs font-semibold text-on-surface-variant block mb-2">
              Choose Avatar
            </span>
            <div className="flex flex-wrap gap-2">
              {AVATAR_CHOICES.map((choice) => (
                <button
                  key={choice}
                  type="button"
                  onClick={() => setAvatar(choice)}
                  className={`w-11 h-11 rounded-xl text-xl flex items-center justify-center border transition-all ${
                    avatar === choice
                      ? 'bg-primary/20 border-primary scale-105'
                      : 'bg-surface-container-low border-outline-variant/30 hover:border-outline'
                  }`}
                >
                  {choice}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <label className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-on-surface-variant">
                Display Name
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/30 text-sm text-on-surface focus:outline-none focus:border-primary"
                required
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-on-surface-variant">
                Username
              </span>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/30 text-sm text-on-surface focus:outline-none focus:border-primary"
                required
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-on-surface-variant">
                University
              </span>
              <input
                type="text"
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
                className="px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/30 text-sm text-on-surface focus:outline-none focus:border-primary"
                required
              />
            </label>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-primary text-on-primary font-bold text-xs min-h-[40px]"
            >
              <Check className="w-4 h-4" />
              <span>Save Changes</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
