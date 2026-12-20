import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { ExerciseSequence } from '../data/activitySteps';
import { EASE_CALM } from './MotionPrimitives';

interface ExerciseSlideshowProps {
  exercise: ExerciseSequence;
  exerciseIndex: number;
  totalExercises: number;
  activeStepIndex: number;
  elapsedInStepSeconds: number;
  isRunning: boolean;
  isManualOverride: boolean;
  onSelectStep: (stepIndex: number) => void;
}

/**
 * Smooth horizontal automatic slideshow for one individual exercise inside
 * Activities 3–7. Always displays one real human exercise photograph at a time,
 * slides smoothly left-to-right, pauses with the session timer, and resets to
 * step 1 whenever keyed by exercise.id.
 */
export function ExerciseSlideshow({
  exercise,
  exerciseIndex,
  totalExercises,
  activeStepIndex,
  elapsedInStepSeconds,
  isRunning,
  isManualOverride,
  onSelectStep,
}: ExerciseSlideshowProps) {
  const totalSteps = exercise.steps.length;
  const clampedIndex = Math.max(0, Math.min(totalSteps - 1, activeStepIndex));
  const currentStep = exercise.steps[clampedIndex];

  const stepProgressPct = isManualOverride
    ? 100
    : Math.min(
        100,
        Math.round(
          ((elapsedInStepSeconds + (isRunning ? 0.6 : 0)) / currentStep.durationSeconds) *
            100
        )
      );

  return (
    <motion.div
      key={exercise.id}
      initial={{ opacity: 0.35, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.38, ease: EASE_CALM }}
      className="mx-auto max-w-lg"
    >
      {/* Top Meta Row: STEP X OF Y + Exercise sequence badge */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
        <span className="rounded-full bg-[#E9F7EF] px-3 py-1 tracking-wider text-[#238B57] tabular-nums">
          STEP {clampedIndex + 1} OF {totalSteps}
        </span>
        <span className="rounded-full bg-[#F8FAF9] px-3 py-1 text-[#174A35]/85">
          {exerciseIndex + 1}/{totalExercises} · {exercise.name}
        </span>
      </div>

      {/* Horizontal Sliding Viewport (one real photograph visible at a time) */}
      <div
        className="relative overflow-hidden rounded-2xl border border-[#174A35]/10 bg-[#141a17] shadow-sm"
        role="region"
        aria-roledescription="carousel"
        aria-label={`${exercise.name} step-by-step slideshow`}
      >
        <motion.div
          initial={false}
          animate={{ x: `-${clampedIndex * 100}%` }}
          transition={{ duration: 0.45, ease: EASE_CALM }}
          className="flex w-full"
          style={{ willChange: 'transform' }}
        >
          {exercise.steps.map((step, idx) => {
            const isActive = idx === clampedIndex;
            return (
              <div
                key={step.id}
                className="w-full shrink-0"
                aria-hidden={!isActive}
              >
                <motion.div
                  initial={false}
                  animate={{
                    opacity: isActive ? 1 : 0.6,
                    scale: isActive ? 1 : 0.97,
                  }}
                  transition={{ duration: 0.4, ease: EASE_CALM }}
                  className="relative aspect-[4/3] max-h-[285px] w-full overflow-hidden bg-[#141a17] sm:max-h-[320px]"
                >
                  <img
                    src={step.imageUrl}
                    alt={step.alt}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                  <span className="absolute bottom-2.5 left-2.5 rounded-full bg-[#174A35]/85 px-2.5 py-1 text-[10px] font-bold tracking-wide text-white backdrop-blur-xs">
                    {step.stage} · {step.stageLabel}
                  </span>
                </motion.div>
              </div>
            );
          })}
        </motion.div>

        {/* Synced auto-slide progress hairline inside the bottom of viewport */}
        <div className="absolute right-0 bottom-0 left-0 h-1 bg-white/30">
          <motion.div
            initial={false}
            animate={{ width: `${stepProgressPct}%` }}
            transition={{ duration: isRunning ? 0.45 : 0.15, ease: EASE_CALM }}
            className="h-full bg-[#238B57]"
          />
        </div>

        {/* Previous / Next manual controls */}
        <button
          type="button"
          onClick={() => onSelectStep(Math.max(0, clampedIndex - 1))}
          disabled={clampedIndex === 0}
          aria-label="Previous instruction"
          className="absolute top-1/2 left-2.5 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#174A35] shadow-md backdrop-blur transition hover:bg-white disabled:opacity-30"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={() => onSelectStep(Math.min(totalSteps - 1, clampedIndex + 1))}
          disabled={clampedIndex >= totalSteps - 1}
          aria-label="Next instruction"
          className="absolute top-1/2 right-2.5 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#174A35] shadow-md backdrop-blur transition hover:bg-white disabled:opacity-30"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Animated Progress Dots for Current Exercise */}
      <div
        className="mt-3 flex items-center justify-center gap-1.5"
        aria-label="Exercise step progress indicator"
      >
        {exercise.steps.map((step, idx) => {
          const active = idx === clampedIndex;
          const done = idx < clampedIndex;
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => onSelectStep(idx)}
              aria-label={`Go to step ${idx + 1}: ${step.stageLabel}`}
              aria-current={active ? 'step' : undefined}
              className={`h-2 rounded-full transition-all duration-300 ${
                active
                  ? 'w-7 bg-[#238B57]'
                  : done
                    ? 'w-2 bg-[#238B57]/45'
                    : 'w-2 bg-[#E9F7EF]'
              }`}
            />
          );
        })}
      </div>
    </motion.div>
  );
}
