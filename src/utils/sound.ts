let audioCtx: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playSoundEffect(
  kind: 'click' | 'correct' | 'incorrect' | 'levelup' | 'complete',
  enabled: boolean
): void {
  if (!enabled) return;
  try {
    const ctx = getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const playTone = (freq: number, start: number, duration: number, type: OscillatorType = 'sine', gainVal = 0.08) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(gainVal, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + duration);
    };

    if (kind === 'click') {
      playTone(540, now, 0.05, 'triangle', 0.04);
    } else if (kind === 'correct') {
      playTone(523.25, now, 0.1, 'sine', 0.08);
      playTone(659.25, now + 0.07, 0.14, 'sine', 0.08);
    } else if (kind === 'incorrect') {
      playTone(240, now, 0.15, 'sawtooth', 0.05);
      playTone(190, now + 0.1, 0.16, 'sawtooth', 0.04);
    } else if (kind === 'complete') {
      playTone(523.25, now, 0.1, 'triangle', 0.08);
      playTone(659.25, now + 0.09, 0.1, 'triangle', 0.08);
      playTone(783.99, now + 0.18, 0.22, 'triangle', 0.09);
    } else if (kind === 'levelup') {
      playTone(523.25, now, 0.1, 'sine', 0.09);
      playTone(659.25, now + 0.08, 0.1, 'sine', 0.09);
      playTone(783.99, now + 0.16, 0.12, 'sine', 0.09);
      playTone(1046.5, now + 0.26, 0.3, 'sine', 0.1);
    }
  } catch {
    // Ignore audio context restriction errors gracefully
  }
}
