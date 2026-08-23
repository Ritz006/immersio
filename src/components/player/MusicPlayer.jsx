import { PauseIcon, PlayIcon, SkipIcon } from '../common/Icons'
import { formatTime } from '../../utils/format'

export default function MusicPlayer({
  track,
  playing,
  currentTime,
  duration,
  onToggle,
  onSeek,
  audioRef,
  compact = false,
}) {
  const max = duration || track.duration || 0
  const fill = max ? (currentTime / max) * 100 : 0

  return (
    <div>
      <audio ref={audioRef} src={track.audio} preload="metadata" className="hidden" />

      <div className={`relative ${compact ? 'max-w-[240px]' : 'max-w-[340px]'}`}>
        <div className="relative z-10 overflow-hidden rounded-2xl">
          <img src={track.art} alt={`${track.album} artwork`} className="aspect-square w-full object-cover" />
        </div>
        <div className={`absolute top-1/2 -right-8 z-0 hidden size-[68%] -translate-y-1/2 rounded-full border-[10px] border-zinc-800 bg-[radial-gradient(circle_at_center,#111_18%,#1c1c1c_19%,#111_42%,#2a2a2a_43%,#111_100%)] sm:block ${playing ? 'vinyl-playing' : ''}`} />
      </div>

      <p className="mt-6 text-[11px] font-bold tracking-[0.2em] text-zinc-500 uppercase">
        {track.album}
      </p>
      <h2 className="mt-1 text-3xl font-extrabold tracking-tight">{track.title}</h2>
      <p className="mt-1 text-sm text-zinc-400">{track.artists}</p>
      <div className="mt-3 flex gap-2">
        <span className="rounded-full border border-white/10 px-2.5 py-0.5 text-[10px] font-bold tracking-[0.12em] text-zinc-300 uppercase">
          {track.genre}
        </span>
        <span className="rounded-full border border-white/10 px-2.5 py-0.5 text-[10px] font-bold tracking-[0.12em] text-zinc-300">
          {track.year}
        </span>
      </div>

      <div className="mt-6 flex items-center justify-center gap-6">
        <button type="button" className="text-zinc-400 hover:text-white" aria-label="Previous">
          <SkipIcon flip />
        </button>
        <button
          type="button"
          onClick={onToggle}
          className="flex size-14 items-center justify-center rounded-full bg-immersio text-[#062623] shadow-[0_0_24px_rgba(62,232,216,0.35)]"
          aria-label={playing ? 'Pause' : 'Play'}
        >
          {playing ? <PauseIcon className="size-5" /> : <PlayIcon className="size-5" />}
        </button>
        <button type="button" className="text-zinc-400 hover:text-white" aria-label="Next">
          <SkipIcon />
        </button>
      </div>

      <div className="mt-5">
        <input
          type="range"
          min={0}
          max={max || 0}
          step={0.1}
          value={Math.min(currentTime, max || 0)}
          onChange={(e) => onSeek(Number(e.target.value))}
          className="immersio-range w-full"
          style={{ '--fill': `${fill}%` }}
        />
        <div className="mt-1 flex justify-between text-xs text-zinc-500">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(max)}</span>
        </div>
      </div>
    </div>
  )
}
