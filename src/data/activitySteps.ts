import type { SectionCategory } from '../types/routine';

export interface ExerciseSlideStep {
  id: string;
  stepNumber: number;
  stage:
    | 'Starting Position'
    | 'Performing Movement'
    | 'Completing Movement'
    | 'Returning Position';
  stageLabel: string;
  /** Verified real-human photograph stored under public/images/exercises/<activity>/<exercise>/ */
  imageUrl: string;
  alt: string;
  instruction: string;
  durationSeconds: number;
}

export interface ExerciseSequence {
  id: string;
  name: string;
  durationSeconds: number;
  steps: ExerciseSlideStep[];
}

export interface ActiveExerciseMoment {
  exercise: ExerciseSequence;
  exerciseIndex: number;
  totalExercises: number;
  step: ExerciseSlideStep;
  stepIndex: number;
  totalSteps: number;
  elapsedInStepSeconds: number;
  stepDurationSeconds: number;
}

/**
 * Complete real-human exercise image manifest for Activities 3–7.
 *
 * - Every activity sums strictly to 120 seconds (2 minutes).
 * - Every single step points to a real, visually inspected JPEG photograph stored
 *   under public/images/exercises/<activity>/<exercise>/step-N.jpg.
 * - Zero duplicate image URLs across any exercise or step.
 * - Zero placeholder or "IMAGE PENDING" states.
 */
