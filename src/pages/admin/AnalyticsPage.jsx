import GlassCard from '../../components/common/GlassCard'
import SectionHeader from '../../components/common/SectionHeader'
import DashboardCard from '../../components/admin/DashboardCard'
import BarChart from '../../components/admin/BarChart'
import DataTable from '../../components/admin/DataTable'
import { ADMIN_ANNOTATIONS, ADMIN_OVERVIEW, NAVARASA_DIST } from '../../data/admin'
import { NAVARASA } from '../../constants/annotationTypes'

const valenceBuckets = [
  { label: 'Very negative', value: 6, color: '#e45b52' },
  { label: 'Negative', value: 11, color: '#f87171' },
  { label: 'Neutral', value: 18, color: '#94a3b8' },
  { label: 'Positive', value: 24, color: '#2dd4bf' },
  { label: 'Very positive', value: 14, color: '#3ee8d8' },
]

const arousalBuckets = [
  { label: 'Calm', value: 9, color: '#64748b' },
  { label: 'Low', value: 13, color: '#94a3b8' },
  { label: 'Moderate', value: 21, color: '#2dd4bf' },
  { label: 'High', value: 19, color: '#e45b52' },
  { label: 'Excited', value: 10, color: '#fb7185' },
]

const listenBuckets = [
  { label: '30s window', value: 16, color: '#3ee8d8' },
  { label: '1 min', value: 22, color: '#2dd4bf' },
  { label: '2 min', value: 28, color: '#e45b52' },
  { label: 'Full track', value: 12, color: '#a78bfa' },
]

export default function AnalyticsPage() {
  const rasaItems = NAVARASA_DIST.map((item) => ({
    ...item,
    color: NAVARASA.find((r) => r.name === item.label)?.color,
  }))

  return (
    <div>
      <SectionHeader
        title="Analytics"
        subtitle="Chart-ready distributions for emotion, Navarasa, valence, arousal, and listening behavior."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <DashboardCard label="PARTICIPANTS" value={ADMIN_OVERVIEW.participants} />
        <DashboardCard label="ANNOTATIONS" value={ADMIN_OVERVIEW.annotations} />
        <DashboardCard label="AVG LISTEN TIME" value={ADMIN_OVERVIEW.avgListen} />
        <DashboardCard label="COMPLETION RATE" value={ADMIN_OVERVIEW.completion} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <GlassCard className="p-5">
          <p className="mb-4 text-[11px] font-bold tracking-[0.16em] text-zinc-500">
            NAVARASA DISTRIBUTION
          </p>
          <BarChart items={rasaItems} />
        </GlassCard>
        <GlassCard className="p-5">
          <p className="mb-4 text-[11px] font-bold tracking-[0.16em] text-zinc-500">
            EMOTION DISTRIBUTION
          </p>
          <BarChart
            items={[
              { label: 'Energetic', value: 28, color: '#e45b52' },
              { label: 'Happy', value: 19, color: '#3ee8d8' },
              { label: 'Sad', value: 11, color: '#60a5fa' },
              { label: 'Calm', value: 17, color: '#94a3b8' },
              { label: 'Tense', value: 9, color: '#a78bfa' },
            ]}
          />
        </GlassCard>
        <GlassCard className="p-5">
          <p className="mb-4 text-[11px] font-bold tracking-[0.16em] text-zinc-500">
            VALENCE DISTRIBUTION
          </p>
          <BarChart items={valenceBuckets} />
        </GlassCard>
        <GlassCard className="p-5">
          <p className="mb-4 text-[11px] font-bold tracking-[0.16em] text-zinc-500">
            AROUSAL DISTRIBUTION
          </p>
          <BarChart items={arousalBuckets} />
        </GlassCard>
      </div>

      <GlassCard className="mt-6 p-5">
        <p className="mb-4 text-[11px] font-bold tracking-[0.16em] text-zinc-500">
          LISTENING BEHAVIOR
        </p>
        <BarChart items={listenBuckets} />
      </GlassCard>

      <GlassCard className="mt-6 p-5">
        <p className="mb-4 text-[11px] font-bold tracking-[0.16em] text-zinc-500">
          RECENT ANNOTATIONS
        </p>
        <DataTable
          rows={ADMIN_ANNOTATIONS}
          columns={[
            { key: 'song', header: 'Song' },
            { key: 'emotion', header: 'Emotion' },
            { key: 'valence', header: 'Valence' },
            { key: 'arousal', header: 'Arousal' },
            { key: 'timestamp', header: 'Timestamp' },
          ]}
        />
      </GlassCard>
    </div>
  )
}
