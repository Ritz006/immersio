import { Link } from 'react-router-dom'
import GlassCard from '../common/GlassCard'
import { PlayIcon } from '../common/Icons'
import { PATHS } from '../../router/paths'

export default function QueueTrackCard({ track }) {
  return (
    <GlassCard className="flex items-center gap-4 px-3 py-3">
      <Link
        to={PATHS.player}
        className="relative size-12 shrink-0 overflow-hidden rounded-lg"
        aria-label={`Play ${track.title}`}
      >
        <img src={track.art} alt="" className="size-full object-cover" />
        <span className="absolute inset-0 flex items-center justify-center bg-black/45">
          <span className="flex size-6 items-center justify-center rounded-full bg-white/90 text-[#062623]">
            <PlayIcon className="size-2.5 translate-x-px" />
          </span>
        </span>
      </Link>
      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold text-white">{track.title}</p>
        <p className="mt-0.5 text-sm text-zinc-500">{track.meta}</p>
      </div>
      <span
        className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
          track.xpTone === 'coral'
            ? 'bg-coral/20 text-coral'
            : 'bg-immersio/15 text-immersio'
        }`}
      >
        {track.xp}
      </span>
    </GlassCard>
  )
}
