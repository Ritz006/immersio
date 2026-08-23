import { Link, NavLink } from 'react-router-dom'
import { PATHS } from '../../router/paths'
import {
  ChartIcon,
  GearIcon,
  HeadphonesIcon,
  LayoutIcon,
  NoteIcon,
  SparkIcon,
  UploadIcon,
  UserIcon,
} from '../common/Icons'

const items = [
  { to: PATHS.adminDashboard, label: 'Overview', icon: LayoutIcon, end: true },
  { to: PATHS.adminParticipants, label: 'Dataset Management', icon: UserIcon },
  { to: PATHS.adminUpload, label: 'Upload Recordings', icon: UploadIcon },
  { to: PATHS.adminActivity, label: 'Listening Activity', icon: HeadphonesIcon },
  { to: PATHS.adminAnnotations, label: 'Song Annotations', icon: NoteIcon },
  { to: PATHS.adminAnalytics, label: 'Analytics', icon: ChartIcon },
  { to: PATHS.adminSettings, label: 'Settings', icon: GearIcon },
]

export default function Sidebar({ mobile = false }) {
  if (mobile) {
    return (
      <nav className="flex gap-2 overflow-x-auto pb-2">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${
                isActive ? 'bg-coral text-white' : 'bg-white/5 text-zinc-400'
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    )
  }

  return (
    <aside className="flex h-full min-h-svh w-[250px] shrink-0 flex-col border-r border-white/10 bg-[#0a0c10] px-4 py-6">
      <div>
        <Link to={PATHS.home} className="text-[13px] font-extrabold tracking-[0.28em] text-immersio">
          IMMERSIO
        </Link>
        <p className="mt-3 flex items-center gap-1.5 text-[10px] font-bold tracking-[0.16em] text-zinc-500">
          <SparkIcon className="size-3 text-violet-400" />
          ADMIN CONSOLE / RESEARCH MODE
        </p>
      </div>

      <nav className="mt-8 flex flex-1 flex-col gap-1">
        {items.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-coral text-white'
                    : 'text-zinc-400 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              <Icon className="size-4" />
              {item.label}
            </NavLink>
          )
        })}
      </nav>

      <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
        <div className="flex size-9 items-center justify-center rounded-full bg-immersio/20 text-xs font-bold text-immersio">
          AV
        </div>
        <div>
          <p className="text-sm font-semibold">Dr. A. Vance</p>
          <p className="text-[11px] text-zinc-500">Lead Researcher</p>
        </div>
      </div>
    </aside>
  )
}