export const ACTIVITY_EXERCISES: Partial<Record<SectionCategory, ExerciseSequence[]>> = {
  // === ACTIVITY 3: SHOULDERS & ARMS (EXACTLY 120s = 4 × 30s) ===
  'shoulders-arms': [
    {
      id: 'arm-circles',
      name: 'Arm Circles',
      durationSeconds: 30,
      steps: [
        {
          id: 'arm-circles-1',
          stepNumber: 1,
          stage: 'Starting Position',
          stageLabel: 'Start Tall',
          imageUrl: '/images/exercises/shoulders-arms/arm-circles/step-1.jpg',
          alt: 'Trainer standing upright with feet hip-width apart and arms relaxed at sides',
          instruction: 'Stand tall with feet hip-width apart and arms relaxed at your sides.',
          durationSeconds: 10,
        },
        {
          id: 'arm-circles-2',
          stepNumber: 2,
          stage: 'Performing Movement',
          stageLabel: 'Extend Arms',
          imageUrl: '/images/exercises/shoulders-arms/arm-circles/step-2.jpg',
          alt: 'Trainer extending both arms straight sideways at shoulder height',
          instruction: 'Raise both arms straight out to shoulder height with palms facing down.',
          durationSeconds: 10,
        },
        {
          id: 'arm-circles-3',
          stepNumber: 3,
          stage: 'Completing Movement',
          stageLabel: 'Circle Smoothly',
          imageUrl: '/images/exercises/shoulders-arms/arm-circles/step-3.jpg',
          alt: 'Trainer lifting arms slightly higher while circling forward and backward',
          instruction: 'Draw smooth, controlled circles forward, then reverse direction.',
          durationSeconds: 10,
        },
      ],
    },
    {
      id: 'standing-arm-raises',
      name: 'Standing Arm Raises',
      durationSeconds: 30,
      steps: [
        {
          id: 'standing-arm-raises-1',
          stepNumber: 1,
          stage: 'Starting Position',
          stageLabel: 'Lift Smoothly',
          imageUrl: '/images/exercises/shoulders-arms/standing-arm-raises/step-1.jpg',
          alt: 'Trainer raising both arms smoothly upward with open palms',
          instruction: 'Inhale and sweep both straight arms upward with relaxed shoulders.',
          durationSeconds: 10,
        },
        {
          id: 'standing-arm-raises-2',
          stepNumber: 2,
          stage: 'Performing Movement',
          stageLabel: 'Reach Overhead',
          imageUrl: '/images/exercises/shoulders-arms/standing-arm-raises/step-2.jpg',
          alt: 'Trainer standing upright holding both arms straight overhead',
          instruction: 'Reach straight overhead without arching your lower back.',
          durationSeconds: 10,
        },
        {
          id: 'standing-arm-raises-3',
          stepNumber: 3,
          stage: 'Returning Position',
          stageLabel: 'Stretch & Lower',
          imageUrl: '/images/exercises/shoulders-arms/standing-arm-raises/step-3.jpg',
          alt: 'Trainer lengthening hands overhead before lowering arms slowly',
          instruction: 'Pause softly at the top, then exhale and lower arms with control.',
          durationSeconds: 10,
        },
      ],
    },
    {
      id: 'shoulder-mobility',
      name: 'Shoulder Mobility',
      durationSeconds: 30,
      steps: [
        {
          id: 'shoulder-mobility-1',
          stepNumber: 1,
          stage: 'Starting Position',
          stageLabel: 'Relaxed Start',
          imageUrl: '/images/exercises/shoulders-arms/shoulder-mobility/step-1.jpg',
          alt: 'Trainer standing upright with arms relaxed at sides before shoulder rolls',
          instruction: 'Stand tall, unclench your jaw, and let both arms hang loosely.',
          durationSeconds: 10,
        },
        {
          id: 'shoulder-mobility-2',
          stepNumber: 2,
          stage: 'Performing Movement',
          stageLabel: 'Lift Shoulders',
          imageUrl: '/images/exercises/shoulders-arms/shoulder-mobility/step-2.jpg',
          alt: 'Trainer elevating both shoulders upward in a smooth roll',
          instruction: 'Lift both shoulders gently upward and glide them softly backward.',
          durationSeconds: 10,
        },
        {
          id: 'shoulder-mobility-3',
          stepNumber: 3,
          stage: 'Completing Movement',
          stageLabel: 'Open Wide',
          imageUrl: '/images/exercises/shoulders-arms/shoulder-mobility/step-3.jpg',
          alt: 'Trainer placing fingertips on shoulders and opening elbows wide',
          instruction: 'Touch fingertips to shoulders and draw slow, wide circles to open your chest.',
          durationSeconds: 10,
        },
      ],
    },
    {
      id: 'wall-push-ups',
      name: 'Wall Push-Ups',
      durationSeconds: 30,
      steps: [
        {
          id: 'wall-push-ups-1',
          stepNumber: 1,
          stage: 'Starting Position',
          stageLabel: 'Palms on Wall',
          imageUrl: '/images/exercises/shoulders-arms/wall-push-ups/step-1.jpg',
          alt: 'Trainer facing wall with straight arms and palms flat at shoulder height',
          instruction: 'Place palms flat on the wall slightly wider than your shoulders.',
          durationSeconds: 10,
        },
        {
          id: 'wall-push-ups-2',
          stepNumber: 2,
          stage: 'Performing Movement',
          stageLabel: 'Lower Chest',
          imageUrl: '/images/exercises/shoulders-arms/wall-push-ups/step-2.jpg',
          alt: 'Trainer bending elbows slowly to bring chest toward the wall in one straight line',
          instruction: 'Bend elbows slowly to lower your chest while keeping your body straight.',
          durationSeconds: 10,
        },
        {
          id: 'wall-push-ups-3',
          stepNumber: 3,
          stage: 'Returning Position',
          stageLabel: 'Press Back',
          imageUrl: '/images/exercises/shoulders-arms/wall-push-ups/step-3.jpg',
          alt: 'Trainer pressing evenly through both hands back to straight arms (incline/wall push-up)',
          instruction: 'Press evenly through both palms back to straight arms without rushing.',
          durationSeconds: 10,
        },
      ],
    },
  ],

  // === ACTIVITY 4: STOMACH & CORE (EXACTLY 120s = 3 × 40s) ===
  'stomach-core': [
    {
      id: 'cross-body-crunches',
      name: 'Cross-Body Crunches',
      durationSeconds: 40,
      steps: [
        {
          id: 'cross-body-crunches-1',
          stepNumber: 1,
          stage: 'Starting Position',
          stageLabel: 'Setup on Mat',
          imageUrl: '/images/exercises/stomach-core/cross-body-crunches/step-1.jpg',
          alt: 'Trainer lying on mat with knees bent and fingertips lightly behind head',
          instruction: 'Lie on your back with knees bent and fingertips lightly behind your head.',
          durationSeconds: 14,
        },
        {
          id: 'cross-body-crunches-2',
          stepNumber: 2,
          stage: 'Performing Movement',
          stageLabel: 'Right Twist',
          imageUrl: '/images/exercises/stomach-core/cross-body-crunches/step-2.jpg',
          alt: 'Trainer gently drawing opposite elbow toward lifted right knee',
          instruction: 'Exhale and guide one elbow gently toward the opposite bent knee.',
          durationSeconds: 13,
        },
        {
          id: 'cross-body-crunches-3',
          stepNumber: 3,
          stage: 'Completing Movement',
          stageLabel: 'Switch Sides',
          imageUrl: '/images/exercises/stomach-core/cross-body-crunches/step-3.jpg',
          alt: 'Trainer twisting smoothly toward the opposite knee on the other side',
          instruction: 'Pause softly, then switch smoothly to draw the other elbow toward knee.',
          durationSeconds: 13,
        },
      ],
    },
    {
      id: 'dead-bug',
      name: 'Dead Bug',
      durationSeconds: 40,
      steps: [
        {
          id: 'dead-bug-1',
          stepNumber: 1,
          stage: 'Starting Position',
          stageLabel: 'Tabletop Start',
          imageUrl: '/images/exercises/stomach-core/dead-bug/step-1.jpg',
          alt: 'Trainer lying supine with both arms raised straight up and knees bent at 90 degrees',
          instruction: 'Press lower back gently to the mat with arms straight up and knees at 90°.',
          durationSeconds: 10,
        },
        {
          id: 'dead-bug-2',
          stepNumber: 2,
          stage: 'Performing Movement',
          stageLabel: 'Extend One Leg',
          imageUrl: '/images/exercises/stomach-core/dead-bug/step-2.jpg',
          alt: 'Trainer extending one leg straight out low while keeping arms vertical',
          instruction: 'Slowly extend one leg forward while keeping your lower back flat.',
          durationSeconds: 10,
        },
        {
          id: 'dead-bug-3',
          stepNumber: 3,
          stage: 'Completing Movement',
          stageLabel: 'Opposite Reach',
          imageUrl: '/images/exercises/stomach-core/dead-bug/step-3.jpg',
          alt: 'Trainer extending opposite arm overhead and opposite leg straight out on mat',
          instruction: 'Reach opposite arm overhead and opposite leg straight out slowly.',
          durationSeconds: 10,
        },
        {
          id: 'dead-bug-4',
          stepNumber: 4,
          stage: 'Returning Position',
          stageLabel: 'Switch Sides',
          imageUrl: '/images/exercises/stomach-core/dead-bug/step-4.jpg',
          alt: 'Trainer alternating opposite arm and leg extension from alternate angle',
          instruction: 'Return calmly to center and switch opposite arm and leg with steady breath.',
          durationSeconds: 10,
        },
      ],
    },
    {
      id: 'beginner-core',
      name: 'Beginner Core Heel Taps',
      durationSeconds: 40,
      steps: [
        {
          id: 'beginner-core-1',
          stepNumber: 1,
          stage: 'Starting Position',
          stageLabel: 'Gentle Brace',
          imageUrl: '/images/exercises/stomach-core/beginner-core/step-1.jpg',
          alt: 'Trainer lifting head and shoulders slightly on mat to engage beginner core',
          instruction: 'Lift shoulders slightly off the mat while keeping your neck relaxed.',
          durationSeconds: 14,
        },
        {
          id: 'beginner-core-2',
          stepNumber: 2,
          stage: 'Performing Movement',
          stageLabel: 'Right Heel Tap',
          imageUrl: '/images/exercises/stomach-core/beginner-core/step-2.jpg',
          alt: 'Trainer reaching right fingertips gently toward right heel on mat',
          instruction: 'Slide your torso lightly right to tap near your right heel.',
          durationSeconds: 13,
        },
        {
          id: 'beginner-core-3',
          stepNumber: 3,
          stage: 'Returning Position',
          stageLabel: 'Left Heel Tap',
          imageUrl: '/images/exercises/stomach-core/beginner-core/step-3.jpg',
          alt: 'Trainer reaching left fingertips gently toward left heel on mat',
          instruction: 'Glide smoothly left to tap your left heel, breathing steadily.',
          durationSeconds: 13,
        },
      ],
    },
  ],

  // === ACTIVITY 5: BACK (EXACTLY 120s = 3 × 40s) ===
  back: [
    {
      id: 'bird-dog',
      name: 'Bird Dog',
      durationSeconds: 40,
      steps: [
        {
          id: 'bird-dog-1',
          stepNumber: 1,
          stage: 'Performing Movement',
          stageLabel: 'Right Arm & Left Leg',
          imageUrl: '/images/exercises/back/bird-dog/step-1.jpg',
          alt: 'Trainer on hands and knees extending right arm forward and left leg straight back',
          instruction: 'From hands and knees, reach right arm forward and left leg back in one flat line.',
          durationSeconds: 20,
        },
        {
          id: 'bird-dog-2',
          stepNumber: 2,
          stage: 'Completing Movement',
          stageLabel: 'Switch Opposite Side',
          imageUrl: '/images/exercises/back/bird-dog/step-2.jpg',
          alt: 'Trainer on hands and knees extending left arm forward and right leg straight back',
          instruction: 'Lower softly, then extend left arm forward and right leg straight back.',
          durationSeconds: 20,
        },
      ],
    },
    {
      id: 'back-mobility',
      name: 'Gentle Back Mobility',
      durationSeconds: 40,
      steps: [
        {
          id: 'back-mobility-1',
          stepNumber: 1,
          stage: 'Starting Position',
          stageLabel: 'All Fours Start',
          imageUrl: '/images/exercises/back/back-mobility/step-1.jpg',
          alt: 'Trainer positioned on hands and knees with neutral spine looking down',
          instruction: 'Begin on hands and knees with wrists under shoulders and spine long.',
          durationSeconds: 20,
        },
        {
          id: 'back-mobility-2',
          stepNumber: 2,
          stage: 'Performing Movement',
          stageLabel: 'Gentle Cat Arch',
          imageUrl: '/images/exercises/back/back-mobility/step-2.jpg',
          alt: 'Trainer gently rounding upper back upward in a calm cat stretch',
          instruction: 'Exhale and round your spine gently upward to release back tightness.',
          durationSeconds: 20,
        },
      ],
    },
    {
      id: 'back-strength',
      name: 'Beginner Back Strengthening',
      durationSeconds: 40,
      steps: [
        {
          id: 'back-strength-1',
          stepNumber: 1,
          stage: 'Starting Position',
          stageLabel: 'Prone Setup',
          imageUrl: '/images/exercises/back/back-strength/step-1.jpg',
          alt: 'Trainer lying face down on mat with arms and legs extended softly',
          instruction: 'Lie face down comfortably with arms extended ahead and neck neutral.',
          durationSeconds: 20,
        },
        {
          id: 'back-strength-2',
          stepNumber: 2,
          stage: 'Performing Movement',
          stageLabel: 'Gentle Lift',
          imageUrl: '/images/exercises/back/back-strength/step-2.jpg',
          alt: 'Trainer lifting arms, chest, and legs slightly in a gentle Superman back extension',
          instruction: 'Inhale and lift chest, arms, and legs slightly without straining your neck.',
          durationSeconds: 20,
        },
      ],
    },
  ],

  // === ACTIVITY 6: HIPS & LEGS (EXACTLY 120s = 4 × 30s) ===
  'hips-legs': [
    {
      id: 'hip-circles',
      name: 'Hip Circles',
      durationSeconds: 30,
      steps: [
        {
          id: 'hip-circles-1',
          stepNumber: 1,
          stage: 'Starting Position',
          stageLabel: 'Hands on Hips',
          imageUrl: '/images/exercises/hips-legs/hip-circles/step-1.jpg',
          alt: 'Trainer standing tall with hands resting firmly on both hips',
          instruction: 'Stand hip-width apart with hands resting gently on your hips.',
          durationSeconds: 10,
        },
        {
          id: 'hip-circles-2',
          stepNumber: 2,
          stage: 'Performing Movement',
          stageLabel: 'Balance Ready',
          imageUrl: '/images/exercises/hips-legs/hip-circles/step-2.jpg',
          alt: 'Trainer standing upright side profile preparing for controlled hip circle lift',
          instruction: 'Engage your core softly and trace smooth circles through the hips.',
          durationSeconds: 10,
        },
        {
          id: 'hip-circles-3',
          stepNumber: 3,
          stage: 'Completing Movement',
          stageLabel: 'Open Hip Lift',
          imageUrl: '/images/exercises/hips-legs/hip-circles/step-3.jpg',
          alt: 'Trainer lifting knee up and out smoothly to open the hip joint',
          instruction: 'Lift each knee gently in a slow arc, then switch legs with balance.',
          durationSeconds: 10,
        },
      ],
    },
    {
      id: 'glute-bridges',
      name: 'Glute Bridges',
      durationSeconds: 30,
      steps: [
        {
          id: 'glute-bridges-1',
          stepNumber: 1,
          stage: 'Starting Position',
          stageLabel: 'Feet Flat Setup',
          imageUrl: '/images/exercises/hips-legs/glute-bridges/step-1.jpg',
          alt: 'Trainer lying on mat with knees bent and feet flat preparing to lift hips',
          instruction: 'Lie on your back with knees bent, feet flat, and arms by your sides.',
          durationSeconds: 8,
        },
        {
          id: 'glute-bridges-2',
          stepNumber: 2,
          stage: 'Performing Movement',
          stageLabel: 'Lift Hips',
          imageUrl: '/images/exercises/hips-legs/glute-bridges/step-2.jpg',
          alt: 'Trainer lifting hips straight up into a clean glute bridge line',
          instruction: 'Press through your heels to lift hips smoothly into a gentle bridge.',
          durationSeconds: 8,
        },
        {
          id: 'glute-bridges-3',
          stepNumber: 3,
          stage: 'Returning Position',
          stageLabel: 'Lower & Lengthen',
          imageUrl: '/images/exercises/hips-legs/glute-bridges/step-3.jpg',
          alt: 'Trainer resting hips back onto mat with arms extended overhead',
          instruction: 'Lower softly onto the mat and take one easy breath before lifting again.',
          durationSeconds: 7,
        },
        {
          id: 'glute-bridges-4',
          stepNumber: 4,
          stage: 'Completing Movement',
          stageLabel: 'Hold & Release',
          imageUrl: '/images/exercises/hips-legs/glute-bridges/step-4.jpg',
          alt: 'Trainer performing a second controlled glute bridge lift with extended arms',
          instruction: 'Squeeze gently at the top, hold briefly, and lower smoothly down.',
          durationSeconds: 7,
        },
      ],
    },
    {
      id: 'supported-squats',
      name: 'Supported Squats',
      durationSeconds: 30,
      steps: [
        {
          id: 'supported-squats-1',
          stepNumber: 1,
          stage: 'Starting Position',
          stageLabel: 'Stance Ready',
          imageUrl: '/images/exercises/hips-legs/supported-squats/step-1.jpg',
          alt: 'Trainer standing shoulder-width apart ready to lower into a squat',
          instruction: 'Stand shoulder-width apart with toes turned slightly outward.',
          durationSeconds: 10,
        },
        {
          id: 'supported-squats-2',
          stepNumber: 2,
          stage: 'Performing Movement',
          stageLabel: 'Lower Controlled',
          imageUrl: '/images/exercises/hips-legs/supported-squats/step-2.jpg',
          alt: 'Trainer squatting down cleanly keeping chest tall and knees over toes',
          instruction: 'Sit hips back and down comfortably, keeping knees aligned over toes.',
          durationSeconds: 10,
        },
        {
          id: 'supported-squats-3',
          stepNumber: 3,
          stage: 'Completing Movement',
          stageLabel: 'Arms Forward Balance',
          imageUrl: '/images/exercises/hips-legs/supported-squats/step-3.jpg',
          alt: 'Trainer holding controlled squat posture with arms extended forward for balance',
          instruction: 'Reach arms forward for balance and drive evenly through feet to rise.',
          durationSeconds: 10,
        },
      ],
    },
    {
      id: 'calf-raises',
      name: 'Calf Raises',
      durationSeconds: 30,
      steps: [
        {
          id: 'calf-raises-1',
          stepNumber: 1,
          stage: 'Starting Position',
          stageLabel: 'Heels Flat',
          imageUrl: '/images/exercises/hips-legs/calf-raises/step-1.jpg',
          alt: 'Trainer standing upright with both heels flat on floor (perform bodyweight without bar at home)',
          instruction: 'Stand tall with feet hip-width and heels flat (bodyweight only at home).',
          durationSeconds: 15,
        },
        {
          id: 'calf-raises-2',
          stepNumber: 2,
          stage: 'Performing Movement',
          stageLabel: 'Lift Heels High',
          imageUrl: '/images/exercises/hips-legs/calf-raises/step-2.jpg',
          alt: 'Trainer rising smoothly up onto the balls of both feet with heels lifted',
          instruction: 'Rise slowly onto the balls of both feet, pause, and lower smoothly.',
          durationSeconds: 15,
        },
      ],
    },
  ],

  // === ACTIVITY 7: COOLDOWN (EXACTLY 120s = 4 × 30s) ===
  cooldown: [
    {
      id: 'shoulder-stretch',
      name: 'Shoulder Stretch',
      durationSeconds: 30,
      steps: [
        {
          id: 'shoulder-stretch-1',
          stepNumber: 1,
          stage: 'Starting Position',
          stageLabel: 'Left Arm Across',
          imageUrl: '/images/exercises/cooldown/shoulder-stretch/step-1.jpg',
          alt: 'Trainer seated cross-legged pulling left arm softly across chest',
          instruction: 'Draw your left arm softly across your chest and breathe deeply.',
          durationSeconds: 10,
        },
        {
          id: 'shoulder-stretch-2',
          stepNumber: 2,
          stage: 'Performing Movement',
          stageLabel: 'Right Arm Across',
          imageUrl: '/images/exercises/cooldown/shoulder-stretch/step-2.jpg',
          alt: 'Trainer standing calmly drawing opposite arm across chest for shoulder stretch',
          instruction: 'Switch arms and draw your right arm softly across your chest.',
          durationSeconds: 10,
        },
        {
          id: 'shoulder-stretch-3',
          stepNumber: 3,
          stage: 'Completing Movement',
          stageLabel: 'Chest Opener',
          imageUrl: '/images/exercises/cooldown/shoulder-stretch/step-3.jpg',
          alt: 'Trainer resting hands behind lower back opening elbows and chest gently',
          instruction: 'Place hands behind your lower back and draw elbows gently inward.',
          durationSeconds: 10,
        },
      ],
    },
    {
      id: 'hip-stretch',
      name: 'Hip Stretch',
      durationSeconds: 30,
      steps: [
        {
          id: 'hip-stretch-1',
          stepNumber: 1,
          stage: 'Starting Position',
          stageLabel: 'Kneeling Hip Release',
          imageUrl: '/images/exercises/cooldown/hip-stretch/step-1.jpg',
          alt: 'Trainer in a gentle kneeling lunge stretching front hip flexor',
          instruction: 'Ease gently into a half-kneeling stance to soften the front hip.',
          durationSeconds: 10,
        },
        {
          id: 'hip-stretch-2',
          stepNumber: 2,
          stage: 'Performing Movement',
          stageLabel: 'Figure-4 Stretch',
          imageUrl: '/images/exercises/cooldown/hip-stretch/step-2.jpg',
          alt: 'Trainer lying on mat crossing ankle over opposite knee for gentle hip stretch',
          instruction: 'Cross one ankle softly over the opposite knee to open outer hips.',
          durationSeconds: 10,
        },
        {
          id: 'hip-stretch-3',
          stepNumber: 3,
          stage: 'Returning Position',
          stageLabel: 'Knee to Chest',
          imageUrl: '/images/exercises/cooldown/hip-stretch/step-3.jpg',
          alt: 'Trainer lying supine drawing one knee gently toward chest',
          instruction: 'Hug one knee softly toward your chest, then gently switch sides.',
          durationSeconds: 10,
        },
      ],
    },
    {
      id: 'leg-stretch',
      name: 'Leg Stretch',
      durationSeconds: 30,
      steps: [
        {
          id: 'leg-stretch-1',
          stepNumber: 1,
          stage: 'Starting Position',
          stageLabel: 'Forward Fold',
          imageUrl: '/images/exercises/cooldown/leg-stretch/step-1.jpg',
          alt: 'Trainer folding forward gently with soft knees to stretch hamstrings',
          instruction: 'Fold forward gently over soft knees without forcing toward toes.',
          durationSeconds: 10,
        },
        {
          id: 'leg-stretch-2',
          stepNumber: 2,
          stage: 'Performing Movement',
          stageLabel: 'Hamstring Release',
          imageUrl: '/images/exercises/cooldown/leg-stretch/step-2.jpg',
          alt: 'Trainer lying supine extending one leg upward for calm hamstring stretch',
          instruction: 'Lie back and gently lengthen one leg skyward, breathing calmly.',
          durationSeconds: 10,
        },
        {
          id: 'leg-stretch-3',
          stepNumber: 3,
          stage: 'Completing Movement',
          stageLabel: 'Wall Calf Stretch',
          imageUrl: '/images/exercises/cooldown/leg-stretch/step-3.jpg',
          alt: 'Trainer pressing palms against wall with back heel grounded for calf stretch',
          instruction: 'Lean lightly against a wall and press back heel softly to the floor.',
          durationSeconds: 10,
        },
      ],
    },
    {
      id: 'relaxation',
      name: 'Relaxation Posture',
      durationSeconds: 30,
      steps: [
        {
          id: 'relaxation-1',
          stepNumber: 1,
          stage: 'Starting Position',
          stageLabel: 'Seated Unwind',
          imageUrl: '/images/exercises/cooldown/relaxation/step-1.jpg',
          alt: 'Trainer sitting calmly with rounded relaxed spine releasing tension',
          instruction: 'Soften your shoulders and upper back with slow, gentle exhales.',
          durationSeconds: 15,
        },
        {
          id: 'relaxation-2',
          stepNumber: 2,
          stage: 'Completing Movement',
          stageLabel: "Child's Pose Rest",
          imageUrl: '/images/exercises/cooldown/relaxation/step-2.jpg',
          alt: 'Trainer resting peacefully in Child Pose on mat finishing the cooldown',
          instruction: "Rest softly in Child's Pose and enjoy three slow, natural breaths.",
          durationSeconds: 15,
        },
      ],
    },
  ],
};

