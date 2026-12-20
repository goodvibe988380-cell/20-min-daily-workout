import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ProgressProvider } from '../context/ProgressContext';
import { BackgroundMusicProvider } from '../context/BackgroundMusicContext';
import { AppRoutes } from '../App';

function renderApp(initialRoute: string) {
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

describe('Full 20-minute natural completion integration', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('auto-advances across all 7 activities, saves to localStorage, and displays YOU DID IT!', () => {
    vi.useFakeTimers();
    renderApp('/session?autostart=1');

    // 00:00–05:00 Meditation + Pranayama
    expect(screen.getByText('Activity 1 of 7')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Meditation + Pranayama' })).toBeInTheDocument();

    act(() => vi.advanceTimersByTime(300_000)); // 05:00 Surya Namaskar
    expect(screen.getByText('05:00 / 20:00')).toBeInTheDocument();

    act(() => vi.advanceTimersByTime(300_000)); // 10:00 Shoulders & Arms
    expect(screen.getByText('10:00 / 20:00')).toBeInTheDocument();

    act(() => vi.advanceTimersByTime(120_000)); // 12:00 Stomach & Core
    expect(screen.getByText('12:00 / 20:00')).toBeInTheDocument();

    act(() => vi.advanceTimersByTime(120_000)); // 14:00 Back
    expect(screen.getByText('14:00 / 20:00')).toBeInTheDocument();

    act(() => vi.advanceTimersByTime(120_000)); // 16:00 Hips & Legs
    expect(screen.getByText('16:00 / 20:00')).toBeInTheDocument();

    act(() => vi.advanceTimersByTime(120_000)); // 18:00 Cooldown
    expect(screen.getByText('18:00 / 20:00')).toBeInTheDocument();

    act(() => vi.advanceTimersByTime(120_000)); // 20:00 Finished!
    expect(screen.getByText('YOU DID IT!')).toBeInTheDocument();
    expect(screen.getByText('20 MINUTES COMPLETED.')).toBeInTheDocument();
    expect(screen.getByText('Small steps. Stronger habits.')).toBeInTheDocument();
    expect(screen.getByText('20 / 20 MINUTES')).toBeInTheDocument();

    vi.useRealTimers();

    // Return to Home and confirm localStorage progress displays 20 / 20 MINUTES
    fireEvent.click(screen.getByRole('link', { name: /Back to Home/i }));
    expect(screen.getByText('20 / 20 MINUTES')).toBeInTheDocument();
  });
});
