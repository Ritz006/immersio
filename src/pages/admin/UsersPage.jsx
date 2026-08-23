import { useMemo, useState } from 'react'
import GlassCard from '../../components/common/GlassCard'
import SectionHeader from '../../components/common/SectionHeader'
import PillTag from '../../components/common/PillTag'
import Button from '../../components/common/Button'
import DataTable from '../../components/admin/DataTable'
import FormInput from '../../components/common/FormInput'
import FormSelect from '../../components/common/FormSelect'
import { ADMIN_PARTICIPANTS } from '../../data/admin'

export default function UsersPage() {
  const [query, setQuery] = useState('')
  const [gender, setGender] = useState('')
  const [ageRange, setAgeRange] = useState('')

  const rows = useMemo(() => {
    return ADMIN_PARTICIPANTS.filter((row) => {
      const q = query.trim().toLowerCase()
      const matchesQuery =
        !q ||
        row.id.toLowerCase().includes(q) ||
        row.name.toLowerCase().includes(q)
      const matchesGender = !gender || row.gender === gender
      const age = row.age
      const matchesAge =
        !ageRange ||
        (ageRange === '18-24' && age >= 18 && age <= 24) ||
        (ageRange === '25-34' && age >= 25 && age <= 34) ||
        (ageRange === '35+' && age >= 35)
      return matchesQuery && matchesGender && matchesAge
    })
  }, [query, gender, ageRange])

  return (
    <div>
      <SectionHeader
        title="User MetaData"
        subtitle="Restricted participant demographics for IRB-compliant research use."
        action={<PillTag tone="coral">RESTRICTED: HIGH SENSITIVITY DATA</PillTag>}
      />

      <GlassCard className="p-5">
        <div className="mb-5 grid gap-3 md:grid-cols-[1fr_180px_180px]">
          <FormInput
            id="search"
            placeholder="Search participant ID or name"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <FormSelect id="gender" value={gender} onChange={(e) => setGender(e.target.value)}>
            <option value="">Gender</option>
            <option>Female</option>
            <option>Male</option>
            <option>Non-binary</option>
          </FormSelect>
          <FormSelect id="age" value={ageRange} onChange={(e) => setAgeRange(e.target.value)}>
            <option value="">Age Range</option>
            <option value="18-24">18–24</option>
            <option value="25-34">25–34</option>
            <option value="35+">35+</option>
          </FormSelect>
        </div>

        <DataTable
          rows={rows}
          columns={[
            { key: 'id', header: 'Participant ID', render: (r) => <span className="font-semibold">{r.id}</span> },
            { key: 'name', header: 'Subject Name' },
            { key: 'age', header: 'Age' },
            { key: 'gender', header: 'Gender' },
            {
              key: 'genres',
              header: 'Primary Music Preferences',
              render: (r) => (
                <div className="flex flex-wrap gap-1.5">
                  {r.genres.map((g) => (
                    <PillTag key={g} tone={g === 'Rock' || g === 'Ambient' ? 'coral' : 'teal'}>
                      {g}
                    </PillTag>
                  ))}
                </div>
              ),
            },
            {
              key: 'frequency',
              header: 'Listening Freq.',
              render: (r) => <PillTag tone="mute">{r.frequency}</PillTag>,
            },
            { key: 'status', header: 'Completion' },
          ]}
        />

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <Button variant="teal">Export Data</Button>
          <p className="text-xs text-zinc-500">1 — {rows.length} of {ADMIN_PARTICIPANTS.length}</p>
        </div>
      </GlassCard>
    </div>
  )
}
