export type CameraAngleId = 'front' | 'side' | 'rear' | 'angle45' | 'closeup';

export interface CameraAngleMeta {
  id: CameraAngleId;
  label: string;
  shortLabel: string;
  purpose: string;
}

export type CameraMap = Record<CameraAngleId, string | null>;

export interface TrainerProfile {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experienceYears: number;
  credentials: string[];
  bio: string;
  voiceGuidanceStyle: string;
  cameraSetupNote: string;
  portraitUrl: string | null;
}

export type SectionCategory =
  | 'meditation-pranayama'
  | 'surya-namaskar'
  | 'shoulders-arms'
  | 'stomach-core'
  | 'back'
  | 'hips-legs'
  | 'cooldown';

export type TopLevelFormulaGroup = 'mindfulness' | 'surya' | 'workout' | 'cooldown';

export type RoutineTimeOfDay = 'morning' | 'evening';

export interface SuryaPose {
  position: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
  sanskritName: string;
  englishName: string;
  breathCue: 'Inhale' | 'Exhale' | 'Normal Breath';
  breathDetail: string;
  shortExplanation: string;
  shortInstruction: string;
  imageUrl: string;
  guidedSecondsPerRound: number;
  trainerId: string;
  postureCues: string[];
  commonMistakes: string[];
  beginnerModification: string;
  safeTransition: string;
  safetyNote: string;
  usefulAngles: CameraAngleId[];
  cameras: CameraMap;
}

export interface PranayamaMeditationPhase {
  id: 'pranayama' | 'meditation';
  title: string;
  durationSeconds: number;
  startOffsetSeconds: number;
  endOffsetSeconds: number;
  trainerId: string;
  audioRecordingUrl: string | null;
  inhaleSeconds: number;
  exhaleSeconds: number;
  holdSeconds: number;
  stepByStep: string[];
  safetyGuidance: string[];
  cameras: CameraMap;
  usefulAngles: CameraAngleId[];
}

export interface ExerciseItem {
  id: string;
  name: string;
  category: Exclude<SectionCategory, 'surya-namaskar'>;
  durationSeconds: number;
  prescription: string;
  trainerId: string;
  summary: string;
  correctForm: string[];
  commonMistakes: string[];
  beginnerModification: string;
  safetyInformation: string;
  usefulAngles: CameraAngleId[];
  cameras: CameraMap;
}

export interface SessionSection {
  id: string;
  category: SectionCategory;
  group: TopLevelFormulaGroup;
  title: string;
  subtitle: string;
  startTimeSeconds: number;
  endTimeSeconds: number;
  durationSeconds: number;
  mandatory: boolean;
  trainerId: string;
  exercises: ExerciseItem[];
  usefulAngles: CameraAngleId[];
  cameras: CameraMap;
}

export type DayId =
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday';

export interface WeeklyDayProgram {
  dayId: DayId;
  dayNumber: number;
  dayLabel: string;
  shortLabel: string;
  theme: string;
  focusSummary: string;
  totalDurationSeconds: 1200;
  sections: SessionSection[];
}

export type SectionCompletionStatus = 'pending' | 'completed' | 'skipped';

export interface TodayCompletionState {
  date: string;
  dayId: DayId;
  pranayamaCompleted: boolean;
  meditationCompleted: boolean;
  suryaNamaskarCompleted: boolean;
  shouldersArmsCompleted: boolean;
  stomachCoreCompleted: boolean;
  backCompleted: boolean;
  hipsLegsCompleted: boolean;
  cooldownCompleted: boolean;
  sectionStatuses: Record<SectionCategory, SectionCompletionStatus>;
}

export interface SessionHistoryEntry {
  id: string;
  completedAtIso: string;
  date: string;
  dayId: DayId;
  completedFullSession: boolean;
  completedMinutes: number;
  pranayamaMinutes: number;
  meditationMinutes: number;
  suryaNamaskarMinutes: number;
  fullBodyWorkoutMinutes: number;
  cooldownMinutes: number;
  skippedSections: SectionCategory[];
}

export interface ProgressStore {
  version: 1;
  meditationMinutes: number;
  pranayamaMinutes: number;
  suryaNamaskarMinutes: number;
  fullBodyWorkoutMinutes: number;
  shouldersArmsMinutes: number;
  stomachCoreMinutes: number;
  backMinutes: number;
  hipsLegsMinutes: number;
  cooldownMinutes: number;
  totalCompletedDailySessions: number;
  completedDates: string[];
  today: TodayCompletionState;
  sessionHistory: SessionHistoryEntry[];
}
