import { NavLink, Link } from 'react-router-dom'
import { useState } from 'react'
import { PATHS } from '../../router/paths'
import { RESEARCHER } from '../../data/home'
import { BellIcon, SearchIcon, ZapIcon } from '../common/Icons'

const navClass = ({ isActive }) =>
  `text-sm font-medium transition ${
    isActive
      ? 'text-immersio underline decoration-2 underline-offset-[14px]'
      : 'text-zinc-300 hover:text-white'
  }`

export default function Header() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [boosted, setBoosted] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)

  return (
    <header className="relative flex items-center justify-between gap-4 py-5">
      <Link
        to={PATHS.home}
        className="text-[15px] font-extrabold tracking-[0.28em] text-immersio"
      >
        IMMERSIO
      </Link>

      <nav className="hidden items-center gap-10 md:flex">
        <NavLink to={PATHS.admin} end className={navClass}>
          Dashboard
        </NavLink>
        <NavLink to={PATHS.player} className={navClass}>
          Player
        </NavLink>
        <NavLink to={PATHS.leaderboard} className={navClass}>
          LeaderBoard
        </NavLink>
      </nav>

      <div className="flex items-center gap-4 text-zinc-300">
        <button type="button" onClick={() => { setSearchOpen((open) => !open); setNotificationsOpen(false) }} className="hover:text-white" aria-label="Search">
          <SearchIcon />
        </button>
        <button type="button" onClick={() => setBoosted((active) => !active)} className={boosted ? 'text-immersio drop-shadow-[0_0_8px_rgba(62,232,216,.8)]' : 'text-immersio'} aria-label="Toggle focus boost" aria-pressed={boosted}>
          <ZapIcon className="size-5" />
        </button>
        <button type="button" onClick={() => { setNotificationsOpen((open) => !open); setSearchOpen(false) }} className="hover:text-white" aria-label="Notifications" aria-expanded={notificationsOpen}>
          <BellIcon />
        </button>
        <Link to={PATHS.profile} className="block">
          <img
            src={RESEARCHER.avatar}
            alt={RESEARCHER.name}
            className="size-8 rounded-full object-cover ring-1 ring-white/15"
          />
        </Link>
      </div>
      {searchOpen && <div className="absolute top-[72px] right-16 z-20 w-[min(320px,calc(100vw-2.5rem))] rounded-xl border border-white/10 bg-[#14171e]/95 p-3 shadow-2xl backdrop-blur"><input autoFocus placeholder="Search tracks, missions, or pages…" className="w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-immersio/60" /><p className="mt-2 text-[10px] text-zinc-500">Try “Neon Tides” or “Leaderboard”</p></div>}
      {notificationsOpen && <div className="absolute top-[72px] right-10 z-20 w-[min(340px,calc(100vw-2.5rem))] rounded-xl border border-white/10 bg-[#14171e]/95 p-4 shadow-2xl backdrop-blur"><div className="flex items-center justify-between"><p className="font-bold">Notifications</p><span className="text-xs text-immersio">2 new</span></div><div className="mt-3 space-y-3 text-sm"><p className="rounded-lg bg-immersio/10 p-3">Your 14-day annotation streak is active.</p><p className="rounded-lg bg-white/[.04] p-3 text-zinc-300">New high-complexity tracks are available.</p></div></div>}
      {boosted && <span className="absolute -bottom-1 right-20 rounded-full bg-immersio/15 px-2 py-1 text-[10px] font-bold text-immersio">2× XP focus boost active</span>}
    </header>
  )
}
