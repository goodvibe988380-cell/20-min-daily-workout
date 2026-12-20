import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { useBackgroundMusic } from '../context/BackgroundMusicContext';
import { DAILY_20_TAGLINE } from '../data/weeklyProgram';
import type { RoutineTimeOfDay } from '../types/routine';
import { EASE_CALM } from '../components/MotionPrimitives';

const ROUTINE_PREF_KEY = 'daily20_time_of_day';

function getInitialTimeOfDay(): RoutineTimeOfDay {
  if (typeof window === 'undefined' || !window.localStorage) return 'morning';
  const saved = window.localStorage.getItem(ROUTINE_PREF_KEY);
  return saved === 'evening' ? 'evening' : 'morning';
}

export function LandingPage() {
  const navigate = useNavigate();
  const { todayMetrics } = useProgress();
  const { startMeditationFromGesture } = useBackgroundMusic();
  const [timeOfDay, setTimeOfDay] = useState<RoutineTimeOfDay>(getInitialTimeOfDay);

  const handleSelectTime = (choice: RoutineTimeOfDay) => {
    setTimeOfDay(choice);
    try {
      window.localStorage.setItem(ROUTINE_PREF_KEY, choice);
    } catch {
      // Ignore storage errors cleanly
    }
  };

  const handleStart = () => {
    startMeditationFromGesture();
    navigate(`/session?time=${timeOfDay}&autostart=1`);
  };

  const progressPct = Math.min(100, Math.round((todayMetrics.completedMinutesToday / 20) * 100));

  return (
    <section className="relative flex min-h-[calc(100vh-116px)] items-center justify-center overflow-hidden px-4 py-10 sm:px-6">
      {/* Subtle breathing ambient mint aura */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.08, 1], opacity: [0.55, 0.8, 0.55] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E9F7EF] blur-3xl sm:h-[520px] sm:w-[520px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE_CALM }}
        className="relative z-10 w-full max-w-md rounded-3xl border border-[#174A35]/8 bg-[#FFFFFF] p-7 text-center shadow-[0_20px_60px_-24px_rgba(23,74,53,0.16)] sm:p-10"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1, y: [0, -5, 0] }}
          transition={{
            scale: { duration: 0.4, ease: EASE_CALM },
            opacity: { duration: 0.4, ease: EASE_CALM },
            y: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E9F7EF] font-display text-lg font-extrabold text-[#238B57] shadow-xs"
        >
          D20
        </motion.div>

        <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#174A35] sm:text-5xl">
          DAILY 20
        </h1>
        <p className="mt-2 text-xs font-bold tracking-[0.2em] text-[#238B57] sm:text-sm">
          {DAILY_20_TAGLINE}
        </p>

        {/* Choose Morning or Evening */}
        <div className="mt-8">
          <p className="mb-3 text-sm font-semibold text-[#174A35]/75">
            Choose your routine:
          </p>
          <div
            className="grid grid-cols-2 gap-3"
            role="radiogroup"
            aria-label="Choose your routine time"
          >
            <motion.button
              type="button"
              role="radio"
              aria-checked={timeOfDay === 'morning'}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleSelectTime('morning')}
              className={`flex items-center justify-center gap-2 rounded-2xl border-2 px-4 py-3.5 text-sm font-bold transition ${
                timeOfDay === 'morning'
                  ? 'border-[#238B57] bg-[#E9F7EF] text-[#174A35] shadow-xs'
                  : 'border-[#174A35]/10 bg-[#F8FAF9] text-[#174A35]/70 hover:border-[#238B57]/40'
              }`}
            >
              <span aria-hidden="true" className="text-lg">🌅</span>
              <span>Morning</span>
            </motion.button>

            <motion.button
              type="button"
              role="radio"
              aria-checked={timeOfDay === 'evening'}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleSelectTime('evening')}
              className={`flex items-center justify-center gap-2 rounded-2xl border-2 px-4 py-3.5 text-sm font-bold transition ${
                timeOfDay === 'evening'
                  ? 'border-[#238B57] bg-[#E9F7EF] text-[#174A35] shadow-xs'
                  : 'border-[#174A35]/10 bg-[#F8FAF9] text-[#174A35]/70 hover:border-[#238B57]/40'
              }`}
            >
              <span aria-hidden="true" className="text-lg">🌙</span>
              <span>Evening</span>
            </motion.button>
          </div>
        </div>

        {/* One Large Primary CTA */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.02, y: -1 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleStart}
          className="mt-6 flex w-full items-center justify-center gap-2.5 rounded-2xl bg-[#238B57] px-6 py-4 text-base font-extrabold tracking-wide text-white shadow-lg shadow-[#238B57]/25 transition hover:bg-[#174A35]"
        >
          <Play className="h-5 w-5 fill-current" />
          <span>START MY 20 MINUTES</span>
        </motion.button>

        {/* Small Progress Indicator */}
        <div className="mt-7">
          <div className="flex items-center justify-center">
            <span className="text-xs font-bold tracking-[0.16em] text-[#174A35]/75 tabular-nums">
              {todayMetrics.completedMinutesToday} / 20 MINUTES
            </span>
          </div>
          <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#E9F7EF]">
            <motion.div
              initial={false}
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.5, ease: EASE_CALM }}
              className="h-full rounded-full bg-[#238B57]"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
