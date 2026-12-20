import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { VideoOff } from 'lucide-react';
import { MALE_TRAINERS } from '../data/trainers';
import { EASE_CALM } from './MotionPrimitives';

interface TrainerVideoPlayerProps {
  title: string;
  subtitle?: string;
  trainerId: string;
  trainerName?: string;
  trainerRole?: string;
  avatarUrl?: string | null;
  videoUrl?: string | null;
  isPlaying?: boolean;
  syncTimeSeconds?: number;
  compact?: boolean;
}

export function TrainerVideoPlayer({
  title,
  trainerId,
  trainerName,
  videoUrl = null,
  isPlaying = false,
  syncTimeSeconds = 0,
}: TrainerVideoPlayerProps) {
  const [hasError, setHasError] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const trainer = MALE_TRAINERS[trainerId] ?? MALE_TRAINERS.arjun;
  const displayName = trainerName ?? trainer.name;
  const hasPlayableVideo = Boolean(videoUrl) && !hasError;

  useEffect(() => {
    setHasError(false);
  }, [videoUrl]);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl || !hasPlayableVideo) return;

    if (Math.abs(videoEl.currentTime - syncTimeSeconds) > 0.75) {
      try {
        videoEl.currentTime = syncTimeSeconds;
      } catch {
        // Ignore seek before metadata loaded
      }
    }

    if (isPlaying) {
      videoEl.play().catch(() => {});
    } else {
      videoEl.pause();
    }
  }, [hasPlayableVideo, isPlaying, syncTimeSeconds]);

  return (
    <div className="overflow-hidden rounded-2xl border border-[#174A35]/10 bg-[#E9F7EF]/60">
      {hasPlayableVideo && videoUrl ? (
        <motion.video
          key={videoUrl}
          ref={videoRef}
          src={videoUrl}
          playsInline
          muted
          loop
          initial={{ opacity: 0.4 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25, ease: EASE_CALM }}
          onError={() => setHasError(true)}
          className="aspect-video max-h-[280px] w-full object-cover"
        />
      ) : (
        <div className="flex min-h-[190px] flex-col items-center justify-center gap-2.5 px-6 py-8 text-center sm:min-h-[220px]">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#238B57] shadow-sm">
            <VideoOff className="h-5 w-5" />
          </span>
          <span className="rounded-full bg-white px-3 py-1 text-xs font-bold tracking-wider text-[#174A35] shadow-xs">
            VIDEO COMING SOON
          </span>
          <p className="font-display text-base font-bold text-[#174A35]">{title}</p>
          <p className="text-xs font-medium text-[#174A35]/65">{displayName}</p>
        </div>
      )}
    </div>
  );
}
