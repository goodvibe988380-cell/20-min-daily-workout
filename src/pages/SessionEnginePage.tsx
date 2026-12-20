import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Music,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { useBackgroundMusic } from '../context/BackgroundMusicContext';
import {
  PRANAYAMA_DURATION_SECONDS,
  getMeditationPranayamaState,
} from '../data/meditationPranayama';
import {
  SURYA_NAMASKAR_POSES,
  getGuidedSuryaMomentAtElapsed,
} from '../data/suryaNamaskar';
import { getActiveExerciseMoment } from '../data/activitySteps';
import {
  TOTAL_SESSION_DURATION_SECONDS,
  getProgramByDayId,
  getTodayDayId,
} from '../data/weeklyProgram';
import type { SectionCategory } from '../types/routine';
import { formatSeconds } from '../utils/time';
import { BreathingMotionOrb } from '../components/BreathingMotionOrb';
import { ExerciseSlideshow } from '../components/ExerciseSlideshow';
import { EASE_CALM } from '../components/MotionPrimitives';

type EngineRunState = 'ready' | 'running' | 'paused' | 'finished';

const CELEBRATION_DOTS = [
  { x: -72, y: -42, delay: 0.08, color: 'bg-[#238B57]' },
  { x: 74, y: -38, delay: 0.14, color: 'bg-[#238B57]/70' },
  { x: -58, y: 46, delay: 0.18, color: 'bg-[#E9F7EF]' },
  { x: 64, y: 44, delay: 0.22, color: 'bg-[#238B57]/55' },
  { x: 0, y: -68, delay: 0.12, color: 'bg-[#174A35]' },
  { x: -86, y: 6, delay: 0.2, color: 'bg-[#238B57]/45' },
  { x: 86, y: 8, delay: 0.16, color: 'bg-[#E9F7EF]' },
];

