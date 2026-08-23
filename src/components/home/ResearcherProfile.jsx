import { RESEARCHER } from '../../data/home'
import { CheckCircleIcon, FlameIcon } from '../common/Icons'
import GlassCard from '../common/GlassCard'
import ProfileStatTile from './ProfileStatTile'

const badges = [
  'bg-immersio',
  'bg-coral',
  'bg-zinc-500',
]

export default function ResearcherProfile() {
  return (
    <GlassCard className="p-6">
      <p className="text-[11px] font-bold tracking-[0.2em] text-zinc-500">
        RESEARCHER PROFILE
      </p>

      <div className="mt-5 flex items-center gap-3">
        <img
          src={RESEARCHER.avatar}
          alt={RESEARCHER.name}
          className="size-14 rounded-full object-cover"
        />
        <div>
          <p className="text-lg font-bold">{RESEARCHER.name}</p>
          <p className="text-sm font-medium text-immersio">{RESEARCHER.title}</p>
        </div>
      </div>

      <div className="mt-6">
        <div className="flex items-center justify-between text-xs">
          <span className="text-zinc-300">Next Rank: {RESEARCHER.nextRank}</span>
          <span className="text-zinc-500">{RESEARCHER.xpNeeded}</span>
        </div>
        <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-immersio"
            style={{ width: `${RESEARCHER.rankProgress * 100}%` }}
          />
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <ProfileStatTile
          icon={<FlameIcon className="size-4 text-coral" />}
          value={RESEARCHER.streak}
          label="DAY STREAK"
        />
        <ProfileStatTile
          icon={<CheckCircleIcon className="size-4 text-immersio" />}
          value={RESEARCHER.annotations}
          label="TOTAL ANNOTATIONS"
        />
      </div>

      <p className="mt-6 text-[11px] font-bold tracking-[0.16em] text-zinc-500">
        RECENT BADGES
      </p>
      <div className="mt-3 flex gap-3">
        {badges.map((color) => (
          <span
            key={color}
            className={`size-9 rounded-full ${color} opacity-90`}
          />
        ))}
      </div>
    </GlassCard>
  )
}
