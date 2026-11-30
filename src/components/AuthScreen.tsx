import { FormEvent, useState } from 'react';
import { EMBLEM_IMAGE_PATH } from '../data/quizData';
import { BrandImage } from './BrandImage';

interface AuthScreenProps {
  initialMode?: 'login' | 'signup';
  onAuthenticate: (payload: { name: string; email: string; university: string }) => void;
  onBackToOnboarding: () => void;
}

type LegalTopic = 'rules' | 'terms' | 'privacy' | 'forgot' | null;

export function AuthScreen({
  initialMode = 'login',
  onAuthenticate,
  onBackToOnboarding,
}: AuthScreenProps) {
  const [authTab, setAuthTab] = useState<'login' | 'signup'>(initialMode);
  const [email, setEmail] = useState('laiba.khan@university.edu');
  const [fullName, setFullName] = useState('Laiba');
  const [university, setUniversity] = useState('MIT Varsity Chapter');
  const [password, setPassword] = useState('quantumScholar99!');
  const [showPass, setShowPass] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [legalModal, setLegalModal] = useState<LegalTopic>(null);
  const [resetSent, setResetSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setErrorMsg('Please enter a valid institutional email address.');
      return;
    }
    if (password.trim().length < 6) {
      setErrorMsg('Passkey must be at least 6 characters.');
      return;
    }
    const derivedName =
      authTab === 'signup'
        ? fullName.trim() || 'Scholar'
        : trimmedEmail.split('@')[0].split('.')[0].replace(/^./, (c) => c.toUpperCase()) ||
          'Laiba';

    onAuthenticate({
      name: derivedName,
      email: trimmedEmail,
      university: university.trim() || 'MIT Varsity Chapter',
    });
  };

  const handleFederatedSignIn = (providerName: string) => {
    onAuthenticate({
      name: 'Laiba',
      email:
        providerName === 'Google'
          ? 'laiba.khan@university.edu'
          : 'student.id@mit.edu',
      university: 'MIT Varsity Chapter',
    });
  };

  return (
    <main className="flex flex-col relative w-full bg-surface min-h-screen pt-safe pb-safe overflow-x-hidden">
      <div className="w-full max-w-md lg:max-w-4xl mx-auto px-4 sm:px-6 py-6 flex-1 flex flex-col justify-center">
        {/* Back button row */}
        <div className="mb-3">
          <button
            type="button"
            onClick={onBackToOnboarding}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container hover:bg-surface-container-high text-xs font-semibold text-on-surface-variant hover:text-primary transition-colors min-h-[38px]"
          >
            <span className="material-symbols-outlined text-[16px]">arrow_back</span>
            <span>Back</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-10 lg:items-center">
          {/* Brand Emblem & Arena Identity Column */}
          <div className="lg:col-span-5 relative w-full flex flex-col items-center lg:items-start text-center lg:text-left pt-2 pb-6 lg:pb-0">
            <div className="absolute -top-10 left-1/2 lg:left-16 -translate-x-1/2 w-48 h-48 bg-primary/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute top-4 left-1/2 lg:left-24 -translate-x-1/2 w-32 h-32 bg-secondary/15 rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center lg:items-start justify-center">
              <div className="relative flex items-center justify-center w-20 h-20 lg:w-24 lg:h-24 rounded-2xl bg-surface-container shadow-xl overflow-hidden border border-outline-variant/25">
                <div className="absolute inset-0 bg-gradient-to-tr from-secondary-container/40 to-primary-container/20" />
                <BrandImage
                  src={EMBLEM_IMAGE_PATH}
                  alt="BrainBattle Emblem"
                  className="w-full h-full object-cover relative z-10"
                  fallbackIcon="psychology"
                />
              </div>

              <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-high text-primary text-[10px] font-bold uppercase tracking-wider shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
                <span>Collegiate Arena S4</span>
              </div>

              <h1 className="mt-3 font-display text-[26px] sm:text-3xl font-bold text-on-surface tracking-tight leading-tight">
                {authTab === 'login' ? 'Welcome Back, Scholar' : 'Join the Varsity Arena'}
              </h1>

              <p className="mt-1.5 text-[13px] sm:text-sm text-on-surface-variant max-w-[300px] lg:max-w-sm">
                {authTab === 'login'
                  ? 'Sign in to sync your quiz telemetry and live campus rank'
                  : 'Verify your academic chapter and begin climbing the season ladder'}
              </p>

              {/* Desktop seasonal highlight card */}
              <div className="hidden lg:flex flex-col gap-2 mt-6 p-4 rounded-xl bg-surface-container-low border border-outline-variant/20 w-full">
                <div className="flex items-center justify-between text-xs font-bold text-primary">
                  <span>Season 4 Varsity Split</span>
                  <span>142 Chapters</span>
                </div>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Compete across 12 academic disciplines with real-time 1v1 matchmaking and weekly XP milestones.
                </p>
              </div>
            </div>
          </div>

          {/* Auth Card Column */}
          <div className="lg:col-span-7 flex flex-col bg-surface lg:bg-surface-container-low/60 lg:p-7 lg:rounded-2xl lg:border lg:border-outline-variant/20 lg:shadow-2xl">
            {/* Segmented Control */}
            <div className="relative w-full bg-surface-container-lowest p-1 rounded-xl shadow-inner">
              <div className="grid grid-cols-2 gap-1 relative z-10">
                <button
                  type="button"
                  onClick={() => {
                    setAuthTab('login');
                    setErrorMsg(null);
                  }}
                  className={`w-full py-2.5 rounded-lg text-sm font-bold transition-all duration-200 flex items-center justify-center gap-1.5 min-h-[44px] ${
                    authTab === 'login'
                      ? 'bg-surface-container-high text-primary shadow-[0_0_15px_rgba(76,215,246,0.2)]'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">login</span>
                  <span>Log In</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthTab('signup');
                    setErrorMsg(null);
                  }}
                  className={`w-full py-2.5 rounded-lg text-sm font-bold transition-all duration-200 flex items-center justify-center gap-1.5 min-h-[44px] ${
                    authTab === 'signup'
                      ? 'bg-surface-container-high text-secondary shadow-[0_0_15px_rgba(208,188,255,0.2)]'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">person_add</span>
                  <span>Sign Up</span>
                </button>
              </div>
            </div>

            {/* Credentials Form */}
            <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-4">
              {authTab === 'signup' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="scholar-name"
                      className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider"
                    >
                      Scholar Name
                    </label>
                    <div className="relative flex items-center rounded-xl bg-surface-container-low border border-outline-variant/20 focus-within:border-secondary/60 focus-within:bg-surface-container transition-all">
                      <span className="material-symbols-outlined absolute left-3.5 text-on-surface-variant text-[20px] pointer-events-none">
                        person
                      </span>
                      <input
                        id="scholar-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your display name"
                        className="w-full pl-11 pr-4 py-3 rounded-xl bg-transparent text-[15px] text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="campus-chapter"
                      className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider"
                    >
                      University Chapter
                    </label>
                    <div className="relative flex items-center rounded-xl bg-surface-container-low border border-outline-variant/20 focus-within:border-secondary/60 focus-within:bg-surface-container transition-all">
                      <span className="material-symbols-outlined absolute left-3.5 text-on-surface-variant text-[20px] pointer-events-none">
                        school
                      </span>
                      <input
                        id="campus-chapter"
                        type="text"
                        value={university}
                        onChange={(e) => setUniversity(e.target.value)}
                        placeholder="University chapter"
                        className="w-full pl-11 pr-4 py-3 rounded-xl bg-transparent text-[15px] text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Email Field */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="campus-email"
                    className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider"
                  >
                    Institutional Email
                  </label>
                  <span className="text-[10px] font-bold text-primary/85 flex items-center gap-1">
                    <span className="material-symbols-outlined text-[12px]">verified</span>
                    .edu verified
                  </span>
                </div>
                <div className="relative flex items-center rounded-xl bg-surface-container-low border border-outline-variant/20 focus-within:bg-surface-container focus-within:border-primary/60 focus-within:shadow-[0_0_20px_rgba(76,215,246,0.2)] transition-all">
                  <span className="material-symbols-outlined absolute left-3.5 text-on-surface-variant text-[20px] pointer-events-none">
                    alternate_email
                  </span>
                  <input
                    id="campus-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="scholar@university.edu"
                    className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-transparent text-[15px] text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="master-pass"
                    className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider"
                  >
                    Passkey
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setResetSent(false);
                      setLegalModal('forgot');
                    }}
                    className="text-xs font-semibold text-primary hover:text-primary-fixed transition-colors"
                  >
                    Forgot Passkey?
                  </button>
                </div>
                <div className="relative flex items-center rounded-xl bg-surface-container-low border border-outline-variant/20 focus-within:bg-surface-container focus-within:border-secondary/60 focus-within:shadow-[0_0_20px_rgba(208,188,255,0.2)] transition-all">
                  <span className="material-symbols-outlined absolute left-3.5 text-on-surface-variant text-[20px] pointer-events-none">
                    lock_open
                  </span>
                  <input
                    id="master-pass"
                    type={showPass ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-11 pr-12 py-3.5 rounded-xl bg-transparent text-[15px] text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none"
                  />
                  <button
                    type="button"
                    aria-label="Toggle password visibility"
                    onClick={() => setShowPass((v) => !v)}
                    className="absolute right-2.5 flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors p-2 min-w-[40px] min-h-[40px]"
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      {showPass ? 'visibility' : 'visibility_off'}
                    </span>
                  </button>
                </div>
              </div>

              {errorMsg && (
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-error-container/40 text-error text-xs font-semibold">
                  <span className="material-symbols-outlined text-[16px]">error</span>
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Match Streak Sync Notice */}
              <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-surface-container-high/70">
                <span className="material-symbols-outlined text-tertiary text-[18px]">
                  local_fire_department
                </span>
                <span className="text-[13px] text-on-surface-variant flex-1">
                  {authTab === 'login' ? 'Login retains your ' : 'Starter bonus unlocks '}
                  <strong className="text-tertiary font-bold">
                    {authTab === 'login' ? '14-Day Streak' : '7-Day Streak Shield'}
                  </strong>{' '}
                  multiplier
                </span>
                <span className="text-[10px] font-bold text-tertiary-fixed-dim bg-tertiary-container/30 px-2 py-0.5 rounded">
                  2.5x XP
                </span>
              </div>

              {/* Primary CTA */}
              <button
                type="submit"
                className="mt-1 relative w-full py-4 rounded-xl bg-gradient-to-r from-secondary-container via-primary-container to-primary text-on-primary font-display text-lg font-bold flex items-center justify-center gap-2 shadow-[0_0_24px_rgba(76,215,246,0.35)] active:scale-[0.98] transition-transform overflow-hidden group min-h-[52px]"
              >
                <span className="material-symbols-outlined text-[22px]">sports_esports</span>
                <span>{authTab === 'login' ? 'Enter the Arena' : 'Create Scholar Profile'}</span>
                <span className="material-symbols-outlined text-[18px] transition-transform group-hover:translate-x-1">
                  bolt
                </span>
              </button>
            </form>

            {/* Divider */}
            <div className="relative flex items-center justify-center my-6">
              <div className="w-full h-px bg-surface-variant" />
              <span className="absolute px-3 bg-surface lg:bg-[#151824] text-on-surface-variant text-[10px] font-bold tracking-widest uppercase">
                Federated Campus Sign-In
              </span>
            </div>

            {/* Social / Campus Sign-In Buttons */}
            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={() => handleFederatedSignIn('Google')}
                className="flex-1 flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl bg-surface-container-low lg:bg-surface-container hover:bg-surface-container-high transition-colors shadow-sm active:scale-[0.99] min-h-[48px] border border-outline-variant/15"
              >
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    fill="#EA4335"
                  />
                </svg>
                <span className="text-sm font-bold text-on-surface whitespace-nowrap">
                  Continue with Google
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleFederatedSignIn('StudentID')}
                className="flex-1 flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl bg-surface-container-low lg:bg-surface-container hover:bg-surface-container-high transition-colors shadow-sm active:scale-[0.99] min-h-[48px] border border-outline-variant/15"
              >
                <span className="material-symbols-outlined text-secondary text-[22px]">
                  badge
                </span>
                <span className="text-sm font-bold text-on-surface whitespace-nowrap">
                  Campus Student ID
                </span>
              </button>
            </div>

            {/* Bottom Helper & Legal */}
            <div className="mt-6 flex flex-col items-center justify-center text-center gap-2.5">
              <p className="text-sm text-on-surface-variant">
                {authTab === 'login' ? 'New to BrainBattle?' : 'Already verified?'}
                <button
                  type="button"
                  onClick={() => setAuthTab(authTab === 'login' ? 'signup' : 'login')}
                  className="text-primary hover:text-primary-fixed font-bold ml-1.5 transition-colors"
                >
                  {authTab === 'login' ? 'Sign Up for Free' : 'Log In'}
                </button>
              </p>

              <div className="flex items-center gap-2 pt-1 flex-wrap justify-center">
                <button
                  type="button"
                  onClick={() => setLegalModal('rules')}
                  className="text-[11px] font-semibold text-on-surface-variant/75 hover:text-on-surface transition-colors"
                >
                  Tournament Rules
                </button>
                <span className="w-1 h-1 rounded-full bg-outline-variant" />
                <button
                  type="button"
                  onClick={() => setLegalModal('terms')}
                  className="text-[11px] font-semibold text-on-surface-variant/75 hover:text-on-surface transition-colors"
                >
                  Terms of Service
                </button>
                <span className="w-1 h-1 rounded-full bg-outline-variant" />
                <button
                  type="button"
                  onClick={() => setLegalModal('privacy')}
                  className="text-[11px] font-semibold text-on-surface-variant/75 hover:text-on-surface transition-colors"
                >
                  Privacy Policy
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Modal for Forgot Passkey & Legal Docs */}
      {legalModal && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-surface-container p-6 shadow-2xl border border-outline-variant/25"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display text-lg font-bold text-on-surface">
                {legalModal === 'forgot' && 'Reset Scholar Passkey'}
                {legalModal === 'rules' && 'Collegiate Tournament Rules'}
                {legalModal === 'terms' && 'Terms of Service'}
                {legalModal === 'privacy' && 'Privacy Policy'}
              </h2>
              <button
                type="button"
                aria-label="Close dialog"
                onClick={() => setLegalModal(null)}
                className="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant hover:text-on-surface"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            {legalModal === 'forgot' ? (
              <div className="flex flex-col gap-3">
                <p className="text-sm text-on-surface-variant">
                  Send a verification passkey reset link to <strong className="text-on-surface">{email}</strong>.
                </p>
                {resetSent ? (
                  <div className="p-3 rounded-xl bg-emerald-950/50 text-emerald-300 text-xs font-semibold flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px]">check_circle</span>
                    <span>Reset link dispatched to your .edu inbox.</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setResetSent(true)}
                    className="w-full py-3 rounded-xl bg-primary text-on-primary font-bold text-sm"
                  >
                    Send Reset Link
                  </button>
                )}
              </div>
            ) : (
              <div className="text-sm text-on-surface-variant leading-relaxed space-y-2">
                {legalModal === 'rules' && (
                  <p>
                    Matches consist of timed academic questions across 12 verified disciplines. Each scholar receives 3 tactical lifelines per arena match (50:50, AI Hint, Time Freeze). Fair play requires solo play without external lookup scripts during ranked 1v1 duels.
                  </p>
                )}
                {legalModal === 'terms' && (
                  <p>
                    BrainBattle Collegiate Arena is designed for educational competition across participating university chapters. Season XP resets quarterly while unlocked badges and mastery scores persist on your scholar record.
                  </p>
                )}
                {legalModal === 'privacy' && (
                  <p>
                    Your quiz progress, XP, and arena history are stored locally in your browser session to keep gameplay instant and private. Institutional handles appear only on collegiate season leaderboards.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
