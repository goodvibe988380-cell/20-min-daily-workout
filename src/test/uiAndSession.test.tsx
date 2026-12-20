import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ProgressProvider } from '../context/ProgressContext';
import { BackgroundMusicProvider } from '../context/BackgroundMusicContext';
import { AppRoutes } from '../App';
import { ACTIVITY_EXERCISES } from '../data/activitySteps';

function renderAtRoute(initialRoute: string) {
  return render(
    <MotionConfig reducedMotion="always">
      <ProgressProvider>
        <BackgroundMusicProvider>
          <MemoryRouter initialEntries={[initialRoute]}>
            <AppRoutes />
          </MemoryRouter>
        </BackgroundMusicProvider>
      </ProgressProvider>
    </MotionConfig>
  );
}

describe('Simplified DAILY 20 flow & UI', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders clean Home screen with Morning/Evening selector, Start CTA, and 0 / 20 MINUTES', () => {
    renderAtRoute('/');

    expect(screen.getAllByText('DAILY 20').length).toBeGreaterThan(0);
    expect(screen.getAllByText(/20 MINUTES\. ONE HEALTHIER YOU\./i).length).toBeGreaterThan(0);
    expect(screen.getByRole('radio', { name: /Morning/i })).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByRole('radio', { name: /Evening/i })).toHaveAttribute('aria-checked', 'false');
    expect(screen.getByRole('button', { name: /START MY 20 MINUTES/i })).toBeInTheDocument();
    expect(screen.getByText('0 / 20 MINUTES')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('radio', { name: /Evening/i }));
    expect(screen.getByRole('radio', { name: /Evening/i })).toHaveAttribute('aria-checked', 'true');
    expect(window.localStorage.getItem('daily20_time_of_day')).toBe('evening');
  });

  it('displays all 12 individual Surya Namaskar poses without combined infographic or VIDEO COMING SOON', () => {
    const { container } = renderAtRoute('/surya-namaskar');
    expect(screen.getByRole('heading', { name: 'Surya Namaskar' })).toBeInTheDocument();

    for (let i = 1; i <= 12; i++) {
      expect(container.querySelector(`img[src="/images/surya/pose-${i}.jpg"]`)).not.toBeNull();
    }

    expect(
      container.querySelector('img[src="/images/surya-namaskar-infographic.jpg"]')
    ).toBeNull();
    expect(screen.queryByText(/VIDEO COMING SOON/i)).toBeNull();
  });

  it('renders dual preloaded audio elements, step-by-step images for Activities 3–7, manual step controls without extending 2-min timer, and full 20-min completion', () => {
    vi.useFakeTimers();
    const { container } = renderAtRoute('/');

    // Two separate persistent looping preloaded audio elements at app root
    const meditationAudio = container.querySelector<HTMLAudioElement>(
      'audio[src="/audio/daily20-meditation.mp3"][loop][preload="auto"]'
    );
    const workoutAudio = container.querySelector<HTMLAudioElement>(
      'audio[src="/audio/daily20-workout.mp3"][loop][preload="auto"]'
    );
    expect(meditationAudio).not.toBeNull();
    expect(workoutAudio).not.toBeNull();
    expect(container.querySelectorAll('audio')).toHaveLength(2);

    fireEvent.click(screen.getByRole('radio', { name: /Evening/i }));
    fireEvent.click(screen.getByRole('button', { name: /START MY 20 MINUTES/i }));

    // Activity 1: Meditation + Pranayama (00:00–05:00)
    expect(screen.getByText('Activity 1 of 7')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Meditation + Pranayama' })).toBeInTheDocument();

    // Pause / Resume works cleanly
    fireEvent.click(screen.getByRole('button', { name: /Pause/i }));
    expect(screen.getByRole('button', { name: /Resume/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Resume/i }));
    expect(screen.getByRole('button', { name: /Pause/i })).toBeInTheDocument();

    // Mute control persists to localStorage
    fireEvent.click(screen.getByRole('button', { name: /Mute background music/i }));
    const savedPrefs = JSON.parse(window.localStorage.getItem('daily20_music_prefs_v1') || '{}');
    expect(savedPrefs.muted).toBe(true);
    expect(
      screen.getByRole('button', { name: /Unmute background music/i })
    ).toBeInTheDocument();

    // Activity 2: Surya Namaskar (05:00–10:00)
    act(() => vi.advanceTimersByTime(300_000));
    expect(screen.getByText('Pose 1 / 12')).toBeInTheDocument();
    expect(screen.queryByText(/VIDEO COMING SOON/i)).toBeNull();

    // Activities 3–7: Verify horizontal carousel, auto-advance, pause sync, exercise reset, and manual Prev/Next
    const timedActivities = [
      { category: 'shoulders-arms' as const, heading: 'Shoulders & Arms', advanceMs: 300_000 },
      { category: 'stomach-core' as const, heading: 'Stomach & Core', advanceMs: 0 },
      { category: 'back' as const, heading: 'Back', advanceMs: 120_000 },
      { category: 'hips-legs' as const, heading: 'Hips & Legs', advanceMs: 120_000 },
      { category: 'cooldown' as const, heading: 'Cooldown', advanceMs: 120_000 },
    ];

    for (const actCfg of timedActivities) {
      if (actCfg.advanceMs > 0) {
        act(() => vi.advanceTimersByTime(actCfg.advanceMs));
      }
      const firstExercise = ACTIVITY_EXERCISES[actCfg.category]![0];
      expect(screen.getByRole('heading', { name: actCfg.heading })).toBeInTheDocument();
      expect(screen.getByRole('region', { name: new RegExp(firstExercise.name, 'i') })).toBeInTheDocument();
      expect(screen.getByText(`STEP 1 OF ${firstExercise.steps.length}`)).toBeInTheDocument();
      expect(screen.queryByText(/VIDEO COMING SOON/i)).toBeNull();

      // Verify ZERO missing-image placeholders and real <img> rendered for every step
      expect(screen.queryByText(/UNIQUE IMAGE PENDING/i)).toBeNull();
      expect(container.querySelector(`img[src="${firstExercise.steps[0].imageUrl}"]`)).not.toBeNull();

      // Manual Next/Previous step buttons slide without altering fixed 02:00 timer
      expect(screen.getByLabelText('Time remaining')).toHaveTextContent('02:00');
      fireEvent.click(screen.getByRole('button', { name: /Next instruction/i }));
      expect(screen.getByText(`STEP 2 OF ${firstExercise.steps.length}`)).toBeInTheDocument();
      expect(container.querySelector(`img[src="${firstExercise.steps[1].imageUrl}"]`)).not.toBeNull();
      expect(screen.getByLabelText('Time remaining')).toHaveTextContent('02:00');

      fireEvent.click(screen.getByRole('button', { name: /Previous instruction/i }));
      expect(screen.getByText(`STEP 1 OF ${firstExercise.steps.length}`)).toBeInTheDocument();
      expect(screen.getByLabelText('Time remaining')).toHaveTextContent('02:00');

      // Pause freezes both timer and slideshow progression; resume continues both together
      if (actCfg.category === 'shoulders-arms') {
        expect(
          container.querySelector('img[src="/images/exercises/shoulders-arms/arm-circles/step-1.jpg"]')
        ).not.toBeNull();
        fireEvent.click(screen.getByRole('button', { name: /Pause/i }));
        act(() => vi.advanceTimersByTime(15_000));
        expect(screen.getByText('STEP 1 OF 3')).toBeInTheDocument();
        expect(screen.getByLabelText('Time remaining')).toHaveTextContent('02:00');
        fireEvent.click(screen.getByRole('button', { name: /Resume/i }));
        act(() => vi.advanceTimersByTime(10_000));
        expect(screen.getByText('STEP 2 OF 3')).toBeInTheDocument();
        expect(
          container.querySelector('img[src="/images/exercises/shoulders-arms/arm-circles/step-2.jpg"]')
        ).not.toBeNull();
        // Advance to Standing Arm Raises (30s mark) and confirm slideshow resets to STEP 1 OF 3
        act(() => vi.advanceTimersByTime(20_000));
        expect(screen.getByRole('region', { name: /Standing Arm Raises/i })).toBeInTheDocument();
        expect(screen.getByText('STEP 1 OF 3')).toBeInTheDocument();
        // Finish remaining 90s of Shoulders & Arms -> lands exactly at 12:00 (Stomach & Core)
        act(() => vi.advanceTimersByTime(90_000));
      }
    }

    // Complete Activity 7 (18:00 -> 20:00)
    act(() => vi.advanceTimersByTime(120_000));
    expect(screen.getByText('YOU DID IT!')).toBeInTheDocument();
    expect(screen.getByText('20 MINUTES COMPLETED.')).toBeInTheDocument();

    // Confirm both same audio nodes persisted throughout all transitions
    expect(container.querySelector('audio[data-track="meditation"]')).toBe(meditationAudio);
    expect(container.querySelector('audio[data-track="workout"]')).toBe(workoutAudio);
  });

  it('excludes skipped activities when advancing with Next Activity', () => {
    vi.useFakeTimers();
    renderAtRoute('/session?autostart=1');

    act(() => vi.advanceTimersByTime(300_000)); // Complete Activity 1 (5 min)
    for (let i = 0; i < 6; i++) {
      fireEvent.click(screen.getByRole('button', { name: /Next Activity/i }));
    }

    expect(screen.getByText('YOU DID IT!')).toBeInTheDocument();
    expect(screen.getByText('5 OF 20 MINUTES COMPLETED.')).toBeInTheDocument();
  });

  it('redirects legacy routes cleanly to Home', () => {
    renderAtRoute('/dashboard');
    expect(screen.getByRole('button', { name: /START MY 20 MINUTES/i })).toBeInTheDocument();
  });
});
