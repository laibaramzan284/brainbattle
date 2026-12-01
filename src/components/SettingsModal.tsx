import { Bell, Moon, RotateCcw, Sun, User, Volume2, VolumeX } from 'lucide-react';
import { useState } from 'react';
import { AppSettings } from '../types/brainbattle';
import { Modal } from './Modal';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AppSettings;
  onUpdateSettings: (next: AppSettings) => void;
  onGoToEditProfile: () => void;
  onResetAppData: () => void;
}

export function SettingsModal({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
  onGoToEditProfile,
  onResetAppData,
}: SettingsModalProps) {
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        title="Settings"
        subtitle="Customize appearance, audio, and local progress"
      >
        <div className="flex flex-col gap-3">
          {/* Theme Mode Toggle */}
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/25">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-primary/15 text-primary flex items-center justify-center">
                {settings.theme === 'dark' ? (
                  <Moon className="w-4 h-4" />
                ) : (
                  <Sun className="w-4 h-4" />
                )}
              </div>
              <div>
                <div className="text-sm font-bold text-on-surface">Appearance</div>
                <div className="text-xs text-on-surface-variant">
                  {settings.theme === 'dark' ? 'Dark Mode active' : 'Light Mode active'}
                </div>
              </div>
            </div>

            <div className="inline-flex p-1 rounded-lg bg-surface-container-highest">
              <button
                type="button"
                onClick={() => onUpdateSettings({ ...settings, theme: 'dark' })}
                className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors ${
                  settings.theme === 'dark'
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Dark
              </button>
              <button
                type="button"
                onClick={() => onUpdateSettings({ ...settings, theme: 'light' })}
                className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors ${
                  settings.theme === 'light'
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Light
              </button>
            </div>
          </div>

          {/* Sound Effects Toggle */}
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/25">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-secondary/15 text-secondary flex items-center justify-center">
                {settings.soundEnabled ? (
                  <Volume2 className="w-4 h-4" />
                ) : (
                  <VolumeX className="w-4 h-4" />
                )}
              </div>
              <div>
                <div className="text-sm font-bold text-on-surface">Sound Effects</div>
                <div className="text-xs text-on-surface-variant">
                  Audio feedback on answers &amp; level-ups
                </div>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={settings.soundEnabled}
              onClick={() =>
                onUpdateSettings({
                  ...settings,
                  soundEnabled: !settings.soundEnabled,
                })
              }
              className={`w-12 h-7 rounded-full transition-colors p-1 flex items-center ${
                settings.soundEnabled ? 'bg-primary justify-end' : 'bg-surface-container-highest justify-start'
              }`}
            >
              <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
            </button>
          </div>

          {/* Notifications Toggle */}
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/25">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-tertiary/15 text-tertiary flex items-center justify-center">
                <Bell className="w-4 h-4" />
              </div>
              <div>
                <div className="text-sm font-bold text-on-surface">Notifications</div>
                <div className="text-xs text-on-surface-variant">
                  Daily Challenge &amp; milestone alerts
                </div>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={settings.notificationsEnabled}
              onClick={() =>
                onUpdateSettings({
                  ...settings,
                  notificationsEnabled: !settings.notificationsEnabled,
                })
              }
              className={`w-12 h-7 rounded-full transition-colors p-1 flex items-center ${
                settings.notificationsEnabled
                  ? 'bg-primary justify-end'
                  : 'bg-surface-container-highest justify-start'
              }`}
            >
              <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
            </button>
          </div>

          {/* Edit Profile */}
          <button
            type="button"
            onClick={() => {
              onClose();
              onGoToEditProfile();
            }}
            className="flex items-center justify-between p-3.5 rounded-xl bg-surface-container-low hover:bg-surface-container-high border border-outline-variant/25 text-left transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-emerald-500/15 text-emerald-500 flex items-center justify-center">
                <User className="w-4 h-4" />
              </div>
              <div>
                <div className="text-sm font-bold text-on-surface">Edit Profile</div>
                <div className="text-xs text-on-surface-variant">
                  Update display name, username, university, or avatar
                </div>
              </div>
            </div>
            <span className="text-xs font-bold text-primary">Open</span>
          </button>

          {/* Reset App Data */}
          <button
            type="button"
            onClick={() => setConfirmResetOpen(true)}
            className="flex items-center justify-between p-3.5 rounded-xl bg-error-container/25 hover:bg-error-container/40 border border-error/30 text-left transition-colors mt-1"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-error/20 text-error flex items-center justify-center">
                <RotateCcw className="w-4 h-4" />
              </div>
              <div>
                <div className="text-sm font-bold text-error">Reset App Data</div>
                <div className="text-xs text-on-surface-variant">
                  Clear local progress and restore demo defaults
                </div>
              </div>
            </div>
            <span className="text-xs font-bold text-error">Reset</span>
          </button>
        </div>
      </Modal>

      {/* Confirmation Modal for Reset App Data */}
      <Modal
        isOpen={confirmResetOpen}
        onClose={() => setConfirmResetOpen(false)}
        title="Confirm Data Reset"
        subtitle="This will clear your XP, quiz history, achievements, and profile edits."
        maxWidthClass="max-w-sm"
      >
        <div className="flex gap-3 mt-2">
          <button
            type="button"
            onClick={() => setConfirmResetOpen(false)}
            className="flex-1 py-2.5 px-4 rounded-xl bg-surface-container-high text-on-surface text-sm font-semibold min-h-[44px]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              setConfirmResetOpen(false);
              onClose();
              onResetAppData();
            }}
            className="flex-1 py-2.5 px-4 rounded-xl bg-error text-white dark:text-on-error text-sm font-bold min-h-[44px]"
          >
            Reset Everything
          </button>
        </div>
      </Modal>
    </>
  );
}
