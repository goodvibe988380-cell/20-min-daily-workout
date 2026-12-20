import type { SuryaPose } from '../types/routine';
import { createCameraMap } from './trainers';

export const SURYA_NAMASKAR_DURATION_SECONDS = 300;
export const SURYA_NAMASKAR_ROUNDS = 5;

export const SURYA_NAMASKAR_SAFETY_PRINCIPLES: string[] = [
  'Never force any stretch, backbend, or forward fold into pain or sharp joint compression.',
  'Never hold painful positions—use the beginner modification, pause, or stop anytime.',
  'Move smoothly with your breath rather than rushing between postures.',
  'Bend your knees generously in forward folds and lower your knees in planks whenever your lower back asks for support.',
];

export const SURYA_NAMASKAR_POSES: SuryaPose[] = [
  {
    position: 1,
    sanskritName: 'Pranamasana',
    englishName: 'Prayer Pose',
    breathCue: 'Normal Breath',
    breathDetail: 'Inhale gently, then exhale completely as palms meet at your heart center.',
    shortExplanation: 'Grounds your posture upright in balanced stillness before beginning the 12-pose Sun Salutation cycle.',
    shortInstruction: 'Stand tall with palms together at your chest and breathe normally.',
    imageUrl: '/images/surya/pose-1.jpg',
    guidedSecondsPerRound: 4,
    trainerId: 'arjun',
    postureCues: [
      'Stand upright at the front of your mat with feet together or hip-width apart for balance.',
      'Distribute body weight evenly across heels, big toe mounds, and outer edges of both feet.',
      'Bring palms together softly in Anjali Mudra at the center of the chest while relaxing shoulders down.',
    ],
    commonMistakes: [
      'Locking the knees rigidly or hyperextending the lower back.',
      'Hunching shoulders upward toward the ears.',
      'Clenching fingers or pressing palms forcefully together.',
    ],
    beginnerModification: 'Stand with feet comfortably hip-width apart if feet together feels unsteady.',
    safeTransition: 'Maintain a calm gaze forward and soften your jaw before sweeping arms upward into Position 2.',
    safetyNote: 'Keep knees unlocked (micro-soft) so your pelvis stays neutral.',
    usefulAngles: ['front', 'side', 'angle45', 'closeup'],
    cameras: createCameraMap(),
  },
  {
    position: 2,
    sanskritName: 'Hasta Uttanasana',
    englishName: 'Raised Arms Pose',
    breathCue: 'Inhale',
    breathDetail: 'Inhale slowly as both arms sweep forward and overhead with chest lifting.',
    shortExplanation: 'Lengthens the front body, opens the chest and shoulders, and prepares the spine for folding.',
    shortInstruction: 'Inhale deeply and stretch both arms gently overhead.',
    imageUrl: '/images/surya/pose-2.jpg',
    guidedSecondsPerRound: 5,
    trainerId: 'arjun',
    postureCues: [
      'Sweep arms up alongside your ears, palms facing each other or lightly touching.',
      'Lift upward through the sternum and lengthen the ribcage rather than collapsing into the lower back.',
      'Keep ears aligned between upper arms with neck comfortable.',
    ],
    commonMistakes: [
      'Throwing the head back sharply and compressing the cervical spine.',
      'Dumping weight into the lower lumbar spine instead of lifting the upper chest.',
      'Shrugging shoulders tightly into the neck.',
    ],
    beginnerModification: 'Keep arms upright without arching backward; look straight ahead instead of tilting your head up.',
    safeTransition: 'Initiate the next movement from your hip crease with knees soft as you fold into Position 3.',
    safetyNote: 'Avoid deep backward bending if you feel any lower-back pinching or dizziness.',
    usefulAngles: ['side', 'front', 'angle45', 'rear'],
    cameras: createCameraMap(),
  },
  {
    position: 3,
    sanskritName: 'Padahastasana',
    englishName: 'Standing Forward Bend',
    breathCue: 'Exhale',
    breathDetail: 'Exhale steadily while hinging from the hips to fold forward gently.',
    shortExplanation: 'Stretches the hamstrings, calves, and posterior spine while calming the nervous system.',
    shortInstruction: 'Exhale and fold forward from the hips with soft knees.',
    imageUrl: '/images/surya/pose-3.jpg',
    guidedSecondsPerRound: 5,
    trainerId: 'arjun',
    postureCues: [
      'Hinge at the hip creases with a long spine rather than rounding the mid-back first.',
      'Rest fingertips on shins, yoga blocks, or the floor beside your feet.',
      'Let the crown of the head release downward without pulling on the neck.',
    ],
    commonMistakes: [
      'Rounding the lower back while forcing straight legs to touch the floor.',
      'Holding tension in the neck by staring forward at the wall.',
      'Bouncing forcefully into the hamstrings.',
    ],
    beginnerModification: 'Bend both knees generously so your torso rests lightly toward your thighs and hands reach shins or blocks.',
    safeTransition: 'Plant palms or fingertips securely beside your feet before stepping one leg back smoothly into Position 4.',
    safetyNote: 'Never lock knees or force fingertips to the floor; knee bend protects hamstrings and spine.',
    usefulAngles: ['side', 'angle45', 'front', 'rear'],
    cameras: createCameraMap(),
  },
  {
    position: 4,
    sanskritName: 'Ashwa Sanchalanasana',
    englishName: 'Equestrian Pose (Low Lunge)',
    breathCue: 'Inhale',
    breathDetail: 'Inhale deeply as you step the right leg back and lift your chest forward.',
    shortExplanation: 'Opens the front hip flexors and strengthens the front thigh while broadening the collarbones.',
    shortInstruction: 'Inhale, step your right leg back, and lift your chest.',
    imageUrl: '/images/surya/pose-4.jpg',
    guidedSecondsPerRound: 6,
    trainerId: 'arjun',
    postureCues: [
      'Step the right leg straight back and gently lower the back knee onto the mat.',
      'Stack the front knee directly over the front ankle—not past the toes.',
      'Press fingertips lightly into the floor or blocks and open the chest forward.',
    ],
    commonMistakes: [
      'Allowing the front knee to drift far ahead of the front ankle.',
      'Collapsing chest onto the front thigh with rounded shoulders.',
      'Forcing the hips downward despite knee discomfort.',
    ],
    beginnerModification: 'Place a folded towel under the back knee and rest hands on two elevated blocks or a sturdy chair.',
    safeTransition: 'Press palms flat onto the mat and draw the front foot smoothly backward to meet the back foot in Position 5.',
    safetyNote: 'Pad the back knee anytime it feels sensitive; never push into sharp groin or knee pain.',
    usefulAngles: ['side', 'angle45', 'front', 'closeup'],
    cameras: createCameraMap(),
  },
  {
    position: 5,
    sanskritName: 'Dandasana',
    englishName: 'Stick Pose (Plank)',
    breathCue: 'Normal Breath',
    breathDetail: 'Exhale or take a controlled breath as you step back into one steady line.',
    shortExplanation: 'Engages deep core, shoulders, and upper back together in a single straight alignment.',
    shortInstruction: 'Step back into a steady straight plank with engaged core.',
    imageUrl: '/images/surya/pose-5.jpg',
    guidedSecondsPerRound: 5,
    trainerId: 'arjun',
    postureCues: [
      'Spread fingers wide with wrists aligned directly beneath shoulders.',
      'Draw the belly button gently toward the spine so hips stay level with shoulders.',
      'Press heels backward and lengthen from heels through the crown of the head.',
    ],
    commonMistakes: [
      'Letting the lower back and hips sag toward the mat.',
      'Pushing hips high upward like a peak.',
      'Holding the breath while bracing.',
    ],
    beginnerModification: 'Lower both knees cleanly to the mat for a supportive Half-Plank with straight torso alignment.',
    safeTransition: 'With knees resting on the mat, slowly bend elbows backward close to your ribs to enter Position 6.',
    safetyNote: 'Drop to knees immediately if wrists ache or lower back starts to sag.',
    usefulAngles: ['side', 'angle45', 'front', 'closeup'],
    cameras: createCameraMap(),
  },
  {
    position: 6,
    sanskritName: 'Ashtanga Namaskara',
    englishName: 'Eight-Limbed Salutation',
    breathCue: 'Exhale',
    breathDetail: 'Exhale smoothly as knees, chest, and chin lower lightly with control.',
    shortExplanation: 'Touches eight body points lightly to the mat while building tricep and upper-back control.',
    shortInstruction: 'Exhale and lower knees, chest, and chin softly down.',
    imageUrl: '/images/surya/pose-6.jpg',
    guidedSecondsPerRound: 5,
    trainerId: 'arjun',
    postureCues: [
      'Lower knees first, then guide your chest between your thumbs and rest chin or forehead lightly.',
      'Keep elbows tucked close beside the ribcage—avoid flaring elbows out wide.',
      'Allow hips to remain slightly lifted while breathing gently without strain.',
    ],
    commonMistakes: [
      'Flaring elbows wide outward, straining shoulder joints.',
      'Collapsing belly flat onto the mat before chest arrives.',
      'Cranking the chin harshly forward into neck compression.',
    ],
    beginnerModification: 'Lower all the way down smoothly onto your belly with forehead resting instead of balancing on the chin.',
    safeTransition: 'Untuck your toes, press tops of feet down, and glide forward softly into Position 7.',
    safetyNote: 'If neck feels compressed on your chin, rest your forehead comfortably on the mat instead.',
    usefulAngles: ['side', 'angle45', 'closeup', 'rear'],
    cameras: createCameraMap(),
  },
  {
    position: 7,
    sanskritName: 'Bhujangasana',
    englishName: 'Cobra Pose',
    breathCue: 'Inhale',
    breathDetail: 'Inhale gently to glide the chest forward and upward using upper-back muscles.',
    shortExplanation: 'Gently lifts the chest to strengthen spinal extensors and counteract hunched posture.',
    shortInstruction: 'Inhale and lift your chest gently with elbows close.',
    imageUrl: '/images/surya/pose-7.jpg',
    guidedSecondsPerRound: 5,
    trainerId: 'arjun',
    postureCues: [
      'Press tops of feet and pubic bone gently into the mat.',
      'Keep elbows slightly bent and hugging the waist while drawing shoulder blades down.',
      'Lift the chest only as high as feels spacious in the upper back.',
    ],
    commonMistakes: [
      'Straightening arms aggressively and jamming the lower back.',
      'Shrugging shoulders up around the ears.',
      'Clenching glutes rigidly or lifting feet off the floor.',
    ],
    beginnerModification: 'Practice Low Baby Cobra (lifting chest just 2–4 inches with light hands) or Sphinx Pose on forearms.',
    safeTransition: 'Tuck toes under, press into knees first if preferred, and lift hips back up into Position 8.',
    safetyNote: 'Stop lifting the moment you feel lower-back pressure; height is never the goal.',
    usefulAngles: ['side', 'angle45', 'front', 'rear', 'closeup'],
    cameras: createCameraMap(),
  },
  {
    position: 8,
    sanskritName: 'Parvatasana',
    englishName: 'Mountain Pose (Downward-Facing Dog)',
    breathCue: 'Exhale',
    breathDetail: 'Exhale steadily as hips lift upward and backward into an inverted V.',
    shortExplanation: 'Lengthens shoulders, spine, hamstrings, and calves together in an energized inverted V.',
    shortInstruction: 'Exhale and lift your hips high into an inverted V.',
    imageUrl: '/images/surya/pose-8.jpg',
    guidedSecondsPerRound: 6,
    trainerId: 'arjun',
    postureCues: [
      'Press firmly through palms and fingertips while lengthening the spine toward the ceiling.',
      'Allow heels to reach gently toward the mat without forcing them flat.',
      'Keep neck relaxed, gazing back between knees or ankles.',
    ],
    commonMistakes: [
      'Rounding the upper back to force heels flat on the floor.',
      'Dumping weight into the wrists without spreading fingers.',
      'Letting the head hang or tensioning the neck.',
    ],
    beginnerModification: 'Bend both knees slightly to prioritize a long, neutral spine; heels can remain lifted comfortably.',
    safeTransition: 'Look lightly forward between hands and step your right foot up (using a hand assist if helpful) into Position 9.',
    safetyNote: 'Transition through tabletop/hands-and-knees anytime you feel shoulder fatigue.',
    usefulAngles: ['side', 'rear', 'angle45', 'front'],
    cameras: createCameraMap(),
  },
  {
    position: 9,
    sanskritName: 'Ashwa Sanchalanasana',
    englishName: 'Equestrian Pose (Opposite Leg Forward)',
    breathCue: 'Inhale',
    breathDetail: 'Inhale smoothly as the right foot steps forward between the hands and chest opens.',
    shortExplanation: 'Balances the cycle by stepping the opposite leg forward to stretch the back hip flexor evenly.',
    shortInstruction: 'Inhale, step the opposite leg forward, and open your chest.',
    imageUrl: '/images/surya/pose-9.jpg',
    guidedSecondsPerRound: 6,
    trainerId: 'arjun',
    postureCues: [
      'Place right foot forward cleanly between hands with shin vertical and knee over ankle.',
      'Lower back knee softly onto the mat and lengthen front hip gently.',
      'Keep collarbones broad and neck aligned with spine.',
    ],
    commonMistakes: [
      'Short-stepping so the front knee collapses past the toes.',
      'Hunching shoulders over the front leg.',
      'Twisting pelvis unevenly to one side.',
    ],
    beginnerModification: 'Drop both knees down first from Parvatasana, then use your hand to guide the front foot forward onto blocks.',
    safeTransition: 'Lift back knee and step back foot forward smoothly beside front foot into Position 10.',
    safetyNote: 'Never force the foot forward in one jump if hip mobility is tight—tabletop step-through is safe and smart.',
    usefulAngles: ['side', 'angle45', 'front', 'closeup'],
    cameras: createCameraMap(),
  },
  {
    position: 10,
    sanskritName: 'Padahastasana',
    englishName: 'Standing Forward Bend',
    breathCue: 'Exhale',
    breathDetail: 'Exhale gently as feet meet hip-width and upper body folds softly over bent knees.',
    shortExplanation: 'Brings both feet back together in a relaxed forward fold to transition back upright safely.',
    shortInstruction: 'Exhale, bring feet together, and fold gently forward.',
    imageUrl: '/images/surya/pose-10.jpg',
    guidedSecondsPerRound: 5,
    trainerId: 'arjun',
    postureCues: [
      'Bring both feet together or hip-width apart parallel to each other.',
      'Relax ribs toward thighs with knees softened.',
      'Let arms hang comfortably or rest palms lightly on shins.',
    ],
    commonMistakes: [
      'Snapping knees straight abruptly as the back foot steps up.',
      'Pulling aggressively on ankles to deepen the fold.',
      'Holding breath during the transition.',
    ],
    beginnerModification: 'Keep knees softly bent and rest forearms on mid-thighs before rising.',
    safeTransition: 'Engage legs and lift upward with a flat spine and sweeping arms into Position 11.',
    safetyNote: 'Rise slowly with knees bent if you ever feel lightheaded.',
    usefulAngles: ['side', 'angle45', 'front', 'rear'],
    cameras: createCameraMap(),
  },
  {
    position: 11,
    sanskritName: 'Hasta Uttanasana',
    englishName: 'Raised Arms Pose',
    breathCue: 'Inhale',
    breathDetail: 'Inhale fully while lifting torso upright and sweeping both arms overhead.',
    shortExplanation: 'Unfolds the body upright with a generous inhale, expanding chest and ribcage.',
    shortInstruction: 'Inhale, rise up slowly, and reach both arms overhead.',
    imageUrl: '/images/surya/pose-11.jpg',
    guidedSecondsPerRound: 4,
    trainerId: 'arjun',
    postureCues: [
      'Root evenly through both feet as you unroll or lift with a lengthened spine.',
      'Reach arms overhead comfortably while keeping ribs knitted smoothly.',
      'Feel upright openness across shoulders and chest without straining backward.',
    ],
    commonMistakes: [
      'Over-arching the lower spine on the way up.',
      'Rushing the rise and losing balance.',
      'Tensing shoulders next to ears.',
    ],
    beginnerModification: 'Lift arms out to the sides (wide arc) with knees slightly bent for extra spinal stability.',
    safeTransition: 'Exhale gently while drawing palms smoothly down midline to your chest for Position 12.',
    safetyNote: 'Pause upright if dizzy before folding or starting the next round.',
    usefulAngles: ['front', 'side', 'angle45'],
    cameras: createCameraMap(),
  },
  {
    position: 12,
    sanskritName: 'Pranamasana',
    englishName: 'Prayer Pose (Closing Center)',
    breathCue: 'Exhale',
    breathDetail: 'Exhale smoothly as palms return to heart center, completing one full cycle.',
    shortExplanation: 'Returns palms smoothly to the heart to settle breathing and complete one full Sun Salutation round.',
    shortInstruction: 'Exhale and bring palms back to your heart center.',
    imageUrl: '/images/surya/pose-12.jpg',
    guidedSecondsPerRound: 4,
    trainerId: 'arjun',
    postureCues: [
      'Return hands to Anjali Mudra at heart center with steady, relaxed shoulders.',
      'Notice the warmth, steady rhythm of heartbeat, and natural breath.',
      'Stand tall and calm before beginning the next cycle or moving to Full-Body Workout.',
    ],
    commonMistakes: [
      'Dropping posture immediately and rushing off balance.',
      'Holding breath after completing the round.',
    ],
    beginnerModification: 'Take an extra slow natural inhale and exhale here before starting the next round.',
    safeTransition: 'Either step back into the next mindful round or transition steadily into Shoulders and Arms.',
    safetyNote: 'Rest in standing posture anytime if you feel fatigued before continuing.',
    usefulAngles: ['front', 'side', 'closeup'],
    cameras: createCameraMap(),
  },
];

