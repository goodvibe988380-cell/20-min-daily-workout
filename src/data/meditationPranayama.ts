import type { PranayamaMeditationPhase } from '../types/routine';
import { createCameraMap } from './trainers';

export const PRANAYAMA_DURATION_SECONDS = 120; // 2 minutes
export const MEDITATION_DURATION_SECONDS = 180; // 3 minutes
export const MINDFULNESS_TOTAL_SECONDS =
  PRANAYAMA_DURATION_SECONDS + MEDITATION_DURATION_SECONDS; // 300 seconds = 5 minutes

export const MEDITATION_PRANAYAMA_PHASES: PranayamaMeditationPhase[] = [
  {
    id: 'pranayama',
    title: 'Beginner-Friendly Pranayama (Equal Gentle Breathing)',
    durationSeconds: PRANAYAMA_DURATION_SECONDS,
    startOffsetSeconds: 0,
    endOffsetSeconds: PRANAYAMA_DURATION_SECONDS,
    trainerId: 'arjun',
    audioRecordingUrl: null,
    inhaleSeconds: 4,
    exhaleSeconds: 4,
    holdSeconds: 0,
    stepByStep: [
      'Sit comfortably on a mat, cushion, or upright chair with your spine naturally tall and shoulders relaxed.',
      'Rest both hands loosely on your knees or lap, palms facing up or down.',
      'Inhale softly through your nose for 4 seconds, letting your lower belly gently expand.',
      'Exhale smoothly through your nose for 4 seconds—no breath holding, no force, and no rapid pumping.',
      'If a 4-second rhythm ever feels too long, shorten naturally to 3 seconds in and 3 seconds out.',
    ],
    safetyGuidance: [
      'Never force breath retention (no breath holding) or intense rapid breathing techniques.',
      'Stop or return to normal relaxed breathing immediately if you experience dizziness or lightheadedness.',
      'Keep your jaw, forehead, and throat completely relaxed throughout every breath cycle.',
    ],
    usefulAngles: ['front', 'closeup', 'angle45', 'side'],
    cameras: createCameraMap(),
  },
  {
    id: 'meditation',
    title: 'Guided Mindful Meditation & Body Stillness',
    durationSeconds: MEDITATION_DURATION_SECONDS,
    startOffsetSeconds: PRANAYAMA_DURATION_SECONDS,
    endOffsetSeconds: MINDFULNESS_TOTAL_SECONDS,
    trainerId: 'arjun',
    audioRecordingUrl: null,
    inhaleSeconds: 5,
    exhaleSeconds: 5,
    holdSeconds: 0,
    stepByStep: [
      'Allow your breath to return to its effortless, natural pace without controlling the count.',
      'Soften your gaze downward or gently close your eyes while keeping your spine supported.',
      'Scan slowly from your forehead, jaw, neck, and shoulders down to your hips—releasing unnecessary tension.',
      'When thoughts wander, calmly notice them without judgment and bring attention back to the sensation of breathing.',
      'Set one clear, grounded intention for your 20-minute health commitment today.',
    ],
    safetyGuidance: [
      'Sit against a wall or in a supportive chair anytime your lower back feels tired.',
      'If closing your eyes feels uncomfortable, keep a soft, relaxed downward gaze on the floor.',
      'There is no "perfect" empty mind—simply returning gently to breath awareness is the practice.',
    ],
    usefulAngles: ['front', 'closeup', 'side'],
    cameras: createCameraMap(),
  },
];

export interface BreathingState {
  phase: PranayamaMeditationPhase;
  phaseElapsedSeconds: number;
  phaseRemainingSeconds: number;
  breathDirection: 'Inhale' | 'Exhale';
  breathSecondsRemaining: number;
  breathProgress: number; // 0..1 within current inhale or exhale
  activeStepIndex: number;
}

export function getMeditationPranayamaState(elapsedInSectionSeconds: number): BreathingState {
  const clamped = Math.max(0, Math.min(MINDFULNESS_TOTAL_SECONDS - 1, Math.floor(elapsedInSectionSeconds)));
  const isPranayama = clamped < PRANAYAMA_DURATION_SECONDS;
  const phase = isPranayama ? MEDITATION_PRANAYAMA_PHASES[0] : MEDITATION_PRANAYAMA_PHASES[1];
  const phaseElapsed = clamped - phase.startOffsetSeconds;
  const phaseRemaining = phase.durationSeconds - phaseElapsed;

  const cycleLen = phase.inhaleSeconds + phase.exhaleSeconds;
  const intoCycle = phaseElapsed % cycleLen;
  const isInhale = intoCycle < phase.inhaleSeconds;

  const breathDirection: 'Inhale' | 'Exhale' = isInhale ? 'Inhale' : 'Exhale';
  const breathLen = isInhale ? phase.inhaleSeconds : phase.exhaleSeconds;
  const intoDirection = isInhale ? intoCycle : intoCycle - phase.inhaleSeconds;
  const breathSecondsRemaining = breathLen - intoDirection;
  const breathProgress = (intoDirection + 0.5) / breathLen;

  const stepDuration = phase.durationSeconds / phase.stepByStep.length;
  const activeStepIndex = Math.min(
    phase.stepByStep.length - 1,
    Math.floor(phaseElapsed / stepDuration)
  );

  return {
    phase,
    phaseElapsedSeconds: phaseElapsed,
    phaseRemainingSeconds: phaseRemaining,
    breathDirection,
    breathSecondsRemaining,
    breathProgress,
    activeStepIndex,
  };
}
