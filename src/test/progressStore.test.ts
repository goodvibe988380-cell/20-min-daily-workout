import { beforeEach, describe, expect, it } from 'vitest';
import {
  PROGRESS_STORAGE_KEY,
  applySessionOutcome,
  calculateStreak,
  createInitialProgressStore,
  getTodayDashboardMetrics,
  getWeeklyConsistency,
  loadProgressStore,
  saveProgressStore,
} from '../utils/progressStore';

describe('localStorage progress tracking and skip-exclusion rules', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('tracks separate discipline minutes and updates dashboard completion on full run', () => {
    const now = new Date(2026, 11, 13, 9, 0, 0); // Sunday 2026-12-13
    const initial = createInitialProgressStore(now);

    const updated = applySessionOutcome(
      initial,
      {
        dayId: 'sunday',
        completedPranayama: true,
        completedMeditation: true,
        completedSections: [
          'meditation-pranayama',
          'surya-namaskar',
          'shoulders-arms',
          'stomach-core',
          'back',
          'hips-legs',
          'cooldown',
        ],
        skippedSections: [],
      },
      now
    );

    expect(updated.pranayamaMinutes).toBe(2);
    expect(updated.meditationMinutes).toBe(3);
    expect(updated.suryaNamaskarMinutes).toBe(5);
    expect(updated.fullBodyWorkoutMinutes).toBe(8);
    expect(updated.shouldersArmsMinutes).toBe(2);
    expect(updated.stomachCoreMinutes).toBe(2);
    expect(updated.backMinutes).toBe(2);
    expect(updated.hipsLegsMinutes).toBe(2);
    expect(updated.cooldownMinutes).toBe(2);
    expect(updated.totalCompletedDailySessions).toBe(1);
    expect(updated.completedDates).toEqual(['2026-12-13']);

    const metrics = getTodayDashboardMetrics(updated);
    expect(metrics.completedMinutesToday).toBe(20);
    expect(metrics.completionPercentage).toBe(100);
    expect(metrics.mindfulnessComplete).toBe(true);
    expect(metrics.suryaComplete).toBe(true);
    expect(metrics.workoutComplete).toBe(true);
    expect(metrics.cooldownComplete).toBe(true);

    saveProgressStore(updated);
    expect(window.localStorage.getItem(PROGRESS_STORAGE_KEY)).toBeTruthy();

    const reloaded = loadProgressStore(now);
    expect(reloaded.totalCompletedDailySessions).toBe(1);
    expect(reloaded.suryaNamaskarMinutes).toBe(5);
  });

  it('never counts skipped sections as completed minutes or full sessions', () => {
    const now = new Date(2026, 11, 13, 9, 0, 0);
    const initial = createInitialProgressStore(now);

    // User completed Pranayama (2m) & Surya Namaskar (5m) + Back (2m),
    // but skipped Meditation (inside mindfulness), Shoulders, Core, Legs, Cooldown
    const updated = applySessionOutcome(
      initial,
      {
        dayId: 'sunday',
        completedPranayama: true,
        completedMeditation: false,
        completedSections: ['surya-namaskar', 'back'],
        skippedSections: [
          'meditation-pranayama',
          'shoulders-arms',
          'stomach-core',
          'hips-legs',
          'cooldown',
        ],
      },
      now
    );

    expect(updated.pranayamaMinutes).toBe(2);
    expect(updated.meditationMinutes).toBe(0);
    expect(updated.suryaNamaskarMinutes).toBe(5);
    expect(updated.fullBodyWorkoutMinutes).toBe(2);
    expect(updated.cooldownMinutes).toBe(0);
    expect(updated.totalCompletedDailySessions).toBe(0);
    expect(updated.completedDates).toEqual([]);
    expect(updated.today.sectionStatuses['shoulders-arms']).toBe('skipped');
    expect(updated.today.sectionStatuses.cooldown).toBe('skipped');

    const metrics = getTodayDashboardMetrics(updated);
    expect(metrics.completedMinutesToday).toBe(9);
    expect(metrics.completionPercentage).toBe(45);
    expect(metrics.mindfulnessComplete).toBe(false);
    expect(metrics.suryaComplete).toBe(true);
    expect(metrics.workoutComplete).toBe(false);
    expect(metrics.cooldownComplete).toBe(false);
  });

  it('never awards Surya Namaskar if it appears in skippedSections even if passed in completedSections', () => {
    const now = new Date(2026, 11, 13, 9, 0, 0);
    const initial = createInitialProgressStore(now);

    const updated = applySessionOutcome(
      initial,
      {
        dayId: 'sunday',
        completedPranayama: false,
        completedMeditation: false,
        completedSections: ['surya-namaskar'],
        skippedSections: ['surya-namaskar'],
      },
      now
    );

    expect(updated.suryaNamaskarMinutes).toBe(0);
    expect(updated.today.suryaNamaskarCompleted).toBe(false);
  });

  it('computes multi-day consecutive streaks and weekly consistency accurately', () => {
    const now = new Date(2026, 11, 13, 18, 0, 0); // Sunday 2026-12-13 (Mon=07..Sun=13)
    const dates = ['2026-12-10', '2026-12-11', '2026-12-12', '2026-12-13'];

    expect(calculateStreak(dates, now)).toBe(4);

    const weekly = getWeeklyConsistency(dates, now);
    expect(weekly.completedDaysCount).toBe(4);
    expect(weekly.totalDays).toBe(7);
    expect(weekly.percentage).toBe(57);
  });
});