export interface GuidedSuryaMoment {
  round: number;
  totalRounds: number;
  pose: SuryaPose;
  poseSecondsRemaining: number;
  poseDurationSeconds: number;
}

const SINGLE_ROUND_SECONDS = SURYA_NAMASKAR_POSES.reduce(
  (sum, pose) => sum + pose.guidedSecondsPerRound,
  0
);

export function getGuidedSuryaMomentAtElapsed(elapsedInSuryaSeconds: number): GuidedSuryaMoment {
  const clamped = Math.max(0, Math.min(SURYA_NAMASKAR_DURATION_SECONDS - 1, Math.floor(elapsedInSuryaSeconds)));
  const round = Math.min(SURYA_NAMASKAR_ROUNDS, Math.floor(clamped / SINGLE_ROUND_SECONDS) + 1);
  let intoRound = clamped % SINGLE_ROUND_SECONDS;

  for (const pose of SURYA_NAMASKAR_POSES) {
    if (intoRound < pose.guidedSecondsPerRound) {
      return {
        round,
        totalRounds: SURYA_NAMASKAR_ROUNDS,
        pose,
        poseSecondsRemaining: pose.guidedSecondsPerRound - intoRound,
        poseDurationSeconds: pose.guidedSecondsPerRound,
      };
    }
    intoRound -= pose.guidedSecondsPerRound;
  }

  const lastPose = SURYA_NAMASKAR_POSES[SURYA_NAMASKAR_POSES.length - 1];
  return {
    round: SURYA_NAMASKAR_ROUNDS,
    totalRounds: SURYA_NAMASKAR_ROUNDS,
    pose: lastPose,
    poseSecondsRemaining: 1,
    poseDurationSeconds: lastPose.guidedSecondsPerRound,
  };
}
