# DAILY 20 – 20 MINUTES. ONE HEALTHIER YOU.

Frontend-only daily guided wellness web application built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion.

## Exact 20-Minute Daily Routine (`20:00`)

1. **Meditation & Pranayama (5 minutes — `00:00–05:00`)**
   - `00:00–02:00`: Beginner-friendly equal gentle Pranayama (4s inhale / 4s exhale, zero forced breath retention)
   - `02:00–05:00`: Guided Mindful Meditation & body scan
2. **Surya Namaskar (5 minutes — `05:00–10:00`)**
   - Mandatory every day and across all 7 days of the weekly program
   - Step-by-step teaching for all 12 positions in order before starting the 5-minute guided practice
3. **Full-Body Workout (8 minutes — `10:00–18:00`)**
   - `10:00–12:00`: Shoulders & Arms (2 min)
   - `12:00–14:00`: Stomach & Core (2 min)
   - `14:00–16:00`: Back (2 min)
   - `16:00–18:00`: Hips & Legs (2 min)
   - Exercises rotate daily Monday–Sunday while preserving all 4 body-area categories
4. **Cooldown (2 minutes — `18:00–20:00`)**
   - Relaxed breathing, gentle shoulder movement, gentle hip/leg stretching, and relaxation

## Real Male Trainers

- Displays simple, single-view demonstrations led by real human male instructors.
- Strictly avoids cartoons, animated human characters, and 3D human models.
- Displays an explicit **VIDEO COMING SOON** state when a studio `.mp4` recording is not yet attached in `src/data/suryaNamaskar.ts`, `src/data/exercises.ts`, or `src/data/meditationPranayama.ts`.

## Local Persistence

All progress (Meditation minutes, Pranayama minutes, Surya Namaskar minutes, Full-body workout minutes, Cooldown minutes, Total completed daily sessions, Weekly consistency, and Streak) is stored client-side in `localStorage` (`daily20_progress_v1`). Skipped sections are never counted as completed.

## Commands

```bash
npm install
npm run dev
npm test
npm run build
```
