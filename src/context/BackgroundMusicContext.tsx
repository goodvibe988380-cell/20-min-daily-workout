import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

export const MEDITATION_MUSIC_SRC = '/audio/daily20-meditation.mp3';
export const WORKOUT_MUSIC_SRC = '/audio/daily20-workout.mp3';
export const MUSIC_PREFS_STORAGE_KEY = 'daily20_music_prefs_v1';

export const MEDITATION_END_SECONDS = 300; // 05:00
export const SESSION_END_SECONDS = 1200; // 20:00
const FADE_WINDOW_SECONDS = 5;

export type ActiveMusicTrack = 'none' | 'meditation' | 'workout';
export type TrackAvailability = 'checking' | 'ready' | 'missing';

interface MusicPrefs {
  muted: boolean;
  volume: number; // 0..1
}

const DEFAULT_PREFS: MusicPrefs = {
  muted: false,
  volume: 0.4,
};

function loadMusicPrefs(): MusicPrefs {
  if (typeof window === 'undefined' || !window.localStorage) return DEFAULT_PREFS;
  try {
    const raw = window.localStorage.getItem(MUSIC_PREFS_STORAGE_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw) as Partial<MusicPrefs>;
    return {
      muted: typeof parsed.muted === 'boolean' ? parsed.muted : DEFAULT_PREFS.muted,
      volume:
        typeof parsed.volume === 'number' && parsed.volume >= 0 && parsed.volume <= 1
          ? parsed.volume
          : DEFAULT_PREFS.volume,
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

function saveMusicPrefs(prefs: MusicPrefs): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(MUSIC_PREFS_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage restriction errors cleanly
  }
}

function safePlay(el: HTMLAudioElement | null, onBlocked?: () => void): void {
  if (!el) return;
  try {
    const res = el.play();
    if (res && typeof res.then === 'function') {
      res.catch(() => {
        onBlocked?.();
      });
    }
  } catch {
    onBlocked?.();
  }
}

function safePause(el: HTMLAudioElement | null): void {
  if (!el) return;
  try {
    el.pause();
  } catch {
    // No-op in jsdom
  }
}

function safeReset(el: HTMLAudioElement | null): void {
  if (!el) return;
  try {
    el.pause();
    el.currentTime = 0;
  } catch {
    // No-op in jsdom
  }
}

function computeFadeMultiplier(elapsedSeconds: number): {
  track: 'meditation' | 'workout';
  gain: number;
} {
  if (elapsedSeconds < MEDITATION_END_SECONDS) {
    const remaining = MEDITATION_END_SECONDS - elapsedSeconds;
    const gain =
      remaining <= FADE_WINDOW_SECONDS
        ? Math.max(0.05, remaining / FADE_WINDOW_SECONDS)
        : 1;
    return { track: 'meditation', gain };
  }

  const remaining = SESSION_END_SECONDS - elapsedSeconds;
  const gain =
    remaining <= FADE_WINDOW_SECONDS
      ? Math.max(0.05, remaining / FADE_WINDOW_SECONDS)
      : 1;
  return { track: 'workout', gain };
}

interface BackgroundMusicContextValue {
  muted: boolean;
  volume: number;
  activeTrack: ActiveMusicTrack;
  isPlaying: boolean;
  meditationStatus: TrackAvailability;
  workoutStatus: TrackAvailability;
  autoplayBlocked: boolean;
  audioMissing: boolean;
  startMeditationFromGesture: () => void;
  syncWithSession: (elapsedSeconds: number, isRunning: boolean) => void;
  stopAllMusic: () => void;
  toggleMute: () => void;
  setVolume: (value: number) => void;
}

const BackgroundMusicContext = createContext<BackgroundMusicContextValue | null>(null);

export function BackgroundMusicProvider({ children }: { children: React.ReactNode }) {
  const meditationRef = useRef<HTMLAudioElement | null>(null);
  const workoutRef = useRef<HTMLAudioElement | null>(null);

  const [prefs, setPrefs] = useState<MusicPrefs>(() => loadMusicPrefs());
  const [activeTrack, setActiveTrack] = useState<ActiveMusicTrack>('none');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState<boolean>(false);
  const [meditationStatus, setMeditationStatus] = useState<TrackAvailability>('checking');
  const [workoutStatus, setWorkoutStatus] = useState<TrackAvailability>('checking');

  const lastElapsedRef = useRef<number>(0);

  // Verify real MP3 files exist (catches Vite SPA text/html fallback cleanly)
  useEffect(() => {
    if (typeof window === 'undefined' || typeof fetch !== 'function') return;
    let cancelled = false;

    const checkTrack = (url: string, setter: (status: TrackAvailability) => void) => {
      fetch(url, { method: 'HEAD' })
        .then((res) => {
          if (cancelled) return;
          const ct = res.headers.get('content-type') ?? '';
          setter(res.ok && ct.toLowerCase().includes('audio') ? 'ready' : 'missing');
        })
        .catch(() => {
          if (!cancelled) setter('missing');
        });
    };

    checkTrack(MEDITATION_MUSIC_SRC, setMeditationStatus);
    checkTrack(WORKOUT_MUSIC_SRC, setWorkoutStatus);

    return () => {
      cancelled = true;
    };
  }, []);

  // Persist prefs and keep element mute/volume in sync
  useEffect(() => {
    saveMusicPrefs(prefs);
    const med = meditationRef.current;
    const work = workoutRef.current;
    const { gain } = computeFadeMultiplier(lastElapsedRef.current);

    if (med) {
      med.muted = prefs.muted;
      med.volume = prefs.muted ? 0 : Math.min(1, Math.max(0, prefs.volume * (activeTrack === 'meditation' ? gain : 1)));
    }
    if (work) {
      work.muted = prefs.muted;
      work.volume = prefs.muted ? 0 : Math.min(1, Math.max(0, prefs.volume * (activeTrack === 'workout' ? gain : 1)));
    }
  }, [prefs, activeTrack]);

  // Called DIRECTLY from the START MY 20 MINUTES button click to satisfy browser autoplay policies
  const startMeditationFromGesture = useCallback(() => {
    const med = meditationRef.current;
    const work = workoutRef.current;
    lastElapsedRef.current = 0;

    // Never allow both tracks to play simultaneously
    safeReset(work);
    setAutoplayBlocked(false);
    setActiveTrack('meditation');

    if (!med || meditationStatus === 'missing') {
      setIsPlaying(false);
      return;
    }

    med.muted = prefs.muted;
    med.volume = prefs.muted ? 0 : prefs.volume;
    try {
      med.currentTime = 0;
    } catch {
      // Ignore seek before metadata ready
    }
    safePlay(med, () => {
      setAutoplayBlocked(true);
      setIsPlaying(false);
    });
  }, [meditationStatus, prefs.muted, prefs.volume]);

  // Driven strictly by session timer elapsedSeconds (00:00-05:00 Meditation, 05:00-20:00 Workout)
  const syncWithSession = useCallback(
    (elapsedSeconds: number, isRunning: boolean) => {
      lastElapsedRef.current = elapsedSeconds;
      const med = meditationRef.current;
      const work = workoutRef.current;

      if (elapsedSeconds >= SESSION_END_SECONDS) {
        safeReset(med);
        safeReset(work);
        setActiveTrack('none');
        setIsPlaying(false);
        return;
      }

      const { track, gain } = computeFadeMultiplier(elapsedSeconds);
      const targetVol = prefs.muted ? 0 : Math.max(0, Math.min(1, prefs.volume * gain));

      if (track === 'meditation') {
        // Ensure workout track is strictly stopped so tracks never overlap
        safeReset(work);
        setActiveTrack('meditation');

        if (med) {
          med.muted = prefs.muted;
          med.volume = targetVol;
        }

        if (!isRunning) {
          safePause(med);
          setIsPlaying(false);
          return;
        }

        if (meditationStatus === 'missing' || !med) {
          setIsPlaying(false);
          return;
        }

        if (med.paused) {
          safePlay(med, () => {
            setAutoplayBlocked(true);
            setIsPlaying(false);
          });
        } else {
          setIsPlaying(true);
        }
      } else {
        // Minute 5:00–20:00: Meditation stops strictly, Workout plays uninterrupted
        safeReset(med);
        setActiveTrack('workout');

        if (work) {
          work.muted = prefs.muted;
          work.volume = targetVol;
        }

        if (!isRunning) {
          safePause(work);
          setIsPlaying(false);
          return;
        }

        if (workoutStatus === 'missing' || !work) {
          setIsPlaying(false);
          return;
        }

        if (work.paused) {
          safePlay(work, () => {
            setAutoplayBlocked(true);
            setIsPlaying(false);
          });
        } else {
          setIsPlaying(true);
        }
      }
    },
    [meditationStatus, workoutStatus, prefs.muted, prefs.volume]
  );

  const stopAllMusic = useCallback(() => {
    lastElapsedRef.current = 0;
    safeReset(meditationRef.current);
    safeReset(workoutRef.current);
    setActiveTrack('none');
    setIsPlaying(false);
    setAutoplayBlocked(false);
  }, []);

  const toggleMute = useCallback(() => {
    setPrefs((prev) => ({ ...prev, muted: !prev.muted }));
  }, []);

  const setVolume = useCallback((value: number) => {
    const clamped = Math.max(0, Math.min(1, value));
    setPrefs({ volume: clamped, muted: clamped === 0 });
  }, []);

  const audioMissing =
    meditationStatus === 'missing' && workoutStatus === 'missing';

  const value = useMemo<BackgroundMusicContextValue>(
    () => ({
      muted: prefs.muted,
      volume: prefs.volume,
      activeTrack,
      isPlaying,
      meditationStatus,
      workoutStatus,
      autoplayBlocked,
      audioMissing,
      startMeditationFromGesture,
      syncWithSession,
      stopAllMusic,
      toggleMute,
      setVolume,
    }),
    [
      prefs.muted,
      prefs.volume,
      activeTrack,
      isPlaying,
      meditationStatus,
      workoutStatus,
      autoplayBlocked,
      audioMissing,
      startMeditationFromGesture,
      syncWithSession,
      stopAllMusic,
      toggleMute,
      setVolume,
    ]
  );

  return (
    <BackgroundMusicContext.Provider value={value}>
      {/* Two separate preloaded real HTMLAudioElement instances */}
      <audio
        ref={meditationRef}
        src={MEDITATION_MUSIC_SRC}
        preload="auto"
        loop
        data-track="meditation"
        onPlay={() => {
          setIsPlaying(true);
          setAutoplayBlocked(false);
        }}
        onPause={() => {
          if (activeTrack === 'meditation') setIsPlaying(false);
        }}
        onError={() => {
          setMeditationStatus('missing');
          if (activeTrack === 'meditation') setIsPlaying(false);
        }}
        className="hidden"
      />
      <audio
        ref={workoutRef}
        src={WORKOUT_MUSIC_SRC}
        preload="auto"
        loop
        data-track="workout"
        onPlay={() => {
          setIsPlaying(true);
          setAutoplayBlocked(false);
        }}
        onPause={() => {
          if (activeTrack === 'workout') setIsPlaying(false);
        }}
        onError={() => {
          setWorkoutStatus('missing');
          if (activeTrack === 'workout') setIsPlaying(false);
        }}
        className="hidden"
      />
      {children}
    </BackgroundMusicContext.Provider>
  );
}

export function useBackgroundMusic(): BackgroundMusicContextValue {
  const ctx = useContext(BackgroundMusicContext);
  if (!ctx) {
    throw new Error('useBackgroundMusic must be used inside BackgroundMusicProvider');
  }
  return ctx;
}
