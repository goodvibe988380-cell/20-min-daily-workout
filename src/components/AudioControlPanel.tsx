import { Bell, Mic, Volume2, VolumeX } from 'lucide-react';
import { playBreathTone, type AudioSettings } from '../utils/audioCue';

interface AudioControlPanelProps {
  settings: AudioSettings;
  onChange: (next: AudioSettings) => void;
  audioRecordingUrl?: string | null;
  trainerName?: string;
}

export function AudioControlPanel({
  settings,
  onChange,
  audioRecordingUrl = null,
  trainerName = 'Coach Arjun Rao',
}: AudioControlPanelProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#0d151c] p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onChange({ ...settings, muted: !settings.muted })}
            aria-label={settings.muted ? 'Unmute audio' : 'Mute audio'}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border transition ${
              settings.muted
                ? 'border-rose-400/40 bg-rose-500/15 text-rose-300'
                : 'border-sky-400/40 bg-sky-500/15 text-sky-300 hover:bg-sky-500/25'
            }`}
          >
            {settings.muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
          <div>
            <p className="text-xs font-semibold text-white">Guided Audio Controls</p>
            <p className="text-[11px] text-slate-400">
              {audioRecordingUrl
                ? `Studio male voice active (${trainerName})`
                : `${trainerName} studio voice track pending • Gentle chime & cue assist ready`}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() =>
              onChange({ ...settings, chimesEnabled: !settings.chimesEnabled })
            }
            aria-pressed={settings.chimesEnabled}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
              settings.chimesEnabled
                ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
                : 'border-white/10 bg-white/5 text-slate-400'
            }`}
          >
            <Bell className="h-3.5 w-3.5" />
            Breath Chimes
          </button>

          <button
            type="button"
            onClick={() =>
              onChange({ ...settings, voiceCuesEnabled: !settings.voiceCuesEnabled })
            }
            aria-pressed={settings.voiceCuesEnabled}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
              settings.voiceCuesEnabled
                ? 'border-sky-400/40 bg-sky-500/15 text-sky-300'
                : 'border-white/10 bg-white/5 text-slate-400'
            }`}
          >
            <Mic className="h-3.5 w-3.5" />
            Voice Cues
          </button>

          <button
            type="button"
            onClick={() => playBreathTone('section-bell', { ...settings, muted: false, chimesEnabled: true })}
            className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-white/10"
          >
            Test Bell
          </button>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-3">
        <span className="text-[11px] text-slate-400">Volume</span>
        <input
          type="range"
          min={0}
          max={100}
          value={settings.muted ? 0 : Math.round(settings.volume * 100)}
          aria-label="Audio volume"
          onChange={(e) => {
            const val = Number(e.target.value) / 100;
            onChange({ ...settings, volume: val, muted: val === 0 });
          }}
          className="h-1.5 flex-1 cursor-pointer accent-emerald-400"
        />
        <span className="w-10 text-right text-[11px] font-medium tabular-nums text-slate-300">
          {settings.muted ? 'Muted' : `${Math.round(settings.volume * 100)}%`}
        </span>
      </div>
    </div>
  );
}
