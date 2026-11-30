import { useEffect, useRef, useState } from 'react';
import { EMBLEM_IMAGE_PATH } from '../data/quizData';
import { BrandImage } from './BrandImage';

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [progress, setProgress] = useState(72);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      width = canvas.width = canvas.parentElement?.offsetWidth || window.innerWidth;
      height = canvas.height = canvas.parentElement?.offsetHeight || window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const colors = ['#4cd7f6', '#d0bcff', '#ffb95f', '#ffffff'];
    const particles = Array.from({ length: 48 }, () => ({
      x: Math.random() * (width || 800),
      y: Math.random() * (height || 800),
      radius: Math.random() * 1.6 + 0.5,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 0.35,
      vy: -Math.random() * 0.45 - 0.1,
      alpha: Math.random() * 0.7 + 0.25,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < 0) {
          p.y = height + 5;
          p.x = Math.random() * width;
        }
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;
        ctx.fill();
      }
      animId = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          window.clearInterval(timer);
          return 100;
        }
        return prev + 2;
      });
    }, 85);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      const doneTimer = window.setTimeout(onComplete, 420);
      return () => window.clearTimeout(doneTimer);
    }
  }, [progress, onComplete]);

  const stageLabel =
    progress < 86
      ? 'Loading Academic Arena...'
      : progress < 95
        ? 'Matching Peer Rivals...'
        : 'Arena Telemetry Ready.';

  return (
    <main className="relative flex flex-col w-full min-h-screen bg-surface overflow-hidden select-none pt-safe pb-safe">
      {/* Ambient Cosmic Lighting & Emissive Glow Orbs */}
      <div className="absolute -top-32 -left-20 w-80 h-80 rounded-full bg-secondary-container/30 blur-[100px] pointer-events-none" />
      <div className="absolute top-1/3 -right-24 w-88 h-88 rounded-full bg-primary-container/20 blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-on-secondary-fixed-variant/20 blur-[110px] pointer-events-none" />

      {/* Interactive Dynamic Starfield & Nebula Particle Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none opacity-75"
      />

      {/* Main Splash Content Container */}
      <div className="relative z-10 flex flex-col items-center justify-between flex-1 min-h-screen px-6 py-8 max-w-4xl mx-auto w-full">
        {/* Top Meta Bar */}
        <div className="w-full flex items-center justify-between">
          <div className="w-16 hidden sm:block" />
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container-high/65 backdrop-blur-md shadow-sm mx-auto">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            <span className="text-[11px] font-bold uppercase tracking-widest text-primary-fixed">
              National Collegiate Season 2025
            </span>
          </div>
          <button
            type="button"
            onClick={onComplete}
            className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-surface-container hover:bg-surface-container-high text-xs font-semibold text-on-surface-variant hover:text-primary transition-colors min-h-[36px]"
          >
            <span>Skip</span>
            <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
          </button>
        </div>

        {/* Centerpiece Brand Identity & Glowing Mascot Unit */}
        <div className="flex flex-col items-center text-center my-auto w-full max-w-md py-8">
          {/* Logo Outer Aura Stage */}
          <div className="relative flex items-center justify-center mb-7">
            <div className="absolute w-48 h-48 rounded-full bg-gradient-to-tr from-secondary-container/40 to-primary-container/30 blur-2xl animate-pulse" />
            <div className="absolute w-36 h-36 rounded-full bg-primary/20 blur-xl" />

            {/* Subtle Academic Orbital Ring */}
            <svg
              className="absolute w-52 h-52 animate-[spin_18s_linear_infinite] opacity-40"
              viewBox="0 0 160 160"
              aria-hidden="true"
            >
              <circle
                cx="80"
                cy="80"
                fill="none"
                r="72"
                stroke="#4cd7f6"
                strokeDasharray="8 14 3 14"
                strokeWidth="1.5"
              />
              <circle
                cx="80"
                cy="80"
                fill="none"
                r="64"
                stroke="#d0bcff"
                strokeDasharray="16 28"
                strokeWidth="1"
              />
            </svg>

            {/* Brand Icon Image Frame */}
            <div className="relative z-10 w-32 h-32 sm:w-36 sm:h-36 rounded-3xl bg-surface-container-low/95 p-2 shadow-2xl flex items-center justify-center overflow-hidden border border-outline-variant/25">
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 via-transparent to-primary/20 pointer-events-none" />
              <BrandImage
                src={EMBLEM_IMAGE_PATH}
                alt="BrainBattle Emblem — Glowing neon brain with energetic lightning bolt"
                className="w-full h-full object-cover rounded-2xl relative z-10 transition-transform duration-700 ease-out hover:scale-105"
                fallbackIcon="psychology"
              />
            </div>
          </div>

          {/* App Title with Radiant Violet-Cyan Gradient */}
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-secondary-fixed via-primary-fixed-dim to-primary bg-clip-text text-transparent drop-shadow-sm">
            BrainBattle
          </h1>

          {/* Brand Mission Tagline */}
          <p className="text-base sm:text-lg text-on-surface-variant mt-2.5 px-4 font-medium leading-relaxed">
            Challenge Your Mind. Beat the Competition.
          </p>

          {/* League Status Chips */}
          <div className="flex items-center gap-2.5 mt-5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container text-tertiary text-xs font-semibold">
              <span className="material-symbols-outlined material-symbols-filled text-[14px]">bolt</span>
              <span>Ranked 1v1</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container text-primary-fixed-dim text-xs font-semibold">
              <span className="material-symbols-outlined text-[14px]">school</span>
              <span>142 Universities</span>
            </span>
          </div>
        </div>

        {/* Telemetry & Stage Progress Bar */}
        <div className="w-full max-w-xs flex flex-col items-center">
          <div className="w-full bg-surface-container-lowest rounded-full h-2.5 overflow-hidden p-0.5 shadow-inner">
            <div
              className="h-full rounded-full bg-gradient-to-r from-secondary-container via-primary-container to-primary transition-all duration-200 shadow-[0_0_12px_rgba(76,215,246,0.65)]"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="w-full flex items-center justify-between mt-2.5 px-0.5">
            <span className="text-[11px] font-semibold text-on-surface-variant tracking-wide flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
              {stageLabel}
            </span>
            <span className="text-sm font-bold text-primary tracking-wider tabular-nums">
              {progress}%
            </span>
          </div>

          <button
            type="button"
            onClick={onComplete}
            className="mt-5 px-5 py-2 rounded-full bg-surface-container hover:bg-surface-container-high text-xs font-bold text-primary tracking-wide transition-colors min-h-[40px]"
          >
            Enter Arena
          </button>

          {/* Campus League Verification Footer */}
          <div className="flex items-center gap-2 mt-5 text-outline">
            <span className="material-symbols-outlined material-symbols-filled text-[16px] text-primary">
              verified
            </span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/80">
              Powered by Campus Esports League
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}
