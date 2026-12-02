// Efectos de sonido navideños generados con Web Audio API (sin archivos de audio externos)

let audioCtx = null;

function getAudioContext() {
  if (typeof window === "undefined") return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(ctx, freq, startOffset, duration, type = "sine", volume = 0.12) {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playOpenGiftSound(isSpecial = false) {
  const ctx = getAudioContext();
  if (!ctx) return;

  if (isSpecial) {
    // Acorde arpegiado festivo para el Día 24
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((n, idx) => playTone(ctx, n, idx * 0.08, 0.45, "triangle", 0.14));
  } else {
    // Campanilla brillante (Do - Mi - Sol)
    playTone(ctx, 659.25, 0, 0.22, "triangle", 0.12);
    playTone(ctx, 880, 0.08, 0.25, "triangle", 0.12);
    playTone(ctx, 1046.5, 0.16, 0.32, "sine", 0.1);
  }
}

export function playLockedSound() {
  const ctx = getAudioContext();
  if (!ctx) return;
  playTone(ctx, 220, 0, 0.12, "sine", 0.08);
  playTone(ctx, 185, 0.08, 0.15, "sine", 0.07);
}

export function playCopySound() {
  const ctx = getAudioContext();
  if (!ctx) return;
  playTone(ctx, 880, 0, 0.12, "sine", 0.08);
  playTone(ctx, 1174.66, 0.06, 0.16, "sine", 0.08);
}
