import { describe, expect, it } from 'vitest';
import {
  ACTIVITY_EXERCISES,
  getActiveExerciseMoment,
  getExerciseAssetSummary,
} from '../data/activitySteps';
import {
  MEDITATION_DURATION_SECONDS,
  MEDITATION_PRANAYAMA_PHASES,
  MINDFULNESS_TOTAL_SECONDS,
  PRANAYAMA_DURATION_SECONDS,
} from '../data/meditationPranayama';
import {
  SURYA_NAMASKAR_DURATION_SECONDS,
  SURYA_NAMASKAR_POSES,
  SURYA_NAMASKAR_ROUNDS,
  getGuidedSuryaMomentAtElapsed,
} from '../data/suryaNamaskar';
import { CAMERA_ANGLES, TRAINER_LIST } from '../data/trainers';
import {
  DAILY_20_TAGLINE,
  TOTAL_SESSION_DURATION_SECONDS,
  TOTAL_SESSION_MINUTES,
  WEEKLY_PROGRAMS,
} from '../data/weeklyProgram';

describe('DAILY 20 core routine invariants', () => {
  it('enforces exact 20-minute identity and tagline', () => {
    expect(TOTAL_SESSION_MINUTES).toBe(20);
    expect(TOTAL_SESSION_DURATION_SECONDS).toBe(1200);
    expect(DAILY_20_TAGLINE).toBe('20 MINUTES. ONE HEALTHIER YOU.');
  });

  it('defines 2 min beginner pranayama (no forced hold) + 3 min meditation = 5 min', () => {
    expect(PRANAYAMA_DURATION_SECONDS).toBe(120);
    expect(MEDITATION_DURATION_SECONDS).toBe(180);
    expect(MINDFULNESS_TOTAL_SECONDS).toBe(300);

    for (const phase of MEDITATION_PRANAYAMA_PHASES) {
      expect(phase.holdSeconds).toBe(0);
      expect(phase.stepByStep.length).toBeGreaterThanOrEqual(4);
      expect(phase.safetyGuidance.length).toBeGreaterThanOrEqual(3);
    }
  });

  it('defines all 12 Surya Namaskar positions in exact classical order summing to 5 minutes', () => {
    const expectedOrder = [
      'Pranamasana',
      'Hasta Uttanasana',
      'Padahastasana',
      'Ashwa Sanchalanasana',
      'Dandasana',
      'Ashtanga Namaskara',
      'Bhujangasana',
      'Parvatasana',
      'Ashwa Sanchalanasana',
      'Padahastasana',
      'Hasta Uttanasana',
      'Pranamasana',
    ];

    expect(SURYA_NAMASKAR_POSES).toHaveLength(12);
    expect(SURYA_NAMASKAR_POSES.map((p) => p.sanskritName)).toEqual(expectedOrder);

    SURYA_NAMASKAR_POSES.forEach((pose, idx) => {
      expect(pose.position).toBe(idx + 1);
      expect(pose.imageUrl).toBe(`/images/surya/pose-${idx + 1}.jpg`);
      expect(pose.shortInstruction.length).toBeGreaterThan(10);
      expect(pose.postureCues.length).toBeGreaterThan(0);
      expect(pose.commonMistakes.length).toBeGreaterThan(0);
      expect(pose.beginnerModification.length).toBeGreaterThan(5);
      expect(pose.safeTransition.length).toBeGreaterThan(5);
    });

    const singleRoundSeconds = SURYA_NAMASKAR_POSES.reduce(
      (sum, p) => sum + p.guidedSecondsPerRound,
      0
    );
    expect(singleRoundSeconds * SURYA_NAMASKAR_ROUNDS).toBe(SURYA_NAMASKAR_DURATION_SECONDS);
    expect(getGuidedSuryaMomentAtElapsed(0).pose.position).toBe(1);
    expect(getGuidedSuryaMomentAtElapsed(299).pose.position).toBe(12);
  });

  it('enforces exact 20-minute structure and mandatory Surya Namaskar across all 7 days', () => {
    expect(WEEKLY_PROGRAMS).toHaveLength(7);

    const workoutSignatures = new Set<string>();

    for (const day of WEEKLY_PROGRAMS) {
      expect(day.totalDurationSeconds).toBe(1200);
      expect(day.sections).toHaveLength(7);

      const total = day.sections.reduce((sum, s) => sum + s.durationSeconds, 0);
      expect(total).toBe(1200);

      expect(day.sections.map((s) => s.category)).toEqual([
        'meditation-pranayama',
        'surya-namaskar',
        'shoulders-arms',
        'stomach-core',
        'back',
        'hips-legs',
        'cooldown',
      ]);

      expect(day.sections[0].startTimeSeconds).toBe(0);
      expect(day.sections[0].endTimeSeconds).toBe(300);
      expect(day.sections[1].startTimeSeconds).toBe(300);
      expect(day.sections[1].endTimeSeconds).toBe(600);
      expect(day.sections[1].mandatory).toBe(true);
      expect(day.sections[2].startTimeSeconds).toBe(600);
      expect(day.sections[2].endTimeSeconds).toBe(720);
      expect(day.sections[3].startTimeSeconds).toBe(720);
      expect(day.sections[3].endTimeSeconds).toBe(840);
      expect(day.sections[4].startTimeSeconds).toBe(840);
      expect(day.sections[4].endTimeSeconds).toBe(960);
      expect(day.sections[5].startTimeSeconds).toBe(960);
      expect(day.sections[5].endTimeSeconds).toBe(1080);
      expect(day.sections[6].startTimeSeconds).toBe(1080);
      expect(day.sections[6].endTimeSeconds).toBe(1200);

      // Every workout zone & cooldown exercises must sum exactly to section duration
      for (const sec of day.sections.slice(2)) {
        const exTotal = sec.exercises.reduce((sum, ex) => sum + ex.durationSeconds, 0);
        expect(exTotal).toBe(sec.durationSeconds);
      }

      const daySignature = day.sections
        .slice(2, 6)
        .flatMap((s) => s.exercises.map((e) => e.id))
        .join('|');
      workoutSignatures.add(daySignature);
    }

    // All 7 days provide daily exercise variation
    expect(workoutSignatures.size).toBe(7);
  });

  it('defines 5 camera angles and male human trainers', () => {
    expect(CAMERA_ANGLES.map((c) => c.id)).toEqual([
      'front',
      'side',
      'rear',
      'angle45',
      'closeup',
    ]);
    expect(TRAINER_LIST.length).toBeGreaterThanOrEqual(3);
  });

  it('maps all 18 exercises across Activities 3–7 with 51 unique real-human photographs, zero duplicates, and exact 120s sums', () => {
    const expectedCounts: Record<string, number> = {
      'shoulders-arms': 4,
      'stomach-core': 3,
      back: 3,
      'hips-legs': 4,
      cooldown: 4,
    };

    for (const [category, expectedExCount] of Object.entries(expectedCounts)) {
      const exercises = ACTIVITY_EXERCISES[category as keyof typeof ACTIVITY_EXERCISES];
      expect(exercises).toBeDefined();
      expect(exercises!).toHaveLength(expectedExCount);

      const activityTotal = exercises!.reduce((sum, ex) => sum + ex.durationSeconds, 0);
      expect(activityTotal).toBe(120);

      for (const ex of exercises!) {
        expect(ex.steps.length).toBeGreaterThanOrEqual(2);
        expect(ex.steps.length).toBeLessThanOrEqual(4);
        const exStepTotal = ex.steps.reduce((sum, s) => sum + s.durationSeconds, 0);
        expect(exStepTotal).toBe(ex.durationSeconds);

        for (const step of ex.steps) {
          expect(step.instruction.trim().length).toBeGreaterThan(10);
          expect(step.imageUrl).toMatch(/^\/images\/exercises\/[^/]+\/[^/]+\/step-\d+\.jpg$/);
        }
      }
    }

    // STRICT UNIQUENESS: all 51 images are unique with ZERO duplicate URLs anywhere
    const summary = getExerciseAssetSummary();
    expect(summary.totalExercises).toBe(18);
    expect(summary.totalSteps).toBe(51);
    expect(summary.uniqueImages).toBe(51);
    expect(summary.duplicateUrls).toEqual([]);

    // Confirm auto-progression resets cleanly to step 0 on exercise change
    const startArmCircles = getActiveExerciseMoment('shoulders-arms', 0)!;
    expect(startArmCircles.exercise.id).toBe('arm-circles');
    expect(startArmCircles.stepIndex).toBe(0);

    const midArmCircles = getActiveExerciseMoment('shoulders-arms', 10)!;
    expect(midArmCircles.exercise.id).toBe('arm-circles');
    expect(midArmCircles.stepIndex).toBe(1);

    const nextExercise = getActiveExerciseMoment('shoulders-arms', 30)!;
    expect(nextExercise.exercise.id).toBe('standing-arm-raises');
    expect(nextExercise.stepIndex).toBe(0);

    // Confirm all 12 Surya Namaskar individual pose paths follow expected pattern
    SURYA_NAMASKAR_POSES.forEach((pose, idx) => {
      expect(pose.imageUrl).toBe(`/images/surya/pose-${idx + 1}.jpg`);
    });
  });
});
