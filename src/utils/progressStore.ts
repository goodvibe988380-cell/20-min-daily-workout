import type {
  DayId,
  ProgressStore,
  SectionCategory,
  SectionCompletionStatus,
  SessionHistoryEntry,
  TodayCompletionState,
} from '../types/routine';
import { getTodayDayId } from '../data/weeklyProgram';
import { addDaysToDateKey, getLocalDateKey } from './time';

export const PROGRESS_STORAGE_KEY = 'daily20_progress_v1';

export function createEmptyTodayState(dateKey: string, dayId: DayId): TodayCompletionState {
  return {
    date: dateKey,
    dayId,
    pranayamaCompleted: false,
    meditationCompleted: false,
    suryaNamaskarCompleted: false,
    shouldersArmsCompleted: false,
    stomachCoreCompleted: false,
    backCompleted: false,
    hipsLegsCompleted: false,
    cooldownCompleted: false,
    sectionStatuses: {
      'meditation-pranayama': 'pending',
      'surya-namaskar': 'pending',
      'shoulders-arms': 'pending',
      'stomach-core': 'pending',
      back: 'pending',
      'hips-legs': 'pending',
      cooldown: 'pending',
    },
  };
}

export function createInitialProgressStore(now: Date = new Date()): ProgressStore {
  const dateKey = getLocalDateKey(now);
  const dayId = getTodayDayId(now);
  return {
    version: 1,
    meditationMinutes: 0,
    pranayamaMinutes: 0,
    suryaNamaskarMinutes: 0,
    fullBodyWorkoutMinutes: 0,
    shouldersArmsMinutes: 0,
    stomachCoreMinutes: 0,
    backMinutes: 0,
    hipsLegsMinutes: 0,
    cooldownMinutes: 0,
    totalCompletedDailySessions: 0,
    completedDates: [],
    today: createEmptyTodayState(dateKey, dayId),
    sessionHistory: [],
  };
}

export function normalizeProgressStoreForDate(
  store: ProgressStore,
  now: Date = new Date()
): ProgressStore {
  const currentKey = getLocalDateKey(now);
  if (store.today.date === currentKey) {
    return store;
  }
  return {
    ...store,
    today: createEmptyTodayState(currentKey, getTodayDayId(now)),
  };
}

export function loadProgressStore(now: Date = new Date()): ProgressStore {
  if (typeof window === 'undefined' || !window.localStorage) {
    return createInitialProgressStore(now);
  }
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) {
      return createInitialProgressStore(now);
    }
    const parsed = JSON.parse(raw) as Partial<ProgressStore>;
    if (parsed.version !== 1 || !parsed.today || !parsed.today.sectionStatuses) {
      return createInitialProgressStore(now);
    }
    const base = createInitialProgressStore(now);
    const merged: ProgressStore = {
      ...base,
      ...parsed,
      completedDates: Array.isArray(parsed.completedDates) ? parsed.completedDates : [],
      sessionHistory: Array.isArray(parsed.sessionHistory) ? parsed.sessionHistory : [],
      today: {
        ...base.today,
        ...parsed.today,
        sectionStatuses: {
          ...base.today.sectionStatuses,
          ...parsed.today.sectionStatuses,
        },
      },
    };
    return normalizeProgressStoreForDate(merged, now);
  } catch {
    return createInitialProgressStore(now);
  }
}

export function saveProgressStore(store: ProgressStore): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore quota or storage restriction errors cleanly
  }
}

export function resetProgressStore(now: Date = new Date()): ProgressStore {
  const fresh = createInitialProgressStore(now);
  saveProgressStore(fresh);
  return fresh;
}

export interface SessionOutcomeInput {
  dayId: DayId;
  completedPranayama: boolean;
  completedMeditation: boolean;
  completedSections: SectionCategory[];
  skippedSections: SectionCategory[];
}

