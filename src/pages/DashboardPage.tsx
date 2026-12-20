import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Circle,
  Dumbbell,
  Flame,
  HeartPulse,
  Play,
  SkipForward,
  Sun,
  TrendingUp,
  Wind,
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { DAILY_20_TAGLINE, MOTIVATION_QUOTES, getTodayProgram } from '../data/weeklyProgram';
import {
  AnimatedCircularProgress,
  PageTransition,
  RevealBlock,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import type { SectionCompletionStatus } from '../types/routine';

function StatusBadge({
  status,
  partialText,
}: {
  status: SectionCompletionStatus;
  partialText?: string;
}) {
  if (status === 'completed') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-300">
        <CheckCircle2 className="h-3.5 w-3.5" />
        Completed
      </span>
    );
  }
  if (partialText) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/40 bg-sky-500/15 px-3 py-1 text-xs font-bold text-sky-300">
        {partialText}
      </span>
    );
  }
  if (status === 'skipped') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-300">
        <SkipForward className="h-3.5 w-3.5" />
        Skipped (Not Counted)
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-300">
      <Circle className="h-3.5 w-3.5" />
      Pending
    </span>
  );
}

export function DashboardPage() {
  const { store, todayMetrics, streak, weeklyConsistency } = useProgress();
  const todayProgram = getTodayProgram();
  const t = store.today;

  const mindfulnessStatus: SectionCompletionStatus = todayMetrics.mindfulnessComplete
    ? 'completed'
    : t.sectionStatuses['meditation-pranayama'];
  const mindfulnessPartial =
    !todayMetrics.mindfulnessComplete && todayMetrics.mindfulnessMinutesToday > 0
      ? `${todayMetrics.mindfulnessMinutesToday}/5 min done`
      : undefined;

  const workoutStatus: SectionCompletionStatus = todayMetrics.workoutComplete
    ? 'completed'
    : todayMetrics.workoutZonesCompleted > 0
      ? 'pending'
      : t.sectionStatuses['shoulders-arms'] === 'skipped' &&
          t.sectionStatuses['stomach-core'] === 'skipped' &&
          t.sectionStatuses.back === 'skipped' &&
          t.sectionStatuses['hips-legs'] === 'skipped'
        ? 'skipped'
        : 'pending';
  const workoutPartial =
    !todayMetrics.workoutComplete && todayMetrics.workoutZonesCompleted > 0
      ? `${todayMetrics.workoutZonesCompleted}/4 zones (${todayMetrics.workoutMinutesToday}/8 min)`
      : undefined;

  const workoutSectionItems = todayProgram.sections.filter((s) => s.group === 'workout');

  return (
    <PageTransition className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      {/* Header Banner */}
      <RevealBlock className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#0f1b24] via-[#0c141c] to-[#0a1117] p-6 shadow-2xl sm:p-8">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-xs font-bold tracking-wider text-emerald-300">
                TODAY&apos;S 20-MINUTE HEALTH TARGET
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
                {todayProgram.dayLabel} • {todayProgram.theme}
              </span>
            </div>

            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              DAILY 20 Dashboard
            </h1>
            <p className="mt-1 text-xs font-bold tracking-widest text-emerald-300">
              {DAILY_20_TAGLINE}
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
              {todayProgram.focusSummary}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to={`/session/${todayProgram.dayId}`}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-6 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-300"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>Start DAILY 20</span>
              </Link>
              <Link
                to="/surya-namaskar"
                className="inline-flex items-center gap-2 rounded-xl border border-amber-400/35 bg-amber-500/10 px-4 py-3 text-sm font-semibold text-amber-200 transition hover:bg-amber-500/20"
              >
                <Sun className="h-4 w-4" />
                <span>Practice 12 Surya Poses</span>
              </Link>
            </div>
          </div>

          {/* Total Completion Percentage Ring */}
          <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-black/30 p-5 lg:col-span-4">
            <AnimatedCircularProgress
              progress={todayMetrics.completionPercentage / 100}
              size={148}
              strokeWidth={11}
              accentClass="text-emerald-400"
              label={`${todayMetrics.completionPercentage}%`}
              sublabel={`${todayMetrics.completedMinutesToday} / 20 MIN`}
            />
            <p className="mt-3 text-xs font-semibold text-slate-200">
              Total Completion Percentage
            </p>
            <p className="mt-0.5 text-[11px] text-slate-400">
              Only non-skipped sections count toward today&apos;s target
            </p>
          </div>
        </div>
      </RevealBlock>

      {/* Compact Surya Namaskar Feature Card */}
      <RevealBlock className="mt-6">
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-amber-400/30 bg-gradient-to-r from-[#17130d] via-[#10161d] to-[#0d151c] p-4 shadow-lg sm:flex-row sm:items-center sm:p-5">
          <div className="flex items-center gap-4">
            <img
              src="/images/surya-namaskar-guru-thumb.jpg"
              alt="Surya Namaskar Yoga Guru greeting in Pranamasana"
              width={220}
              height={340}
              loading="lazy"
              decoding="async"
              className="h-20 w-14 shrink-0 rounded-xl border border-amber-400/35 object-cover object-top shadow-md sm:h-24 sm:w-16"
            />
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-300">
                <Sun className="h-3 w-3" />
                Mandatory Daily Yoga Flow
              </span>
              <h2 className="mt-1.5 font-display text-lg font-extrabold text-white sm:text-xl">
                Surya Namaskar
              </h2>
              <p className="text-xs font-medium text-slate-300 sm:text-sm">
                12 positions • 5-minute daily practice
              </p>
            </div>
          </div>

          <Link
            to="/surya-namaskar"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-amber-400 px-5 py-2.5 text-xs font-bold text-slate-950 shadow-md shadow-amber-500/15 transition hover:bg-amber-300 sm:text-sm"
          >
            <span>Learn Now</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </RevealBlock>

      {/* Four Core Daily Sections with Individual Completion Indicators */}
      <StaggerGrid className="mt-8 grid gap-5 md:grid-cols-2">
        {/* 1. 5-minute Meditation and Pranayama */}
        <StaggerItem className="rounded-2xl border border-sky-400/25 bg-[#0d161e] p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/15 text-sky-300">
                <Wind className="h-5 w-5" />
              </span>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
                  00:00 – 05:00 • 5 Minutes
                </span>
                <h2 className="font-display text-lg font-bold text-white">
                  5-minute Meditation and Pranayama
                </h2>
              </div>
            </div>
            <StatusBadge status={mindfulnessStatus} partialText={mindfulnessPartial} />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-white">Pranayama</span>
                <span className="tabular-nums text-sky-300">2 min</span>
              </div>
              <p className="mt-1 text-[11px] text-slate-400">
                {t.pranayamaCompleted ? 'Completed today' : 'Gentle 4s in / 4s out breathing'}
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-white">Guided Meditation</span>
                <span className="tabular-nums text-sky-300">3 min</span>
              </div>
              <p className="mt-1 text-[11px] text-slate-400">
                {t.meditationCompleted ? 'Completed today' : 'Calm breath & body scan'}
              </p>
            </div>
          </div>
        </StaggerItem>

        {/* 2. 5-minute Surya Namaskar */}
        <StaggerItem className="rounded-2xl border border-amber-400/25 bg-[#0d161e] p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-500/15 text-amber-300">
                <Sun className="h-5 w-5" />
              </span>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                  05:00 – 10:00 • Mandatory Every Day
                </span>
                <h2 className="font-display text-lg font-bold text-white">
                  5-minute Surya Namaskar
                </h2>
              </div>
            </div>
            <StatusBadge status={t.sectionStatuses['surya-namaskar']} />
          </div>

          <p className="mt-3 text-xs leading-relaxed text-slate-300">
            Complete 12-position classical sequence taught individually step-by-step with beginner
            modifications, breathing guidance, and real male trainer demonstrations.
          </p>

          <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs">
            <span className="text-slate-400">12 poses • 5 guided rounds</span>
            <Link
              to="/surya-namaskar"
              className="inline-flex items-center gap-1 font-semibold text-amber-300 hover:text-amber-200"
            >
              <span>Review 12 Poses</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </StaggerItem>

        {/* 3. 8-minute Full-body Workout */}
        <StaggerItem className="rounded-2xl border border-emerald-400/25 bg-[#0d161e] p-6 md:col-span-2">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/15 text-emerald-300">
                <Dumbbell className="h-5 w-5" />
              </span>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                  10:00 – 18:00 • 4 Mandatory 2-Minute Zones
                </span>
                <h2 className="font-display text-lg font-bold text-white">
                  8-minute Full-body Workout
                </h2>
              </div>
            </div>
            <StatusBadge status={workoutStatus} partialText={workoutPartial} />
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {workoutSectionItems.map((section) => {
              const status = t.sectionStatuses[section.category];
              return (
                <div
                  key={section.id}
                  className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-white">{section.title}</span>
                      <span className="text-[11px] font-semibold tabular-nums text-emerald-300">
                        2 min
                      </span>
                    </div>
                    <ul className="mt-2 space-y-1 text-[11px] text-slate-300">
                      {section.exercises.map((ex) => (
                        <li key={ex.id}>• {ex.name}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-3 border-t border-white/10 pt-2">
                    <span
                      className={`text-[11px] font-semibold ${
                        status === 'completed'
                          ? 'text-emerald-300'
                          : status === 'skipped'
                            ? 'text-amber-300'
                            : 'text-slate-400'
                      }`}
                    >
                      {status === 'completed'
                        ? '✓ Completed (2 min)'
                        : status === 'skipped'
                          ? '↷ Skipped (0 min)'
                          : '○ Pending'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </StaggerItem>

        {/* 4. 2-minute Cooldown */}
        <StaggerItem className="rounded-2xl border border-teal-400/25 bg-[#0d161e] p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-teal-400/30 bg-teal-500/15 text-teal-300">
                <HeartPulse className="h-5 w-5" />
              </span>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-teal-300">
                  18:00 – 20:00 • 2 Minutes
                </span>
                <h2 className="font-display text-lg font-bold text-white">
                  2-minute Cooldown
                </h2>
              </div>
            </div>
            <StatusBadge status={t.sectionStatuses.cooldown} />
          </div>

          <p className="mt-3 text-xs leading-relaxed text-slate-300">
            Gentle whole-body recovery featuring relaxed breathing, soft shoulder movement, easy
            hip and leg stretching, and 30 seconds of calm relaxation.
          </p>
        </StaggerItem>

        {/* Quick Consistency & Streak Card */}
        <StaggerItem className="rounded-2xl border border-white/10 bg-[#0d161e] p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-white">
              Consistency &amp; Momentum
            </h2>
            <Link
              to="/progress"
              className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-300 hover:text-emerald-200"
            >
              <span>Detailed Progress</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
              <div className="flex items-center gap-1.5 text-[11px] text-amber-300">
                <Flame className="h-3.5 w-3.5" />
                <span>Streak</span>
              </div>
              <p className="mt-1 font-display text-xl font-extrabold tabular-nums text-white">
                {streak} days
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
              <div className="flex items-center gap-1.5 text-[11px] text-emerald-300">
                <Calendar className="h-3.5 w-3.5" />
                <span>This Week</span>
              </div>
              <p className="mt-1 font-display text-xl font-extrabold tabular-nums text-white">
                {weeklyConsistency.percentage}%
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
              <div className="flex items-center gap-1.5 text-[11px] text-sky-300">
                <TrendingUp className="h-3.5 w-3.5" />
                <span>Sessions</span>
              </div>
              <p className="mt-1 font-display text-xl font-extrabold tabular-nums text-white">
                {store.totalCompletedDailySessions}
              </p>
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0.8 }}
            animate={{ opacity: 1 }}
            className="mt-4 rounded-xl border border-white/10 bg-black/25 px-3.5 py-2.5 text-xs italic text-slate-300"
          >
            &ldquo;{MOTIVATION_QUOTES[0].quote}&rdquo;
          </motion.p>
        </StaggerItem>
      </StaggerGrid>
    </PageTransition>
  );
}