export function SessionEnginePage() {
  const { dayId: routeDayId } = useParams<{ dayId?: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { recordSession } = useProgress();
  const {
    muted: musicMuted,
    volume: musicVolume,
    activeTrack,
    meditationStatus,
    workoutStatus,
    autoplayBlocked,
    startMeditationFromGesture,
    syncWithSession,
    stopAllMusic,
    toggleMute,
    setVolume,
  } = useBackgroundMusic();

  const autoStart = searchParams.get('autostart') === '1';
  const timeOfDay = searchParams.get('time') === 'evening' ? 'evening' : 'morning';

  const program = useMemo(
    () => getProgramByDayId(routeDayId ?? getTodayDayId()),
    [routeDayId]
  );

  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [runState, setRunState] = useState<EngineRunState>(autoStart ? 'running' : 'ready');
  const [completedPranayama, setCompletedPranayama] = useState<boolean>(false);
  const [completedMeditation, setCompletedMeditation] = useState<boolean>(false);
  const [completedSections, setCompletedSections] = useState<SectionCategory[]>([]);
  const [skippedSections, setSkippedSections] = useState<SectionCategory[]>([]);
  const [showStopConfirm, setShowStopConfirm] = useState<boolean>(false);
  const [showVolumePopover, setShowVolumePopover] = useState<boolean>(false);
  const [recordedAlready, setRecordedAlready] = useState<boolean>(false);

  // Manual step override inside current exercise of Activities 3–7 (never alters 2-min timer!)
  const [manualStepState, setManualStepState] = useState<{
    sectionId: string;
    exerciseId: string;
    stepIndex: number;
  } | null>(null);

  const lastNaturalSecondRef = useRef<number>(0);
  const skipTargetSecondRef = useRef<number | null>(null);
  const completedPranayamaRef = useRef<boolean>(false);
  const completedMeditationRef = useRef<boolean>(false);
  const completedSectionsRef = useRef<SectionCategory[]>([]);
  const skippedSectionsRef = useRef<SectionCategory[]>([]);

  const currentSectionIndex = useMemo(() => {
    const idx = program.sections.findIndex(
      (sec) => elapsedSeconds >= sec.startTimeSeconds && elapsedSeconds < sec.endTimeSeconds
    );
    return idx === -1 ? program.sections.length - 1 : idx;
  }, [program.sections, elapsedSeconds]);

  const currentSection = program.sections[currentSectionIndex];
  const elapsedInSection = Math.max(0, elapsedSeconds - currentSection.startTimeSeconds);
  const sectionRemaining = Math.max(0, currentSection.endTimeSeconds - elapsedSeconds);
  const sectionProgressPct = Math.min(
    100,
    Math.round((elapsedInSection / currentSection.durationSeconds) * 100)
  );
  const overallProgressPct = Math.min(
    100,
    Math.round((elapsedSeconds / TOTAL_SESSION_DURATION_SECONDS) * 100)
  );

  const mindfulnessState =
    currentSection.category === 'meditation-pranayama'
      ? getMeditationPranayamaState(elapsedInSection)
      : null;

  const suryaMoment =
    currentSection.category === 'surya-namaskar'
      ? getGuidedSuryaMomentAtElapsed(elapsedInSection)
      : null;

  const autoExerciseMoment = getActiveExerciseMoment(
    currentSection.category,
    elapsedInSection
  );

  const isManualOverride = Boolean(
    manualStepState &&
      autoExerciseMoment &&
      manualStepState.sectionId === currentSection.id &&
      manualStepState.exerciseId === autoExerciseMoment.exercise.id
  );

  const activeStepIndex = useMemo(() => {
    if (!autoExerciseMoment) return 0;
    if (isManualOverride && manualStepState) {
      return Math.max(
        0,
        Math.min(autoExerciseMoment.totalSteps - 1, manualStepState.stepIndex)
      );
    }
    return autoExerciseMoment.stepIndex;
  }, [autoExerciseMoment, isManualOverride, manualStepState]);

  const activeSlideStep = autoExerciseMoment
    ? autoExerciseMoment.exercise.steps[activeStepIndex]
    : null;

  // Clear manual step override whenever auto exercise/step advances or activity changes
  const autoExerciseKey = autoExerciseMoment
    ? `${currentSection.id}:${autoExerciseMoment.exercise.id}:${autoExerciseMoment.stepIndex}`
    : currentSection.id;
  const prevAutoStepKeyRef = useRef<string | null>(null);
  useEffect(() => {
    if (prevAutoStepKeyRef.current !== null && prevAutoStepKeyRef.current !== autoExerciseKey) {
      setManualStepState(null);
    }
    prevAutoStepKeyRef.current = autoExerciseKey;
  }, [autoExerciseKey]);

  const oneLineInstruction = useMemo(() => {
    if (currentSection.category === 'meditation-pranayama' && mindfulnessState) {
      return mindfulnessState.phase.id === 'pranayama'
        ? 'Breathe in softly for 4 seconds, breathe out slowly for 4 seconds.'
        : 'Relax your shoulders and notice each natural breath.';
    }
    if (currentSection.category === 'surya-namaskar' && suryaMoment) {
      return suryaMoment.pose.shortInstruction;
    }
    if (activeSlideStep) {
      return activeSlideStep.instruction;
    }
    return currentSection.subtitle;
  }, [currentSection, mindfulnessState, suryaMoment, activeSlideStep]);

  const persistOutcome = useCallback(
    (
      finalPranayama: boolean,
      finalMeditation: boolean,
      finalCompleted: SectionCategory[],
      finalSkipped: SectionCategory[]
    ) => {
      if (recordedAlready) return;
      setRecordedAlready(true);
      recordSession({
        dayId: program.dayId,
        completedPranayama: finalPranayama,
        completedMeditation: finalMeditation,
        completedSections: finalCompleted,
        skippedSections: finalSkipped,
      });
    },
    [program.dayId, recordSession, recordedAlready]
  );

  // Stop both music tracks cleanly when leaving the session screen
  useEffect(() => {
    return () => {
      stopAllMusic();
    };
  }, [stopAllMusic]);

  // Synchronize dual music strictly to session timer (NOT component mount/activity change)
  useEffect(() => {
    if (runState === 'finished') {
      stopAllMusic();
      return;
    }
    if (runState === 'ready') {
      return;
    }
    syncWithSession(elapsedSeconds, runState === 'running');
  }, [elapsedSeconds, runState, syncWithSession, stopAllMusic]);

  // Pure 1-second session timer tick
  useEffect(() => {
    if (runState !== 'running') return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) =>
        prev >= TOTAL_SESSION_DURATION_SECONDS ? prev : prev + 1
      );
    }, 1000);
    return () => window.clearInterval(timer);
  }, [runState]);

  // StrictMode-safe & batched-tick-safe progression effect
  useEffect(() => {
    if (skipTargetSecondRef.current === elapsedSeconds) {
      skipTargetSecondRef.current = null;
      lastNaturalSecondRef.current = elapsedSeconds;
      return;
    }

    const prev = lastNaturalSecondRef.current;
    if (elapsedSeconds <= prev) return;
    lastNaturalSecondRef.current = elapsedSeconds;

    if (prev < PRANAYAMA_DURATION_SECONDS && elapsedSeconds >= PRANAYAMA_DURATION_SECONDS) {
      completedPranayamaRef.current = true;
      setCompletedPranayama(true);
    }

    const finishingSections = program.sections.filter(
      (s) => s.endTimeSeconds > prev && s.endTimeSeconds <= elapsedSeconds
    );
    if (finishingSections.length > 0) {
      const nextCompleted = [...completedSectionsRef.current];
      for (const sec of finishingSections) {
        if (sec.category === 'meditation-pranayama') {
          completedMeditationRef.current = true;
          setCompletedMeditation(true);
        }
        if (!nextCompleted.includes(sec.category)) {
          nextCompleted.push(sec.category);
        }
      }
      completedSectionsRef.current = nextCompleted;
      setCompletedSections(nextCompleted);

      if (elapsedSeconds >= TOTAL_SESSION_DURATION_SECONDS) {
        setRunState('finished');
        stopAllMusic();
        persistOutcome(
          completedPranayamaRef.current,
          completedMeditationRef.current,
          completedSectionsRef.current,
          skippedSectionsRef.current
        );
      }
    }
  }, [elapsedSeconds, program.sections, persistOutcome, stopAllMusic]);

  const handleTogglePlay = () => {
    if (runState === 'running') {
      setRunState('paused');
    } else {
      if (runState === 'ready' && elapsedSeconds < PRANAYAMA_DURATION_SECONDS) {
        startMeditationFromGesture();
      }
      setRunState('running');
      syncWithSession(elapsedSeconds, true);
    }
  };

  const handleNextActivity = () => {
    const cat = currentSection.category;
    const nextSkipped = skippedSectionsRef.current.includes(cat)
      ? skippedSectionsRef.current
      : [...skippedSectionsRef.current, cat];
    skippedSectionsRef.current = nextSkipped;
    setSkippedSections(nextSkipped);

    setManualStepState(null);
    const nextTime = currentSection.endTimeSeconds;
    skipTargetSecondRef.current = nextTime;
    setElapsedSeconds(nextTime);

    if (nextTime >= TOTAL_SESSION_DURATION_SECONDS) {
      stopAllMusic();
      setRunState('finished');
      persistOutcome(
        completedPranayamaRef.current,
        completedMeditationRef.current,
        completedSectionsRef.current,
        nextSkipped
      );
    }
  };

  const handleSelectSlideStep = (stepIndex: number) => {
    if (!autoExerciseMoment) return;
    const clampedIdx = Math.max(
      0,
      Math.min(autoExerciseMoment.totalSteps - 1, stepIndex)
    );
    setManualStepState({
      sectionId: currentSection.id,
      exerciseId: autoExerciseMoment.exercise.id,
      stepIndex: clampedIdx,
    });
  };

  const handleConfirmStop = (saveCompleted: boolean) => {
    stopAllMusic();
    if (saveCompleted) {
      persistOutcome(
        completedPranayamaRef.current,
        completedMeditationRef.current,
        completedSectionsRef.current,
        skippedSectionsRef.current
      );
    }
    setShowStopConfirm(false);
    navigate('/');
  };

  const handleStartAgain = () => {
    lastNaturalSecondRef.current = 0;
    skipTargetSecondRef.current = null;
    completedPranayamaRef.current = false;
    completedMeditationRef.current = false;
    completedSectionsRef.current = [];
    skippedSectionsRef.current = [];
    setManualStepState(null);
    setElapsedSeconds(0);
    setCompletedPranayama(false);
    setCompletedMeditation(false);
    setCompletedSections([]);
    setSkippedSections([]);
    setRecordedAlready(false);
    setRunState('running');
    startMeditationFromGesture();
  };

  const earnedMinutes =
    (completedPranayama ? 2 : 0) +
    (completedMeditation ? 3 : 0) +
    (completedSections.includes('surya-namaskar') ? 5 : 0) +
    (completedSections.includes('shoulders-arms') ? 2 : 0) +
    (completedSections.includes('stomach-core') ? 2 : 0) +
    (completedSections.includes('back') ? 2 : 0) +
    (completedSections.includes('hips-legs') ? 2 : 0) +
    (completedSections.includes('cooldown') ? 2 : 0);

  const expectedTrackStatus =
    elapsedSeconds < 300 ? meditationStatus : workoutStatus;
  const musicLabel =
    expectedTrackStatus === 'missing'
      ? 'Audio Pending'
      : expectedTrackStatus === 'checking'
        ? 'Loading…'
        : musicMuted
          ? 'Muted'
          : activeTrack === 'workout' || elapsedSeconds >= 300
            ? 'Workout Music'
            : 'Meditation Music';

  // === COMPLETION SCREEN ===
  if (runState === 'finished') {
    const earnedPct = Math.round((earnedMinutes / 20) * 100);
    const fullComplete = earnedMinutes === 20 && skippedSections.length === 0;

    return (
      <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#F8FAF9] px-4 py-10">
        <motion.div
          aria-hidden="true"
          animate={{ scale: [1, 1.12, 1], opacity: [0.45, 0.75, 0.45] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E9F7EF] blur-3xl"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_CALM }}
          className="relative z-10 w-full max-w-md rounded-3xl border border-[#174A35]/8 bg-[#FFFFFF] p-8 text-center shadow-[0_24px_64px_-24px_rgba(23,74,53,0.2)] sm:p-10"
        >
          <div className="relative mx-auto mb-6 flex h-24 w-24 items-center justify-center">
            {CELEBRATION_DOTS.map((dot, i) => (
              <motion.span
                key={i}
                aria-hidden="true"
                initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                animate={{
                  x: dot.x,
                  y: dot.y,
                  scale: [0, 1.15, 0.85],
                  opacity: [0, 1, 0],
                }}
                transition={{ duration: 1.4, delay: dot.delay, ease: EASE_CALM }}
                className={`absolute h-3 w-3 rounded-full ${dot.color}`}
              />
            ))}
            <motion.div
              aria-hidden="true"
              initial={{ scale: 0.65, opacity: 0.8 }}
              animate={{ scale: 1.65, opacity: 0 }}
              transition={{ duration: 1.4, ease: 'easeOut', repeat: 2 }}
              className="absolute inset-0 rounded-full bg-[#238B57]/25"
            />
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.1 }}
              className="relative flex h-20 w-20 items-center justify-center rounded-full bg-[#238B57] text-white shadow-lg shadow-[#238B57]/30"
            >
              <Check className="h-10 w-10 stroke-[3]" />
            </motion.div>
          </div>

          <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#174A35] sm:text-4xl">
            YOU DID IT!
          </h1>
          <p className="mt-2 text-sm font-bold tracking-[0.14em] text-[#238B57]">
            {fullComplete
              ? '20 MINUTES COMPLETED.'
              : `${earnedMinutes} OF 20 MINUTES COMPLETED.`}
          </p>
          <p className="mt-2 text-sm font-medium text-[#174A35]/70">
            Small steps. Stronger habits.
          </p>

          <div className="mt-7 rounded-2xl bg-[#E9F7EF] p-4">
            <div className="flex items-center justify-between text-xs font-bold text-[#174A35]">
              <span className="tabular-nums">{earnedMinutes} / 20 MINUTES</span>
              <span className="tabular-nums">{earnedPct}%</span>
            </div>
            <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${earnedPct}%` }}
                transition={{ duration: 0.75, ease: EASE_CALM, delay: 0.2 }}
                className="h-full rounded-full bg-[#238B57]"
              />
            </div>
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleStartAgain}
            className="mt-7 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#238B57] px-6 py-4 text-sm font-extrabold tracking-wide text-white shadow-lg shadow-[#238B57]/25 transition hover:bg-[#174A35]"
          >
            <RotateCcw className="h-4 w-4" />
            <span>START AGAIN</span>
          </motion.button>

          <Link
            to="/"
            className="mt-4 inline-block text-xs font-semibold text-[#174A35]/65 transition hover:text-[#174A35]"
          >
            Back to Home
          </Link>
        </motion.div>
      </div>
    );
  }

  // === DISTRACTION-FREE GUIDED EXERCISE SCREEN ===
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAF9]">
      {/* Overall 20-minute progress strip */}
      <div className="h-1.5 w-full bg-[#E9F7EF]">
        <motion.div
          initial={false}
          animate={{ width: `${overallProgressPct}%` }}
          transition={{ duration: 0.45, ease: EASE_CALM }}
          className="h-full bg-[#238B57]"
        />
      </div>

      {/* Minimal Top Bar with Dual Music Indicator & Mute Control */}
      <header className="relative mx-auto flex w-full max-w-2xl items-center justify-between px-4 pt-5 pb-2 sm:px-6">
        <div className="flex items-center gap-2">
          <motion.span
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#238B57] font-display text-[11px] font-extrabold text-white shadow-xs"
          >
            D20
          </motion.span>
          <span className="text-xs font-bold tracking-wider text-[#174A35]/75 tabular-nums">
            {formatSeconds(elapsedSeconds)} / 20:00
          </span>
          <span className="hidden rounded-full bg-[#E9F7EF] px-2.5 py-0.5 text-[11px] font-semibold capitalize text-[#174A35] sm:inline-block">
            {timeOfDay === 'evening' ? '🌙 Evening' : '🌅 Morning'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative flex items-center gap-1 rounded-full border border-[#174A35]/10 bg-white p-0.5 shadow-2xs">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={musicMuted ? 'Unmute background music' : 'Mute background music'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#174A35] transition hover:bg-[#E9F7EF]"
            >
              {musicMuted ? (
                <VolumeX className="h-4 w-4 text-[#174A35]/50" />
              ) : (
                <Volume2 className="h-4 w-4 text-[#238B57]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setShowVolumePopover((v) => !v)}
              aria-label="Music track and volume"
              aria-expanded={showVolumePopover}
              className="inline-flex h-8 items-center gap-1 rounded-full px-2 text-[11px] font-semibold text-[#174A35]/80 transition hover:bg-[#E9F7EF]"
            >
              <Music className="h-3.5 w-3.5 text-[#238B57]" />
              <motion.span
                key={musicLabel}
                initial={{ opacity: 0.4, y: 2 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="hidden sm:inline"
              >
                {musicLabel}
              </motion.span>
            </button>

            <AnimatePresence>
              {showVolumePopover ? (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.96 }}
                  transition={{ duration: 0.16, ease: EASE_CALM }}
                  className="absolute top-11 right-0 z-40 w-60 rounded-2xl border border-[#174A35]/10 bg-white p-3.5 text-left shadow-xl"
                >
                  <div className="flex items-center justify-between text-[11px] font-bold text-[#174A35]">
                    <span>Dual Music Volume</span>
                    <span className="tabular-nums text-[#238B57]">
                      {musicMuted ? 'Muted' : `${Math.round(musicVolume * 100)}%`}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={musicMuted ? 0 : Math.round(musicVolume * 100)}
                    aria-label="Background music volume"
                    onChange={(e) => setVolume(Number(e.target.value) / 100)}
                    className="mt-2 h-1.5 w-full cursor-pointer accent-[#238B57]"
                  />

                  <div className="mt-3 space-y-1 text-[10px] text-[#174A35]/70">
                    <div className="flex items-center justify-between">
                      <span>00:00–05:00 Meditation</span>
                      <span
                        className={
                          meditationStatus === 'ready'
                            ? 'font-bold text-[#238B57]'
                            : 'font-semibold text-amber-700'
                        }
                      >
                        {meditationStatus === 'ready'
                          ? 'Ready'
                          : meditationStatus === 'checking'
                            ? 'Checking…'
                            : 'File missing'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>05:00–20:00 Workout</span>
                      <span
                        className={
                          workoutStatus === 'ready'
                            ? 'font-bold text-[#238B57]'
                            : 'font-semibold text-amber-700'
                        }
                      >
                        {workoutStatus === 'ready'
                          ? 'Ready'
                          : workoutStatus === 'checking'
                            ? 'Checking…'
                            : 'File missing'}
                      </span>
                    </div>
                  </div>

                  {autoplayBlocked ? (
                    <button
                      type="button"
                      onClick={() => syncWithSession(elapsedSeconds, true)}
                      className="mt-2.5 w-full rounded-xl bg-[#E9F7EF] px-3 py-1.5 text-[11px] font-bold text-[#174A35]"
                    >
                      Tap to Enable Audio
                    </button>
                  ) : null}

                  {meditationStatus === 'missing' || workoutStatus === 'missing' ? (
                    <p className="mt-2 text-[10px] leading-snug text-[#174A35]/60">
                      Add <code className="font-semibold">daily20-meditation.mp3</code> and{' '}
                      <code className="font-semibold">daily20-workout.mp3</code> to{' '}
                      <code className="font-semibold">public/audio/</code>.
                    </p>
                  ) : null}
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => {
              if (runState === 'running') setRunState('paused');
              setShowStopConfirm(true);
            }}
            aria-label="Stop session"
            className="inline-flex h-9 items-center gap-1 rounded-full border border-[#174A35]/12 bg-white px-3.5 text-xs font-bold text-[#174A35] transition hover:bg-[#E9F7EF]"
          >
            <X className="h-4 w-4" />
            <span>Stop</span>
          </motion.button>
        </div>
      </header>

      {/* Main Centered Exercise Card */}
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-4 py-5 sm:px-6">
        <motion.div
          key={currentSection.id}
          initial={{ opacity: 0.25, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: EASE_CALM }}
          className="w-full rounded-3xl border border-[#174A35]/8 bg-[#FFFFFF] p-6 text-center shadow-[0_20px_60px_-24px_rgba(23,74,53,0.14)] sm:p-8"
        >
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#238B57]">
            Activity {currentSectionIndex + 1} of {program.sections.length}
          </p>
          <h1 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-[#174A35] sm:text-3xl">
            {currentSection.title}
          </h1>

          {/* Visual Area: Breathing Circle / Surya 12 Poses / Step-by-Step Exercise Images */}
          <div className="mt-5">
            {currentSection.category === 'meditation-pranayama' && mindfulnessState ? (
              <BreathingMotionOrb
                state={mindfulnessState}
                isRunning={runState === 'running'}
              />
            ) : currentSection.category === 'surya-namaskar' && suryaMoment ? (
              <div className="mx-auto max-w-sm">
                <div className="mb-3 flex items-center justify-between text-xs font-bold text-[#174A35]">
                  <span className="rounded-full bg-[#E9F7EF] px-3 py-1 tabular-nums text-[#238B57]">
                    Pose {suryaMoment.pose.position} / 12
                  </span>
                  <span className="rounded-full bg-[#F8FAF9] px-3 py-1 text-[#174A35]/75">
                    {suryaMoment.pose.breathCue}
                  </span>
                </div>

                <div className="overflow-hidden rounded-2xl border border-[#174A35]/10 bg-[#FAF5EC] p-2">
                  <motion.img
                    key={suryaMoment.pose.position}
                    src={suryaMoment.pose.imageUrl}
                    alt={`Pose ${suryaMoment.pose.position}: ${suryaMoment.pose.sanskritName}`}
                    initial={{ opacity: 0.35, scale: 0.96, y: 6 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.3, ease: EASE_CALM }}
                    className="mx-auto h-52 w-full rounded-xl object-contain sm:h-60"
                  />
                </div>

                <p className="mt-3 font-display text-lg font-extrabold text-[#174A35]">
                  {suryaMoment.pose.position}. {suryaMoment.pose.sanskritName}
                </p>

                <div
                  className="mt-3 flex items-center justify-center gap-1.5"
                  aria-label="Surya Namaskar 12-pose sequence indicator"
                >
                  {SURYA_NAMASKAR_POSES.map((p) => {
                    const active = p.position === suryaMoment.pose.position;
                    const done = p.position < suryaMoment.pose.position;
                    return (
                      <span
                        key={p.position}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          active
                            ? 'w-6 bg-[#238B57]'
                            : done
                              ? 'w-2 bg-[#238B57]/45'
                              : 'w-2 bg-[#E9F7EF]'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            ) : autoExerciseMoment ? (
              <ExerciseSlideshow
                exercise={autoExerciseMoment.exercise}
                exerciseIndex={autoExerciseMoment.exerciseIndex}
                totalExercises={autoExerciseMoment.totalExercises}
                activeStepIndex={activeStepIndex}
                elapsedInStepSeconds={autoExerciseMoment.elapsedInStepSeconds}
                isRunning={runState === 'running'}
                isManualOverride={isManualOverride}
                onSelectStep={handleSelectSlideStep}
              />
            ) : null}
          </div>

          {/* Large Animated Countdown Timer (exact 2:00 / 5:00 fixed duration) */}
          <div className="mt-5">
            <motion.p
              key={sectionRemaining}
              initial={{ opacity: 0.72, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.22, ease: EASE_CALM }}
              aria-label="Time remaining"
              className="font-display text-5xl font-extrabold tracking-tight tabular-nums text-[#174A35] sm:text-6xl"
            >
              {formatSeconds(sectionRemaining)}
            </motion.p>
          </div>

          {/* Short One-Line Instruction */}
          <motion.p
            key={oneLineInstruction}
            initial={{ opacity: 0.4, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: EASE_CALM }}
            className="mx-auto mt-2.5 max-w-md text-sm font-medium text-[#174A35]/80 sm:text-base"
          >
            {oneLineInstruction}
          </motion.p>

          {/* Animated Activity Progress Bar */}
          <div className="relative mt-6 h-2.5 w-full overflow-hidden rounded-full bg-[#E9F7EF]">
            <motion.div
              initial={false}
              animate={{ width: `${sectionProgressPct}%` }}
              transition={{ duration: 0.45, ease: EASE_CALM }}
              className="h-full rounded-full bg-gradient-to-r from-[#238B57] to-[#2ea76b]"
            />
          </div>

          {/* Controls: Pause / Resume & Next Activity */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleTogglePlay}
              className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#238B57] px-6 py-4 text-sm font-extrabold text-white shadow-md shadow-[#238B57]/20 transition hover:bg-[#174A35]"
            >
              {runState === 'running' ? (
                <>
                  <Pause className="h-4 w-4" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 fill-current" />
                  <span>{runState === 'ready' ? 'Start' : 'Resume'}</span>
                </>
              )}
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleNextActivity}
              className="flex flex-1 items-center justify-center gap-2 rounded-2xl border-2 border-[#174A35]/12 bg-[#FFFFFF] px-6 py-4 text-sm font-bold text-[#174A35] transition hover:border-[#238B57]/40 hover:bg-[#E9F7EF]"
            >
              <span>Next Activity</span>
              <ArrowRight className="h-4 w-4" />
            </motion.button>
          </div>
        </motion.div>
      </main>

      {/* Safe Stop Confirmation Dialog */}
      <AnimatePresence>
        {showStopConfirm ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#174A35]/30 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-label="Stop session confirmation"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-sm rounded-3xl bg-white p-6 text-center shadow-2xl"
            >
              <h2 className="font-display text-xl font-extrabold text-[#174A35]">
                Stop this session?
              </h2>
              <p className="mt-2 text-sm text-[#174A35]/70 tabular-nums">
                {earnedMinutes} / 20 minutes completed so far.
              </p>

              <div className="mt-5 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => handleConfirmStop(true)}
                  className="w-full rounded-2xl bg-[#238B57] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#174A35]"
                >
                  Save &amp; Exit
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowStopConfirm(false);
                    setRunState('running');
                  }}
                  className="w-full rounded-2xl bg-[#E9F7EF] px-4 py-3 text-sm font-bold text-[#174A35] transition hover:bg-[#238B57]/15"
                >
                  Continue Session
                </button>
                <button
                  type="button"
                  onClick={() => handleConfirmStop(false)}
                  className="w-full rounded-2xl px-4 py-2 text-xs font-semibold text-[#174A35]/60 hover:text-[#174A35]"
                >
                  Exit without saving
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
