import { motion } from 'framer-motion';
import type { BreathingState } from '../data/meditationPranayama';

interface BreathingMotionOrbProps {
  state: BreathingState;
  isRunning: boolean;
}

export function BreathingMotionOrb({ state, isRunning }: BreathingMotionOrbProps) {
  const isInhale = state.breathDirection === 'Inhale';
  const targetScale = !isRunning ? 0.96 : isInhale ? 1.16 : 0.88;

  return (
    <div className="flex flex-col items-center justify-center py-4 text-center">
      <div className="relative flex h-48 w-48 items-center justify-center sm:h-52 sm:w-52">
        {/* Soft outer breathing halo */}
        <motion.div
          aria-hidden="true"
          animate={{
            scale: targetScale * 1.14,
            opacity: !isRunning ? 0.45 : isInhale ? 0.85 : 0.35,
          }}
          transition={{ duration: 0.9, ease: 'easeInOut' }}
          className="absolute inset-0 rounded-full bg-[#E9F7EF]"
        />
        {/* Middle gentle ring */}
        <motion.div
          aria-hidden="true"
          animate={{ scale: targetScale * 1.04 }}
          transition={{ duration: 0.9, ease: 'easeInOut' }}
          className="absolute inset-3 rounded-full border-2 border-[#238B57]/25 bg-[#E9F7EF]/60"
        />
        {/* Inner breathing circle */}
        <motion.div
          animate={{ scale: targetScale }}
          transition={{ duration: 0.9, ease: 'easeInOut' }}
          className="relative z-10 flex h-32 w-32 flex-col items-center justify-center rounded-full bg-[#238B57] text-white shadow-lg shadow-[#238B57]/25 sm:h-36 sm:w-36"
        >
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#E9F7EF]">
            {state.breathDirection}
          </span>
          <span className="mt-0.5 font-display text-4xl font-extrabold tabular-nums">
            {state.breathSecondsRemaining}
          </span>
          <span className="mt-0.5 text-[11px] font-medium text-[#E9F7EF]/90">
            {state.phase.id === 'pranayama' ? 'Pranayama' : 'Meditation'}
          </span>
        </motion.div>
      </div>

      <span className="mt-3 rounded-full bg-[#E9F7EF] px-3 py-1 text-[11px] font-semibold tracking-wide text-[#174A35]">
        VOICE RECORDING PENDING
      </span>
    </div>
  );
}