export function applySessionOutcome(
  prevStore: ProgressStore,
  input: SessionOutcomeInput,
  now: Date = new Date()
): ProgressStore {
  const store = normalizeProgressStoreForDate(prevStore, now);
  const dateKey = getLocalDateKey(now);

  const skippedSet = new Set(input.skippedSections);
  const completedSet = new Set(
    input.completedSections.filter((cat) => !skippedSet.has(cat))
  );

  // Never count skipped mindfulness sub-phases as completed
  const mindfulnessSkipped = skippedSet.has('meditation-pranayama');
  const pranayamaDone = input.completedPranayama && (!mindfulnessSkipped || input.completedPranayama);
  // Wait: if someone skips during Meditation after finishing Pranayama (first 2m), Pranayama IS completed (2m), Meditation IS NOT (0m)!
  // If someone skips during Pranayama, NEITHER is completed!
  const meditationDone = input.completedMeditation && completedSet.has('meditation-pranayama');

  const pranayamaMin = pranayamaDone ? 2 : 0;
  const meditationMin = meditationDone ? 3 : 0;
  const suryaMin = completedSet.has('surya-namaskar') ? 5 : 0;
  const shouldersMin = completedSet.has('shoulders-arms') ? 2 : 0;
  const coreMin = completedSet.has('stomach-core') ? 2 : 0;
  const backMin = completedSet.has('back') ? 2 : 0;
  const legsMin = completedSet.has('hips-legs') ? 2 : 0;
  const workoutMin = shouldersMin + coreMin + backMin + legsMin;
  const cooldownMin = completedSet.has('cooldown') ? 2 : 0;

  const totalRunMinutes = pranayamaMin + meditationMin + suryaMin + workoutMin + cooldownMin;

  const completedFullSession =
    pranayamaDone &&
    meditationDone &&
    completedSet.has('surya-namaskar') &&
    completedSet.has('shoulders-arms') &&
    completedSet.has('stomach-core') &&
    completedSet.has('back') &&
    completedSet.has('hips-legs') &&
    completedSet.has('cooldown') &&
    skippedSet.size === 0;

  const updateSectionStatus = (
    cat: SectionCategory,
    prevStatus: SectionCompletionStatus
  ): SectionCompletionStatus => {
    if (completedSet.has(cat)) return 'completed';
    if (prevStatus === 'completed') return 'completed';
    if (skippedSet.has(cat)) return 'skipped';
    return prevStatus;
  };

  const nextSectionStatuses: Record<SectionCategory, SectionCompletionStatus> = {
    'meditation-pranayama': updateSectionStatus(
      'meditation-pranayama',
      store.today.sectionStatuses['meditation-pranayama']
    ),
    'surya-namaskar': updateSectionStatus(
      'surya-namaskar',
      store.today.sectionStatuses['surya-namaskar']
    ),
    'shoulders-arms': updateSectionStatus(
      'shoulders-arms',
      store.today.sectionStatuses['shoulders-arms']
    ),
    'stomach-core': updateSectionStatus(
      'stomach-core',
      store.today.sectionStatuses['stomach-core']
    ),
    back: updateSectionStatus('back', store.today.sectionStatuses.back),
    'hips-legs': updateSectionStatus('hips-legs', store.today.sectionStatuses['hips-legs']),
    cooldown: updateSectionStatus('cooldown', store.today.sectionStatuses.cooldown),
  };

  const nextCompletedDates =
    completedFullSession && !store.completedDates.includes(dateKey)
      ? [...store.completedDates, dateKey].sort()
      : store.completedDates;

  const historyEntry: SessionHistoryEntry = {
    id: `${dateKey}-${now.getTime()}`,
    completedAtIso: now.toISOString(),
    date: dateKey,
    dayId: input.dayId,
    completedFullSession,
    completedMinutes: totalRunMinutes,
    pranayamaMinutes: pranayamaMin,
    meditationMinutes: meditationMin,
    suryaNamaskarMinutes: suryaMin,
    fullBodyWorkoutMinutes: workoutMin,
    cooldownMinutes: cooldownMin,
    skippedSections: Array.from(skippedSet),
  };

  return {
    ...store,
    pranayamaMinutes: store.pranayamaMinutes + pranayamaMin,
    meditationMinutes: store.meditationMinutes + meditationMin,
    suryaNamaskarMinutes: store.suryaNamaskarMinutes + suryaMin,
    fullBodyWorkoutMinutes: store.fullBodyWorkoutMinutes + workoutMin,
    shouldersArmsMinutes: store.shouldersArmsMinutes + shouldersMin,
    stomachCoreMinutes: store.stomachCoreMinutes + coreMin,
    backMinutes: store.backMinutes + backMin,
    hipsLegsMinutes: store.hipsLegsMinutes + legsMin,
    cooldownMinutes: store.cooldownMinutes + cooldownMin,
    totalCompletedDailySessions:
      store.totalCompletedDailySessions + (completedFullSession ? 1 : 0),
    completedDates: nextCompletedDates,
    today: {
      date: dateKey,
      dayId: input.dayId,
      pranayamaCompleted: store.today.pranayamaCompleted || pranayamaDone,
      meditationCompleted: store.today.meditationCompleted || meditationDone,
      suryaNamaskarCompleted:
        store.today.suryaNamaskarCompleted || completedSet.has('surya-namaskar'),
      shouldersArmsCompleted:
        store.today.shouldersArmsCompleted || completedSet.has('shoulders-arms'),
      stomachCoreCompleted:
        store.today.stomachCoreCompleted || completedSet.has('stomach-core'),
      backCompleted: store.today.backCompleted || completedSet.has('back'),
      hipsLegsCompleted: store.today.hipsLegsCompleted || completedSet.has('hips-legs'),
      cooldownCompleted: store.today.cooldownCompleted || completedSet.has('cooldown'),
      sectionStatuses: nextSectionStatuses,
    },
    sessionHistory:
      totalRunMinutes > 0 || skippedSet.size > 0
        ? [historyEntry, ...store.sessionHistory].slice(0, 30)
        : store.sessionHistory,
  };
}

