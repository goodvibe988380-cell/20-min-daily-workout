import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { ProgressStore } from '../types/routine';
import {
  applySessionOutcome,
  calculateStreak,
  getTodayDashboardMetrics,
  getWeeklyConsistency,
  loadProgressStore,
  resetProgressStore,
  saveProgressStore,
  type SessionOutcomeInput,
  type TodayDashboardMetrics,
  type WeeklyConsistencySummary,
} from '../utils/progressStore';

interface ProgressContextValue {
  store: ProgressStore;
  todayMetrics: TodayDashboardMetrics;
  streak: number;
  weeklyConsistency: WeeklyConsistencySummary;
  recordSession: (outcome: SessionOutcomeInput) => void;
  resetAllProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [store, setStore] = useState<ProgressStore>(() => loadProgressStore());

  const recordSession = useCallback((outcome: SessionOutcomeInput) => {
    setStore((prev) => {
      const next = applySessionOutcome(prev, outcome);
      saveProgressStore(next);
      return next;
    });
  }, []);

  const resetAllProgress = useCallback(() => {
    const fresh = resetProgressStore();
    setStore(fresh);
  }, []);

  const value = useMemo<ProgressContextValue>(() => {
    return {
      store,
      todayMetrics: getTodayDashboardMetrics(store),
      streak: calculateStreak(store.completedDates),
      weeklyConsistency: getWeeklyConsistency(store.completedDates),
      recordSession,
      resetAllProgress,
    };
  }, [store, recordSession, resetAllProgress]);

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgress must be used inside ProgressProvider');
  }
  return ctx;
}
