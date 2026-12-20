import type { DayId, ExerciseItem, SessionSection, WeeklyDayProgram } from '../types/routine';
import { WORKOUT_EXERCISES } from './exercises';
import { createCameraMap } from './trainers';

export const TOTAL_SESSION_DURATION_SECONDS = 1200; // EXACTLY 20 minutes
export const TOTAL_SESSION_MINUTES = 20;

export const DAILY_20_TAGLINE = '20 MINUTES. ONE HEALTHIER YOU.';

export const MOTIVATION_QUOTES: { quote: string; context: string }[] = [
  {
    quote: 'Consistency beats intensity. Twenty calm, focused minutes every day reshapes energy, mobility, and focus.',
    context: 'DAILY 20 Habit Principle',
  },
  {
    quote: 'Five minutes of breath calms the nervous system; five minutes of Surya Namaskar awakens every major joint.',
    context: 'Mind-Body Foundation',
  },
  {
    quote: 'Eight minutes across Shoulders, Core, Back, and Legs builds balanced daily strength without burnout.',
    context: 'Four-Zone Strength Logic',
  },
  {
    quote: 'Two minutes of relaxed cooldown shifts your body from effort into restoration.',
    context: 'Recovery & Longevity',
  },
];

interface DayVariationConfig {
  dayId: DayId;
  dayNumber: number;
  dayLabel: string;
  shortLabel: string;
  theme: string;
  focusSummary: string;
  shouldersArms: [string, string];
  stomachCore: [string, string];
  back: [string, string];
  hipsLegs: [string, string];
  cooldownId: string;
}

const DAY_CONFIGS: DayVariationConfig[] = [
  {
    dayId: 'monday',
    dayNumber: 1,
    dayLabel: 'Monday',
    shortLabel: 'Mon',
    theme: 'Foundation & Posture Reset',
    focusSummary: 'Start the week with balanced upper-body mobility, dead-bug core control, bird dog, and supported squats.',
    shouldersArms: ['arm-circles', 'wall-pushup-mods'],
    stomachCore: ['standing-crunches', 'dead-bug'],
    back: ['bird-dog', 'gentle-back-mobility'],
    hipsLegs: ['hip-circles', 'supported-squats'],
    cooldownId: 'cooldown-standard',
  },
  {
    dayId: 'tuesday',
    dayNumber: 2,
    dayLabel: 'Tuesday',
    shortLabel: 'Tue',
    theme: 'Steady Alignment & Core Stability',
    focusSummary: 'Shoulder mobility, deep supine core march, back strengthening, and glute bridge endurance.',
    shouldersArms: ['shoulder-mobility', 'standing-arm-raises'],
    stomachCore: ['modified-core-march', 'standing-oblique-reach'],
    back: ['safe-back-strengthening', 'gentle-back-mobility'],
    hipsLegs: ['glute-bridges', 'calf-raises'],
    cooldownId: 'cooldown-floor-release',
  },
  {
    dayId: 'wednesday',
    dayNumber: 3,
    dayLabel: 'Wednesday',
    shortLabel: 'Wed',
    theme: 'Midweek Posture & Energy Flow',
    focusSummary: 'Scapular posture reaches, seated core control, hip-hinge rows, and lateral hip support.',
    shouldersArms: ['scapular-wall-slides', 'arm-circles'],
    stomachCore: ['seated-knee-lifts', 'standing-crunches'],
    back: ['standing-hip-hinge-row', 'bird-dog'],
    hipsLegs: ['standing-side-leg-lifts', 'hip-circles'],
    cooldownId: 'cooldown-standard',
  },
  {
    dayId: 'thursday',
    dayNumber: 4,
    dayLabel: 'Thursday',
    shortLabel: 'Thu',
    theme: 'Spine Health & Lower-Body Support',
    focusSummary: 'Wall push-up strength, dead bug brace, Y-T thoracic lifts, and controlled reverse step-backs.',
    shouldersArms: ['wall-pushup-mods', 'overhead-tricep-press'],
    stomachCore: ['dead-bug', 'modified-core-march'],
    back: ['prone-swimmer-reach', 'gentle-back-mobility'],
    hipsLegs: ['reverse-step-back', 'glute-bridges'],
    cooldownId: 'cooldown-floor-release',
  },
  {
    dayId: 'friday',
    dayNumber: 5,
    dayLabel: 'Friday',
    shortLabel: 'Fri',
    theme: 'Balanced Strength & Joint Freedom',
    focusSummary: 'Arm raises, standing oblique brace, bird dog + back lift, and supported squats + calf raises.',
    shouldersArms: ['standing-arm-raises', 'shoulder-mobility'],
    stomachCore: ['standing-oblique-reach', 'seated-knee-lifts'],
    back: ['bird-dog', 'safe-back-strengthening'],
    hipsLegs: ['supported-squats', 'calf-raises'],
    cooldownId: 'cooldown-standard',
  },
  {
    dayId: 'saturday',
    dayNumber: 6,
    dayLabel: 'Saturday',
    shortLabel: 'Sat',
    theme: 'Active Mobility & Endurance',
    focusSummary: 'Scapular glides, full-plane core control, hip hinge rows, and glute bridge + side leg lifts.',
    shouldersArms: ['overhead-tricep-press', 'scapular-wall-slides'],
    stomachCore: ['standing-crunches', 'modified-core-march'],
    back: ['standing-hip-hinge-row', 'prone-swimmer-reach'],
    hipsLegs: ['hip-circles', 'standing-side-leg-lifts'],
    cooldownId: 'cooldown-floor-release',
  },
  {
    dayId: 'sunday',
    dayNumber: 7,
    dayLabel: 'Sunday',
    shortLabel: 'Sun',
    theme: 'Gentle Renewal & Full-Body Harmony',
    focusSummary: 'Unhurried Sunday sequence emphasizing breath, Surya Namaskar flow, gentle mobility, and restorative stretching.',
    shouldersArms: ['shoulder-mobility', 'arm-circles'],
    stomachCore: ['dead-bug', 'standing-oblique-reach'],
    back: ['gentle-back-mobility', 'bird-dog'],
    hipsLegs: ['glute-bridges', 'reverse-step-back'],
    cooldownId: 'cooldown-floor-release',
  },
];