export interface TodayDashboardMetrics {
  completedMinutesToday: number;
  targetMinutes: 20;
  completionPercentage: number;
  mindfulnessMinutesToday: number;
  mindfulnessComplete: boolean;
  suryaMinutesToday: number;
  suryaComplete: boolean;
  workoutMinutesToday: number;
  workoutZonesCompleted: number;
  workoutComplete: boolean;
  cooldownMinutesToday: number;
  cooldownComplete: boolean;
}

export function getTodayDashboardMetrics(store: ProgressStore): TodayDashboardMetrics {
  const t = store.today;
  const mindfulnessMinutesToday =
    (t.pranayamaCompleted ? 2 : 0) + (t.meditationCompleted ? 3 : 0);
  const suryaMinutesToday = t.suryaNamaskarCompleted ? 5 : 0;
  const workoutZonesCompleted =
    (t.shouldersArmsCompleted ? 1 : 0) +
    (t.stomachCoreCompleted ? 1 : 0) +
    (t.backCompleted ? 1 : 0) +
    (t.hipsLegsCompleted ? 1 : 0);
  const workoutMinutesToday = workoutZonesCompleted * 2;
  const cooldownMinutesToday = t.cooldownCompleted ? 2 : 0;

  const completedMinutesToday =
    mindfulnessMinutesToday +
    suryaMinutesToday +
    workoutMinutesToday +
    cooldownMinutesToday;

  const completionPercentage = Math.round((completedMinutesToday / 20) * 100);

  return {
    completedMinutesToday,
    targetMinutes: 20,
    completionPercentage,
    mindfulnessMinutesToday,
    mindfulnessComplete: t.pranayamaCompleted && t.meditationCompleted,
    suryaMinutesToday,
    suryaComplete: t.suryaNamaskarCompleted,
    workoutMinutesToday,
    workoutZonesCompleted,
    workoutComplete: workoutZonesCompleted === 4,
    cooldownMinutesToday,
    cooldownComplete: t.cooldownCompleted,
  };
}

export function calculateStreak(completedDates: string[], now: Date = new Date()): number {
  if (completedDates.length === 0) return 0;
  const dateSet = new Set(completedDates);
  const todayKey = getLocalDateKey(now);
  const yesterdayKey = addDaysToDateKey(todayKey, -1);

  let cursor: string | null = null;
  if (dateSet.has(todayKey)) {
    cursor = todayKey;
  } else if (dateSet.has(yesterdayKey)) {
    cursor = yesterdayKey;
  } else {
    return 0;
  }

  let streak = 0;
  while (cursor && dateSet.has(cursor)) {
    streak += 1;
    cursor = addDaysToDateKey(cursor, -1);
  }
  return streak;
}

export interface WeekDayConsistencyItem {
  dayId: DayId;
  shortLabel: string;
  dateKey: string;
  completed: boolean;
  isToday: boolean;
}

export interface WeeklyConsistencySummary {
  completedDaysCount: number;
  totalDays: 7;
  percentage: number;
  days: WeekDayConsistencyItem[];
}

export function getWeeklyConsistency(
  completedDates: string[],
  now: Date = new Date()
): WeeklyConsistencySummary {
  const dateSet = new Set(completedDates);
  const todayKey = getLocalDateKey(now);

  // Monday = 0 .. Sunday = 6
  const jsDay = now.getDay();
  const mondayOffset = jsDay === 0 ? -6 : 1 - jsDay;
  const mondayKey = addDaysToDateKey(todayKey, mondayOffset);

  const dayMeta: { dayId: DayId; shortLabel: string }[] = [
    { dayId: 'monday', shortLabel: 'Mon' },
    { dayId: 'tuesday', shortLabel: 'Tue' },
    { dayId: 'wednesday', shortLabel: 'Wed' },
    { dayId: 'thursday', shortLabel: 'Thu' },
    { dayId: 'friday', shortLabel: 'Fri' },
    { dayId: 'saturday', shortLabel: 'Sat' },
    { dayId: 'sunday', shortLabel: 'Sun' },
  ];

  const days: WeekDayConsistencyItem[] = dayMeta.map((meta, index) => {
    const dateKey = addDaysToDateKey(mondayKey, index);
    return {
      dayId: meta.dayId,
      shortLabel: meta.shortLabel,
      dateKey,
      completed: dateSet.has(dateKey),
      isToday: dateKey === todayKey,
    };
  });

  const completedDaysCount = days.filter((d) => d.completed).length;
  const percentage = Math.round((completedDaysCount / 7) * 100);

  return {
    completedDaysCount,
    totalDays: 7,
    percentage,
    days,
  };
}
