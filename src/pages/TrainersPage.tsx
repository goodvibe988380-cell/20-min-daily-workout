import { Link } from 'react-router-dom';
import { Award, CheckCircle2, Mic, Play, ShieldCheck, UserCheck } from 'lucide-react';
import { TRAINER_LIST } from '../data/trainers';
import { TrainerVideoPlayer } from '../components/TrainerVideoPlayer';
import { WORKOUT_EXERCISES } from '../data/exercises';
import {
  PageTransition,
  RevealBlock,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';

export function TrainersPage() {
  const sampleExercise = WORKOUT_EXERCISES['wall-pushup-mods'];

  return (
    <PageTransition className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <RevealBlock className="rounded-3xl border border-white/15 bg-gradient-to-br from-[#0f1b24] via-[#0c141a] to-[#0a1015] p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300">
              <UserCheck className="h-3.5 w-3.5" />
              Real Male Instructors
            </span>
            <h1 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-4xl">
              Your Real Human Trainers
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              DAILY 20 keeps movement instruction simple and grounded—taught exclusively by real
              human male instructors. Cartoons, animated characters, and 3D human models are never
              used. Wherever a studio clip is not yet uploaded, the player clearly shows{' '}
              <strong>VIDEO COMING SOON</strong>.
            </p>
          </div>
          <Link
            to="/session"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-emerald-300"
          >
            <Play className="h-4 w-4 fill-current" />
            <span>Start DAILY 20</span>
          </Link>
        </div>
      </RevealBlock>

      {/* Trainer Roster */}
      <StaggerGrid className="mt-8 grid gap-6 md:grid-cols-3">
        {TRAINER_LIST.map((trainer) => (
          <StaggerItem
            key={trainer.id}
            className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0d151c] p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-500/10 font-display text-lg font-extrabold text-emerald-300">
                  {trainer.name
                    .replace('Coach ', '')
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </div>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-300">
                  {trainer.experienceYears} yrs experience
                </span>
              </div>

              <h2 className="mt-4 font-display text-xl font-bold text-white">{trainer.name}</h2>
              <p className="text-xs font-semibold text-emerald-300">{trainer.role}</p>
              <p className="mt-3 text-xs leading-relaxed text-slate-300">{trainer.bio}</p>

              <div className="mt-4 space-y-1.5 border-t border-white/10 pt-4">
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  <Award className="h-3.5 w-3.5 text-amber-300" /> Credentials
                </p>
                {trainer.credentials.map((cred) => (
                  <p key={cred} className="flex items-start gap-2 text-xs text-slate-200">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    <span>{cred}</span>
                  </p>
                ))}
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-white/10 bg-black/25 p-3.5 text-[11px] text-slate-300">
              <p className="flex items-start gap-2">
                <Mic className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
                <span>{trainer.voiceGuidanceStyle}</span>
              </p>
            </div>
          </StaggerItem>
        ))}
      </StaggerGrid>

      {/* Simple Demonstration Preview */}
      <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
        <RevealBlock className="space-y-4 lg:col-span-5">
          <h2 className="font-display text-2xl font-extrabold text-white">
            Simple, Real-Human Demonstrations
          </h2>
          <p className="text-sm text-slate-300">
            Every pose and workout block prioritizes clear posture cues, joint-safe beginner
            modifications, and straightforward instructor demonstrations without visual clutter.
          </p>

          <div className="rounded-xl border border-emerald-400/25 bg-emerald-500/10 p-4 text-xs text-emerald-100">
            <ShieldCheck className="mb-1 h-4 w-4 text-emerald-300" />
            <strong>Zero Cartoons or 3D Models:</strong> Real studio recordings plug straight into
            each exercise card. Unavailable recordings display <strong>VIDEO COMING SOON</strong>.
          </div>
        </RevealBlock>

        <RevealBlock delay={0.1} className="lg:col-span-7">
          <TrainerVideoPlayer
            title={`Sample Demonstration: ${sampleExercise.name}`}
            subtitle={sampleExercise.prescription}
            trainerId={sampleExercise.trainerId}
            videoUrl={sampleExercise.cameras.front}
          />
        </RevealBlock>
      </div>
    </PageTransition>
  );
}
