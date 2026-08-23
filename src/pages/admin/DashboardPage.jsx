import { Link } from 'react-router-dom'
import GlassCard from '../../components/common/GlassCard'
import SectionHeader from '../../components/common/SectionHeader'
import DashboardCard from '../../components/admin/DashboardCard'
import { HeadphonesIcon, NoteIcon, UserIcon } from '../../components/common/Icons'
import { ADMIN_OVERVIEW } from '../../data/admin'
import { PATHS } from '../../router/paths'

const actions = [
  {
    title: 'User MetaData',
    copy: 'User metadata & profile.',
    to: PATHS.adminParticipants,
    label: 'VIEW PARTICIPANTS',
    icon: UserIcon,
  },
  {
    title: 'Listening Activity',
    copy: 'Track how long users listen and annotate.',
    to: PATHS.adminActivity,
    label: 'VIEW ACTIVITY',
    icon: HeadphonesIcon,
  },
  {
    title: 'Song Annotations',
    copy: 'Compare how participants annotate the same song.',
    to: PATHS.adminAnnotations,
    label: 'VIEW ANNOTATIONS',
    icon: NoteIcon,
  },
]

export default function DashboardPage() {
  return (
    <div>
      <SectionHeader
        title="Dataset Management"
        subtitle="Scientific visualization and quality control of the Navarasa dataset."
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <DashboardCard label="TOTAL PARTICIPANTS" value={ADMIN_OVERVIEW.participants} icon={<UserIcon />} />
        <DashboardCard label="TOTAL SONGS" value={ADMIN_OVERVIEW.songs} icon={<NoteIcon />} />
        <DashboardCard label="ANNOTATIONS" value={ADMIN_OVERVIEW.annotations} icon={<HeadphonesIcon />} />
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {actions.map((item) => {
          const Icon = item.icon
          return (
            <GlassCard key={item.title} className="flex flex-col p-6">
              <div className="flex size-12 items-center justify-center rounded-full border border-white/10 text-immersio">
                <Icon />
              </div>
              <h2 className="mt-5 text-xl font-bold">{item.title}</h2>
              <p className="mt-2 flex-1 text-sm text-zinc-400">{item.copy}</p>
              <Link
                to={item.to}
                className="mt-6 inline-flex h-10 items-center justify-center rounded-lg border border-white/20 text-[11px] font-bold tracking-[0.14em]"
              >
                {item.label}
              </Link>
            </GlassCard>
          )
        })}
      </div>
    </div>
  )
}
