import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Calendar,
  ChevronDown,
  ChevronUp,
  Clock,
  Play,
  ShieldCheck,
  Sparkles,
  Sun,
} from 'lucide-react';
import { WEEKLY_PROGRAMS, getTodayDayId } from '../data/weeklyProgram';
import { MALE_TRAINERS } from '../data/trainers';
import { formatSeconds } from '../utils/time';
import { TrainerVideoPlayer } from '../components/TrainerVideoPlayer';
import { EASE_CALM, PageTransition, RevealBlock } from '../components/MotionPrimitives';
import type { DayId, ExerciseItem } from '../types/routine';

export function WeeklyProgramsPage() {
  const todayId = getTodayDayId();
  const [selectedDayId, setSelectedDayId] = useState<DayId>(todayId);
  const [expandedExerciseId, setExpandedExerciseId] = useState<string | null>(null);

  const selectedDay =
    WEEKLY_PROGRAMS.find((d) => d.dayId === selectedDayId) ?? WEEKLY_PROGRAMS[0];

  const handleToggleExercise = (ex: ExerciseItem) => {
    setExpandedExerciseId((prev) => (prev === ex.id ? null : ex.id));
  };

  return (
    <PageTransition className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <RevealBlock className="rounded-3xl border border-white/15 bg-gradient-to-br from-[#0f1a22] via-[#0c141a] to-[#0a1015] p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300">
              <Calendar className="h-3.5 w-3.5" />
              7-Day Weekly Program • Fixed 20 Minutes Daily
            </span>
            <h1 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-4xl">
              Weekly Routine Schedule
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Every day preserves the mandatory 20-minute structure—Meditation &amp; Pranayama (5m),
              Surya Namaskar (5m), all four Full-Body Workout zones (2m each = 8m), and Cooldown
              (2m)—while rotating exercises daily for balanced progress.
            </p>
          </div>

          <Link
            to={`/session/${selectedDay.dayId}`}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-emerald-300"
          >
            <Play className="h-4 w-4 fill-current" />
            <span>Start {selectedDay.dayLabel}&apos;s 20-Min Session</span>
          </Link>
        </div>

        {/* Day Selector Tabs */}
        <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-7">
          {WEEKLY_PROGRAMS.map((day) => {
            const active = day.dayId === selectedDay.dayId;
            const isToday = day.dayId === todayId;
            return (
              <motion.button
                key={day.dayId}
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  setSelectedDayId(day.dayId);
                  setExpandedExerciseId(null);
                }}
                className={`rounded-xl border px-3 py-2.5 text-left transition ${active
                  ? 'border-emerald-400 bg-emerald-500/15 text-white'
                  : 'border-white/10 bg-black/25 text-slate-300 hover:border-white/25'
                  }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-xs font-bold">{day.shortLabel}</span>
                  {isToday ? (
                    <span className="rounded bg-emerald-400/20 px-1.5 py-0.5 text-[9px] font-bold text-emerald-300">
                      TODAY
                    </span>
                  ) : null}
                </div>
                <p className="mt-1 line-clamp-1 text-[11px] text-slate-400">{day.theme}</p>
              </motion.button>
            );
          })}
        </div>
      </RevealBlock>

      {/* Selected Day Full 7-Section Blueprint */}
      <motion.div
        key={selectedDay.dayId}
        initial={{ opacity: 0.35, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: EASE_CALM }}
        className="mt-8 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0d151c] px-5 py-4">
          <div>
            <h2 className="font-display text-xl font-extrabold text-white">
              {selectedDay.dayLabel} — {selectedDay.theme}
            </h2>
            <p className="mt-1 text-xs text-slate-300">{selectedDay.focusSummary}</p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-2 text-xs font-bold tabular-nums text-emerald-300">
            <Clock className="h-4 w-4" />
            <span>Fixed Duration: {selectedDay.totalDurationSeconds / 60} Minutes</span>
          </div>
        </div>

        <div className="space-y-4">
          {selectedDay.sections.map((section, idx) => {
            const trainer = MALE_TRAINERS[section.trainerId] ?? MALE_TRAINERS.arjun;
            return (
              <div
                key={section.id}
                className="rounded-2xl border border-white/10 bg-[#0d151c] p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-lg bg-white/5 px-2.5 py-1 text-xs font-bold tabular-nums text-slate-200">
                        {formatSeconds(section.startTimeSeconds)} –{' '}
                        {formatSeconds(section.endTimeSeconds)}
                      </span>
                      <span className="text-xs font-semibold text-emerald-300">
                        {section.durationSeconds / 60} min
                      </span>
                      {section.category === 'surya-namaskar' ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/35 bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-bold text-amber-300">
                          <Sun className="h-3 w-3" />
                          MANDATORY DAILY SEQUENCE
                        </span>
                      ) : null}
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-white">
                      {idx + 1}. {section.title}
                    </h3>
                    <p className="text-xs text-slate-300">{section.subtitle}</p>
                  </div>

                  <span className="text-xs text-slate-400">
                    Instructor: <strong className="text-slate-200">{trainer.name}</strong>
                  </span>
                </div>

                {section.category === 'surya-namaskar' ? (
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-400/25 bg-amber-500/10 p-3.5 text-xs text-amber-100">
                    <span>
                      Includes all 12 classical positions (Pranamasana through Pranamasana) every
                      single day—never skipped or substituted.
                    </span>
                    <Link
                      to="/surya-namaskar"
                      className="font-bold text-amber-300 hover:text-amber-200"
                    >
                      Inspect 12 Poses →
                    </Link>
                  </div>
                ) : null}

                {section.exercises.length > 0 ? (
                  <div className="mt-4 grid gap-3 md:grid-cols-2">
                    {section.exercises.map((ex) => {
                      const expanded = expandedExerciseId === ex.id;
                      return (
                        <div
                          key={ex.id}
                          className="rounded-xl border border-white/10 bg-black/30 p-4"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h4 className="font-display text-sm font-bold text-white">
                                {ex.name}
                              </h4>
                              <p className="mt-0.5 text-[11px] font-medium text-emerald-300">
                                {ex.durationSeconds}s • {ex.prescription}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleToggleExercise(ex)}
                              className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-slate-200 hover:bg-white/10"
                            >
                              <span>{expanded ? 'Hide Details' : 'Form & Guide'}</span>
                              {expanded ? (
                                <ChevronUp className="h-3.5 w-3.5" />
                              ) : (
                                <ChevronDown className="h-3.5 w-3.5" />
                              )}
                            </button>
                          </div>
                          <p className="mt-2 text-xs text-slate-300">{ex.summary}</p>

                          <AnimatePresence>
                            {expanded ? (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="mt-4 space-y-3 overflow-hidden border-t border-white/10 pt-4 text-xs"
                              >
                                <TrainerVideoPlayer
                                  title={ex.name}
                                  subtitle={ex.prescription}
                                  trainerId={ex.trainerId}
                                  videoUrl={ex.cameras.front ?? ex.cameras.side}
                                  compact
                                />
                                <div>
                                  <p className="flex items-center gap-1 font-bold text-emerald-300">
                                    <ShieldCheck className="h-3.5 w-3.5" /> Correct Form
                                  </p>
                                  <ul className="mt-1 space-y-1 text-slate-200">
                                    {ex.correctForm.map((c) => (
                                      <li key={c}>• {c}</li>
                                    ))}
                                  </ul>
                                </div>
                                <div className="rounded-lg border border-emerald-400/25 bg-emerald-500/10 p-2.5 text-emerald-100">
                                  <strong className="inline-flex items-center gap-1 text-emerald-300">
                                    <Sparkles className="h-3 w-3" /> Beginner Modification:
                                  </strong>{' '}
                                  {ex.beginnerModification}
                                </div>
                                <p className="text-amber-200">
                                  <strong>Safety: </strong>
                                  {ex.safetyInformation}
                                </p>
                              </motion.div>
                            ) : null}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </motion.div>
    </PageTransition>
  );
}
