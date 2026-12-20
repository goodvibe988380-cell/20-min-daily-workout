import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { SURYA_NAMASKAR_POSES } from '../data/suryaNamaskar';
import { EASE_CALM } from '../components/MotionPrimitives';

export function SuryaNamaskarPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#174A35] sm:text-4xl">
            Surya Namaskar
          </h1>
          <p className="mt-1 text-sm font-medium text-[#174A35]/70">
            12 poses • 5 minutes daily
          </p>
        </div>

        <Link
          to="/session?autostart=1"
          className="inline-flex items-center gap-2 rounded-2xl bg-[#238B57] px-6 py-3.5 text-sm font-extrabold text-white shadow-md shadow-[#238B57]/20 transition hover:bg-[#174A35]"
        >
          <Play className="h-4 w-4 fill-current" />
          <span>START MY 20 MINUTES</span>
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {SURYA_NAMASKAR_POSES.map((pose, idx) => (
          <motion.article
            key={pose.position}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.03, ease: EASE_CALM }}
            whileHover={{ y: -3 }}
            className="flex flex-col overflow-hidden rounded-2xl border border-[#174A35]/8 bg-[#FFFFFF] shadow-[0_8px_28px_-16px_rgba(23,74,53,0.16)]"
          >
            <div className="relative bg-[#FAF5EC] p-2">
              <span className="absolute top-3 left-3 flex h-7 w-7 items-center justify-center rounded-full bg-[#238B57] font-display text-xs font-extrabold text-white shadow-xs">
                {pose.position}
              </span>
              <img
                src={pose.imageUrl}
                alt={`Pose ${pose.position}: ${pose.sanskritName}`}
                loading={idx < 4 ? 'eager' : 'lazy'}
                decoding="async"
                className="mx-auto h-40 w-full rounded-xl object-contain"
              />
            </div>

            <div className="flex flex-1 flex-col p-4">
              <h2 className="font-display text-base font-extrabold text-[#174A35]">
                {pose.sanskritName}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#174A35]/75">
                {pose.shortInstruction}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