export function getActiveExerciseMoment(
  category: SectionCategory,
  elapsedInSectionSeconds: number
): ActiveExerciseMoment | null {
  const exercises = ACTIVITY_EXERCISES[category];
  if (!exercises || exercises.length === 0) return null;

  let exAcc = 0;
  for (let exIdx = 0; exIdx < exercises.length; exIdx++) {
    const exercise = exercises[exIdx];
    const exEnd = exAcc + exercise.durationSeconds;
    const isLastExercise = exIdx === exercises.length - 1;

    if (elapsedInSectionSeconds < exEnd || isLastExercise) {
      const elapsedInExercise = Math.max(
        0,
        Math.min(exercise.durationSeconds - 1, elapsedInSectionSeconds - exAcc)
      );

      let stepAcc = 0;
      for (let stIdx = 0; stIdx < exercise.steps.length; stIdx++) {
        const step = exercise.steps[stIdx];
        const stepEnd = stepAcc + step.durationSeconds;
        const isLastStep = stIdx === exercise.steps.length - 1;

        if (elapsedInExercise < stepEnd || isLastStep) {
          return {
            exercise,
            exerciseIndex: exIdx,
            totalExercises: exercises.length,
            step,
            stepIndex: stIdx,
            totalSteps: exercise.steps.length,
            elapsedInStepSeconds: Math.max(0, elapsedInExercise - stepAcc),
            stepDurationSeconds: step.durationSeconds,
          };
        }
        stepAcc = stepEnd;
      }
    }
    exAcc = exEnd;
  }

  const lastEx = exercises[exercises.length - 1];
  const lastStep = lastEx.steps[lastEx.steps.length - 1];
  return {
    exercise: lastEx,
    exerciseIndex: exercises.length - 1,
    totalExercises: exercises.length,
    step: lastStep,
    stepIndex: lastEx.steps.length - 1,
    totalSteps: lastEx.steps.length,
    elapsedInStepSeconds: lastStep.durationSeconds,
    stepDurationSeconds: lastStep.durationSeconds,
  };
}

/** Counts exercises, steps, and duplicate image URLs across Activities 3–7. */
export function getExerciseAssetSummary(): {
  totalExercises: number;
  totalSteps: number;
  uniqueImages: number;
  duplicateUrls: string[];
} {
  const seen = new Map<string, number>();
  let totalExercises = 0;
  let totalSteps = 0;

  for (const list of Object.values(ACTIVITY_EXERCISES)) {
    if (!list) continue;
    for (const ex of list) {
      totalExercises += 1;
      for (const step of ex.steps) {
        totalSteps += 1;
        seen.set(step.imageUrl, (seen.get(step.imageUrl) ?? 0) + 1);
      }
    }
  }

  const duplicateUrls = [...seen.entries()]
    .filter(([, count]) => count > 1)
    .map(([url]) => url);

  return {
    totalExercises,
    totalSteps,
    uniqueImages: seen.size,
    duplicateUrls,
  };
}
