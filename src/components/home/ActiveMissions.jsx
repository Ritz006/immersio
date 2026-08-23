import { Link } from 'react-router-dom'
import { MISSION } from '../../data/home'
import { ClockIcon, FlagIcon } from '../common/Icons'
import GlassCard from '../common/GlassCard'
import { PATHS } from '../../router/paths'

export default function ActiveMissions() {
  return (
    <section className="mt-10">
      <h2 className="mb-4 text-xl font-bold tracking-tight">Active Missions</h2>
      <GlassCard className="border-l-[3px] border-immersio p-5 sm:p-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <div className="flex items-center gap-3">
              <span className="text-immersio">
                <FlagIcon />
              </span>
              <h3 className="text-lg font-extrabold tracking-wide">
                {MISSION.title}
              </h3>
            </div>
            <p className="mt-3 text-sm leading-6 text-zinc-400">
              {MISSION.description}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <ClockIcon />
                {MISSION.endsIn}
              </span>
              <span className="text-zinc-600">•</span>
              <span className="font-bold text-immersio">{MISSION.reward}</span>
            </div>
          </div>

          <div className="w-full max-w-[220px] shrink-0">
            <div className="mb-2 flex justify-between text-xs text-zinc-400">
              <span>{MISSION.progressLabel}</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-immersio"
                style={{ width: `${MISSION.progress * 100}%` }}
              />
            </div>
            <Link
              to={PATHS.player}
              className="mt-4 inline-flex h-10 w-full items-center justify-center rounded-lg border border-white/20 bg-[#1a1e27] px-4 text-sm font-semibold text-white transition hover:border-white/40"
            >
              Resume Mission
            </Link>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
