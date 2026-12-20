import type { CameraAngleId, CameraAngleMeta, CameraMap, TrainerProfile } from '../types/routine';

export const CAMERA_ANGLES: CameraAngleMeta[] = [
  {
    id: 'front',
    label: 'Front Camera',
    shortLabel: 'Front',
    purpose: 'Shows symmetrical alignment, knee tracking, shoulder level, and breathing posture.',
  },
  {
    id: 'side',
    label: 'Side Camera',
    shortLabel: 'Side',
    purpose: 'Shows spinal alignment, forward fold depth, plank angle, and back extension.',
  },
  {
    id: 'rear',
    label: 'Rear Camera',
    shortLabel: 'Rear',
    purpose: 'Shows scapular engagement, heel alignment, hip stability, and shoulder symmetry where useful.',
  },
  {
    id: 'angle45',
    label: '45-Degree Camera',
    shortLabel: '45° Angle',
    purpose: 'Combines depth and width perspective for transitions, lunges, and limb placement.',
  },
  {
    id: 'closeup',
    label: 'Close-Up Camera',
    shortLabel: 'Close-Up',
    purpose: 'Highlights hand placement, finger spread, foot grip, neck posture, and gentle breathing cues where useful.',
  },
];

export const EMPTY_CAMERA_MAP: CameraMap = {
  front: null,
  side: null,
  rear: null,
  angle45: null,
  closeup: null,
};

export function createCameraMap(overrides?: Partial<Record<CameraAngleId, string | null>>): CameraMap {
  return {
    ...EMPTY_CAMERA_MAP,
    ...overrides,
  };
}

export const MALE_TRAINERS: Record<string, TrainerProfile> = {
  arjun: {
    id: 'arjun',
    name: 'Coach Arjun Rao',
    role: 'Pranayama, Meditation & Surya Namaskar Instructor',
    specialty: 'Traditional Breathwork & Safe Classical Surya Namaskar',
    experienceYears: 11,
    credentials: [
      'Certified Hatha & Ashtanga Yoga Instructor (RYT-500)',
      'Pranayama & Breath Regulation Specialist',
      'Beginner Joint-Safe Mobility Educator',
    ],
    bio: 'Leads every DAILY 20 session through the opening 5-minute Pranayama and Meditation practice followed by the mandatory 5-minute 12-pose Surya Namaskar flow.',
    voiceGuidanceStyle: 'Calm, steady, unhurried male voice pacing without forceful cues or breath holds.',
    cameraSetupNote: 'Recorded across synchronized Front, Side, 45°, Rear, and Close-Up angles with zero animated or 3D stand-ins.',
    portraitUrl: null,
  },
  vikram: {
    id: 'vikram',
    name: 'Coach Vikram Malhotra',
    role: 'Full-Body Functional Strength Instructor',
    specialty: 'Bodyweight Posture, Core Control & Joint-Friendly Strength',
    experienceYears: 9,
    credentials: [
      'NSCA Certified Functional Strength Coach',
      'Corrective Posture & Spine Stability Specialist',
      '8-Minute Bodyweight Conditioning Architect',
    ],
    bio: 'Coaches the 8-minute daily Full-body Workout across all four mandatory areas: Shoulders & Arms, Stomach & Core, Back, and Hips & Legs.',
    voiceGuidanceStyle: 'Clear, reassuring male instructor cues emphasizing form, tempo, and beginner modifications.',
    cameraSetupNote: 'Synchronized multi-angle studio setup showing spine neutrality, shoulder mechanics, and hip hinge depth.',
    portraitUrl: null,
  },
  kabir: {
    id: 'kabir',
    name: 'Coach Kabir Sen',
    role: 'Mobility, Alignment & Cooldown Specialist',
    specialty: 'Gentle Decompression & Parasympathetic Recovery',
    experienceYears: 8,
    credentials: [
      'Certified Mobility & Recovery Coach',
      'Mindful Breath & Relaxation Educator',
      'Beginner Flexibility & Alignment Advisor',
    ],
    bio: 'Guides the closing 2-minute whole-body Cooldown and co-teaches beginner modifications across hip, back, and shoulder mobility blocks.',
    voiceGuidanceStyle: 'Grounded, soothing male voice designed to lower heart rate and release daily tension.',
    cameraSetupNote: 'Multi-angle studio captures front symmetry, side elongation, and close-up breathing release.',
    portraitUrl: null,
  },
};

export const TRAINER_LIST: TrainerProfile[] = Object.values(MALE_TRAINERS);
