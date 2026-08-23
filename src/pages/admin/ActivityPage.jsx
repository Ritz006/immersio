import { useMemo, useState } from 'react'
import GlassCard from '../../components/common/GlassCard'
import SectionHeader from '../../components/common/SectionHeader'
import DashboardCard from '../../components/admin/DashboardCard'
import DataTable from '../../components/admin/DataTable'
import FormInput from '../../components/common/FormInput'
import FormSelect from '../../components/common/FormSelect'
import { ADMIN_ACTIVITY, ADMIN_OVERVIEW } from '../../data/admin'

export default function ActivityPage() {
  const [query, setQuery] = useState('')
  const rows = useMemo(
    () =>
      ADMIN_ACTIVITY.filter(
        (row) =>
          !query ||
          row.participant.toLowerCase().includes(query.toLowerCase()) ||
          row.song.toLowerCase().includes(query.toLowerCase()),
      ),
    [query],
  )

  return (
    <div>
      <SectionHeader
        title="Listening Activity"
        subtitle="How participants interact with stimuli before submitting emotion labels."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-6">
        <DashboardCard label="AVG. COMPLETION" value={ADMIN_OVERVIEW.completion} />
        <DashboardCard label="AVG. LISTEN TIME" value={ADMIN_OVERVIEW.avgListen} />
        <DashboardCard label="AVG. PREP TIME" value="24s" />
        <DashboardCard label="AVG. TAGS/SONG" value="1.3" />
        <DashboardCard label="SKIP RATE">
          <p className="mt-3 text-3xl font-extrabold text-coral">8.4%</p>
        </DashboardCard>
        <DashboardCard label="ANNOTATION RATE">
          <p className="mt-3 text-3xl font-extrabold text-immersio">76.8%</p>
        </DashboardCard>
      </div>

      <GlassCard className="mt-8 p-5">
        <div className="mb-5 grid gap-3 md:grid-cols-4">
          <FormInput
            id="activity-search"
            placeholder="Select Participant or Song"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <FormSelect defaultValue="">
            <option value="">Participant</option>
            {ADMIN_ACTIVITY.map((r) => (
              <option key={r.id}>{r.participant}</option>
            ))}
          </FormSelect>
          <FormSelect defaultValue="">
            <option value="">Date Range</option>
            <option>Last 24h</option>
            <option>Last 7d</option>
          </FormSelect>
          <FormSelect defaultValue="">
            <option value="">Song</option>
            {ADMIN_ACTIVITY.map((r) => (
              <option key={r.song}>{r.song}</option>
            ))}
          </FormSelect>
        </div>

        <DataTable
          rows={rows}
          columns={[
            {
              key: 'participant',
              header: 'Participant',
              render: (r) => (
                <div>
                  <p className="font-semibold">{r.participant}</p>
                  <p className="text-xs text-zinc-500">{r.id}</p>
                </div>
              ),
            },
            {
              key: 'song',
              header: 'Song',
              render: (r) => (
                <div>
                  <p className="font-semibold">{r.song}</p>
                  <p className="text-xs text-zinc-500">{r.artist}</p>
                </div>
              ),
            },
            { key: 'listen', header: 'Listen Duration' },
            {
              key: 'viewed',
              header: '% Viewed',
              render: (r) => (
                <div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full rounded-full bg-immersio" style={{ width: `${r.viewed}%` }} />
                  </div>
                  <p className="mt-1 text-xs text-zinc-400">{r.viewed}%</p>
                </div>
              ),
            },
            { key: 'plays', header: 'Plays' },
            { key: 'annotations', header: 'Annotations' },
            { key: 'annotationTime', header: 'Annotation Time' },
            { key: 'lastActive', header: 'Last Active' },
          ]}
        />
      </GlassCard>
    </div>
  )
}