function getExercises(ids: string[]): ExerciseItem[] {
  return ids.map((id) => {
    const item = WORKOUT_EXERCISES[id];
    if (!item) {
      throw new Error(`Missing exercise definition for id: ${id}`);
    }
    return item;
  });
}

function buildDayProgram(config: DayVariationConfig): WeeklyDayProgram {
  const sections: SessionSection[] = [
    {
      id: `${config.dayId}-meditation-pranayama`,
      category: 'meditation-pranayama',
      group: 'mindfulness',
      title: 'Meditation + Pranayama',
      subtitle: 'Sit tall and breathe gently.',
      startTimeSeconds: 0,
      endTimeSeconds: 300,
      durationSeconds: 300,
      mandatory: true,
      trainerId: 'arjun',
      exercises: [],
      usefulAngles: ['front', 'closeup', 'angle45', 'side'],
      cameras: createCameraMap(),
    },
    {
      id: `${config.dayId}-surya-namaskar`,
      category: 'surya-namaskar',
      group: 'surya',
      title: 'Surya Namaskar',
      subtitle: 'Flow smoothly through all 12 poses.',
      startTimeSeconds: 300,
      endTimeSeconds: 600,
      durationSeconds: 300,
      mandatory: true,
      trainerId: 'arjun',
      exercises: [],
      usefulAngles: ['side', 'front', 'angle45', 'rear', 'closeup'],
      cameras: createCameraMap(),
    },
    {
      id: `${config.dayId}-shoulders-arms`,
      category: 'shoulders-arms',
      group: 'workout',
      title: 'Shoulders & Arms',
      subtitle: 'Keep shoulders relaxed and move with control.',
      startTimeSeconds: 600,
      endTimeSeconds: 720,
      durationSeconds: 120,
      mandatory: true,
      trainerId: 'vikram',
      exercises: getExercises(config.shouldersArms),
      usefulAngles: ['front', 'side', 'rear', 'angle45'],
      cameras: createCameraMap(),
    },
    {
      id: `${config.dayId}-stomach-core`,
      category: 'stomach-core',
      group: 'workout',
      title: 'Stomach & Core',
      subtitle: 'Brace your core softly and exhale on effort.',
      startTimeSeconds: 720,
      endTimeSeconds: 840,
      durationSeconds: 120,
      mandatory: true,
      trainerId: 'vikram',
      exercises: getExercises(config.stomachCore),
      usefulAngles: ['side', 'front', 'angle45'],
      cameras: createCameraMap(),
    },
    {
      id: `${config.dayId}-back`,
      category: 'back',
      group: 'workout',
      title: 'Back',
      subtitle: 'Keep your spine long and neck relaxed.',
      startTimeSeconds: 840,
      endTimeSeconds: 960,
      durationSeconds: 120,
      mandatory: true,
      trainerId: 'vikram',
      exercises: getExercises(config.back),
      usefulAngles: ['side', 'rear', 'angle45'],
      cameras: createCameraMap(),
    },
    {
      id: `${config.dayId}-hips-legs`,
      category: 'hips-legs',
      group: 'workout',
      title: 'Hips & Legs',
      subtitle: 'Press evenly through your feet and stay steady.',
      startTimeSeconds: 960,
      endTimeSeconds: 1080,
      durationSeconds: 120,
      mandatory: true,
      trainerId: 'vikram',
      exercises: getExercises(config.hipsLegs),
      usefulAngles: ['front', 'side', 'angle45', 'rear'],
      cameras: createCameraMap(),
    },
    {
      id: `${config.dayId}-cooldown`,
      category: 'cooldown',
      group: 'cooldown',
      title: 'Cooldown',
      subtitle: 'Slow your breathing and relax every muscle.',
      startTimeSeconds: 1080,
      endTimeSeconds: 1200,
      durationSeconds: 120,
      mandatory: true,
      trainerId: 'kabir',
      exercises: getExercises([config.cooldownId]),
      usefulAngles: ['front', 'side', 'closeup', 'angle45'],
      cameras: createCameraMap(),
    },
  ];

  return {
    dayId: config.dayId,
    dayNumber: config.dayNumber,
    dayLabel: config.dayLabel,
    shortLabel: config.shortLabel,
    theme: config.theme,
    focusSummary: config.focusSummary,
    totalDurationSeconds: TOTAL_SESSION_DURATION_SECONDS,
    sections,
  };
}

export const WEEKLY_PROGRAMS: WeeklyDayProgram[] = DAY_CONFIGS.map(buildDayProgram);

export function getProgramByDayId(dayId: DayId | string | undefined): WeeklyDayProgram {
  const found = WEEKLY_PROGRAMS.find((day) => day.dayId === dayId);
  return found ?? getTodayProgram();
}

export function getTodayDayId(date: Date = new Date()): DayId {
  const map: DayId[] = [
    'sunday',
    'monday',
    'tuesday',
    'wednesday',
    'thursday',
    'friday',
    'saturday',
  ];
  return map[date.getDay()];
}

export function getTodayProgram(date: Date = new Date()): WeeklyDayProgram {
  const id = getTodayDayId(date);
  return WEEKLY_PROGRAMS.find((day) => day.dayId === id) ?? WEEKLY_PROGRAMS[0];
}
