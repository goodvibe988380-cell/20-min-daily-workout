export interface AudioSettings {
  muted: boolean;
  volume: number; // 0..1
  chimesEnabled: boolean;
  voiceCuesEnabled: boolean;
}

export const DEFAULT_AUDIO_SETTINGS: AudioSettings = {
  muted: false,
  volume: 0.65,
  chimesEnabled: true,
  voiceCuesEnabled: false,
};

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!sharedAudioCtx) {
    try {
      sharedAudioCtx = new Ctor();
    } catch {
      return null;
    }
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

export function playBreathTone(
  type: 'inhale' | 'exhale' | 'section-bell' | 'complete',
  settings: AudioSettings
): void {
  if (settings.muted || !settings.chimesEnabled || settings.volume <= 0) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    const baseGain = Math.min(0.22, Math.max(0.01, settings.volume * 0.16));

    if (type === 'inhale') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(329.63, now); // E4 warm soft tone
      osc.frequency.exponentialRampToValueAtTime(392.0, now + 0.35); // gentle rise to G4
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(baseGain * 0.7, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.56);
    } else if (type === 'exhale') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(349.23, now); // F4
      osc.frequency.exponentialRampToValueAtTime(261.63, now + 0.45); // gentle settle to C4
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(baseGain * 0.65, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.62);
    } else if (type === 'section-bell') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(528, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(baseGain, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.12);
    } else {
      // complete chord arpeggio bell
      const freqs = [392.0, 493.88, 587.33];
      freqs.forEach((freq, idx) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        const start = now + idx * 0.14;
        o.type = 'sine';
        o.frequency.setValueAtTime(freq, start);
        g.gain.setValueAtTime(0.001, start);
        g.gain.exponentialRampToValueAtTime(baseGain * 0.85, start + 0.05);
        g.gain.exponentialRampToValueAtTime(0.001, start + 1.2);
        o.connect(g);
        g.connect(ctx.destination);
        o.start(start);
        o.stop(start + 1.22);
      });
    }
  } catch {
    // Ignore audio context blocks when autoplay policy hasn't unlocked yet
  }
}

export function speakCueAssist(text: string, settings: AudioSettings): void {
  if (settings.muted || !settings.voiceCuesEnabled || settings.volume <= 0) return;
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.92;
    utterance.pitch = 0.9;
    utterance.volume = settings.volume;
    window.speechSynthesis.speak(utterance);
  } catch {
    // Graceful no-op in unsupported environments
  }
}

export function cancelCueAssist(): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // No-op
  }
}
