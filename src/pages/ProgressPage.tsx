import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Award,
  CalendarCheck,
  CheckCircle2,
  Dumbbell,
  Flame,
  HeartPulse,
  Play,
  RotateCcw,
  Sun,
  Wind,
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import {
  PageTransition,
  RevealBlock,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';

export function ProgressPage() {
  const { store, streak, weeklyConsistency, resetAllProgress } = useProgress();
  const [confirmReset, setConfirmReset] = useState(false);

  const separateMinuteMetrics = [
    {
      label: 'Meditation Minutes',
      value: store.meditationMinutes,
      unit: 'min',
      detail: '3 min per completed meditation block',
      icon: Wind,
      accent: 'border-sky-400/30 bg-sky-500/10 text-sky-300',
    },
    {
      label: 'Pranayama Minutes',
      value: store.pranayamaMinutes,
      unit: 'min',
      detail: '2 min per completed beginner breathing block',
      icon: Wind,
      accent: 'border-cyan-400/30 bg-cyan-500/10 text-cyan-300',
    },
    {
      label: 'Surya Namaskar Minutes',
      value: store.suryaNamaskarMinutes,
      unit: 'min',
      detail: '5 min per completed mandatory 12-pose flow',
      icon: Sun,
      accent: 'border-amber-400/30 bg-amber-500/10 text-amber-300',
    },
    {
      label: 'Full-Body Workout Minutes',
      value: store.fullBodyWorkoutMinutes,
      unit: 'min',
      detail: 'Shoulders & Arms, Core, Back, Hips & Legs (8 min/day)',
      icon: Dumbbell,
      accent: 'border-emerald-400/30 bg-emerald-500/10 text-emerald-300',
    },
    {
      label: 'Cooldown Minutes',
      value: store.cooldownMinutes,
      unit: 'min',
      detail: '2 min per completed recovery cooldown',
      icon: HeartPulse,
      accent: 'border-teal-400/30 bg-teal-500/10 text-teal-300',
    },
  ];

  const workoutBreakdown = [
    { label: 'Shoulders & Arms', minutes: store.shouldersArmsMinutes },
    { label: 'Stomach & Core', minutes: store.stomachCoreMinutes },
    { label: 'Back', minutes: store.backMinutes },
    { label: 'Hips & Legs', minutes: store.hipsLegsMinutes },
  ];

  return (
    <PageTransition className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      {/* Header */}
      <RevealBlock className="flex flex-wrap items-start justify-between gap-4 rounded-3xl border border-white/15 bg-gradient-to-br from-[#0f1b24] via-[#0c141a] to-[#0a1015] p-6 sm:p-8">
        <div>
          <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300">
            LocalStorage Progress Analytics
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-4xl">
            Your DAILY 20 Progress
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            Every category is tracked separately on your device. Skipped exercises never count as
            completed minutes or full sessions.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/session"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-5 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-emerald-300"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span>Start DAILY 20</span>
          </Link>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-slate-300 hover:bg-white/10"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Data</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 rounded-xl border border-rose-400/40 bg-rose-500/15 px-3 py-1.5">
              <span className="text-xs text-rose-200">Clear local progress?</span>
              <button
                type="button"
                onClick={() => {
                  resetAllProgress();
                  setConfirmReset(false);
                }}
                className="rounded-lg bg-rose-500 px-2.5 py-1 text-xs font-bold text-white"
              >
                Confirm
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg bg-white/10 px-2.5 py-1 text-xs text-slate-200"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </RevealBlock>

      {/* Top Headline Totals: Completed Daily Sessions, Weekly Consistency, Streak */}
      <StaggerGrid className="mt-8 grid gap-5 md:grid-cols-3">
        <StaggerItem className="rounded-2xl border border-emerald-400/25 bg-[#0d151c] p-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
              Total Completed Daily Sessions
            </span>
            <Award className="h-5 w-5 text-emerald-300" />
          </div>
          <p className="mt-3 font-display text-4xl font-extrabold tabular-nums text-white">
            {store.totalCompletedDailySessions}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Full 20-minute routines completed with zero skipped sections
          </p>
        </StaggerItem>

        <StaggerItem className="rounded-2xl border border-sky-400/25 bg-[#0d151c] p-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-300">
              Weekly Consistency
            </span>
            <CalendarCheck className="h-5 w-5 text-sky-300" />
          </div>
          <p className="mt-3 font-display text-4xl font-extrabold tabular-nums text-white">
            {weeklyConsistency.percentage}%
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {weeklyConsistency.completedDaysCount} of 7 days completed this week
          </p>
        </StaggerItem>

        <StaggerItem className="rounded-2xl border border-amber-400/25 bg-[#0d151c] p-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
              Streak
            </span>
            <Flame className="h-5 w-5 text-amber-300" />
          </div>
          <p className="mt-3 font-display text-4xl font-extrabold tabular-nums text-white">
            {streak} {streak === 1 ? 'day' : 'days'}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Consecutive days completing the full DAILY 20 habit
          </p>
        </StaggerItem>
      </StaggerGrid>

      {/* Separate Tracked Minute Categories */}
      <RevealBlock className="mt-8">
        <h2 className="font-display text-xl font-bold text-white">
          Minutes Tracked Separately by Discipline
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {separateMinuteMetrics.map((metric) => {
            const Icon = metric.icon;
            return (
              <motion.div
                key={metric.label}
                whileHover={{ y: -3 }}
                className="rounded-2xl border border-white/10 bg-[#0d151c] p-5"
              >
                <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${metric.accent}`}>
                  <Icon className="h-5 w-5" />
                </span>
                <p className="mt-4 text-xs font-semibold text-slate-300">{metric.label}</p>
                <p className="mt-1 font-display text-3xl font-extrabold tabular-nums text-white">
                  {metric.value}{' '}
                  <span className="text-sm font-semibold text-slate-400">{metric.unit}</span>
                </p>
                <p className="mt-2 text-[11px] leading-relaxed text-slate-400">{metric.detail}</p>
              </motion.div>
            );
          })}
        </div>
      </RevealBlock>

      {/* Weekly Mon–Sun Consistency Grid + 4-Zone Workout Breakdown */}
      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <RevealBlock className="rounded-2xl border border-white/10 bg-[#0d151c] p-6 lg:col-span-7">
          <h3 className="font-display text-lg font-bold text-white">
            This Week&apos;s Consistency (Monday – Sunday)
          </h3>
          <p className="mt-1 text-xs text-slate-400">
            Complete a full 20-minute routine each day to fill all seven blocks.
          </p>
          <div className="mt-5 grid grid-cols-7 gap-2">
            {weeklyConsistency.days.map((d) => (
              <div
                key={d.dateKey}
                className={`flex flex-col items-center justify-center rounded-xl border py-4 text-center ${
                  d.completed
                    ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-200'
                    : d.isToday
                      ? 'border-sky-400/50 bg-sky-500/10 text-white'
                      : 'border-white/10 bg-black/25 text-slate-400'
                }`}
              >
                <span className="text-xs font-bold">{d.shortLabel}</span>
                <span className="mt-2">
                  {d.completed ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                  ) : (
                    <span className="inline-block h-4 w-4 rounded-full border border-white/20" />
                  )}
                </span>
                <span className="mt-1.5 text-[10px] tabular-nums">
                  {d.dateKey.slice(5)}
                </span>
              </div>
            ))}
          </div>
        </RevealBlock>

        <RevealBlock delay={0.08} className="rounded-2xl border border-white/10 bg-[#0d151c] p-6 lg:col-span-5">
          <h3 className="font-display text-lg font-bold text-white">
            Full-Body Zone Totals
          </h3>
          <p className="mt-1 text-xs text-slate-400">
            Cumulative minutes completed across all four 2-minute workout zones.
          </p>
          <div className="mt-5 space-y-3">
            {workoutBreakdown.map((item) => {
              const maxVal = Math.max(
                8,
                ...workoutBreakdown.map((w) => w.minutes)
              );
              const widthPct = Math.round((item.minutes / maxVal) * 100);
              return (
                <div key={item.label}>
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-slate-200">{item.label}</span>
                    <span className="tabular-nums text-emerald-300">{item.minutes} min</span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${widthPct}%` }}
                      transition={{ duration: 0.6 }}
                      className="h-full rounded-full bg-emerald-400"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </RevealBlock>
      </div>

      {/* Session History */}
      <RevealBlock className="mt-8 rounded-2xl border border-white/10 bg-[#0d151c] p-6">
        <h3 className="font-display text-lg font-bold text-white">Recent Session Log</h3>
        {store.sessionHistory.length === 0 ? (
          <p className="mt-3 text-xs text-slate-400">
            No completed or partial sessions recorded yet. Start your first DAILY 20 session to log
            progress.
          </p>
        ) : (
          <div className="mt-4 space-y-2.5">
            {store.sessionHistory.map((entry) => (
              <div
                key={entry.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/25 px-4 py-3 text-xs"
              >
                <div>
                  <span className="font-bold text-white capitalize">{entry.dayId}</span>
                  <span className="ml-2 text-slate-400 tabular-nums">{entry.date}</span>
                  <span
                    className={`ml-2 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      entry.completedFullSession
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-amber-500/20 text-amber-300'
                    }`}
                  >
                    {entry.completedFullSession ? 'FULL 20-MIN COMPLETE' : 'PARTIAL'}
                  </span>
                </div>
                <div className="flex flex-wrap gap-3 text-slate-300 tabular-nums">
                  <span>Earned: {entry.completedMinutes}m</span>
                  <span>Pranayama: {entry.pranayamaMinutes}m</span>
                  <span>Meditation: {entry.meditationMinutes}m</span>
                  <span>Surya: {entry.suryaNamaskarMinutes}m</span>
                  <span>Workout: {entry.fullBodyWorkoutMinutes}m</span>
                  <span>Cooldown: {entry.cooldownMinutes}m</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </RevealBlock>
    </PageTransition>
  );
}
