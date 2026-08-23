import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PageLayout from '../../components/layout/PageLayout'
import GlassCard from '../../components/common/GlassCard'
import Button from '../../components/common/Button'
import SectionHeader from '../../components/common/SectionHeader'
import { useSession } from '../../hooks/useSession'
import { PATHS } from '../../router/paths'

const FAMILIARITY = [
  'Very Familiar',
  'Familiar',
  'Somewhat Familiar',
  'Not Familiar',
  'Never Heard Before',
  'Not Sure',
]

const HEARD = ['Yes', 'No', 'Not Sure']
const SIMILAR = ['Daily', 'Weekly', 'Monthly', 'Rarely', 'First Time']
const ARTIST = [
  'I recognize the artist clearly',
  'The artist seems familiar',
  'I do not recognize the artist',
]

function ChoiceGrid({ options, value, onChange, columns = 'grid-cols-1 sm:grid-cols-3' }) {
  return (
    <div className={`grid gap-3 ${columns}`}>
      {options.map((option) => {
        const on = value === option
        return (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            className={`rounded-2xl border px-4 py-4 text-left text-sm font-semibold transition ${
              on
                ? 'border-immersio bg-immersio/10 text-white shadow-[0_0_24px_rgba(62,232,216,0.18)]'
                : 'border-white/10 bg-[#10131a] text-zinc-300 hover:border-white/25'
            }`}
          >
            {option}
          </button>
        )
      })}
    </div>
  )
}

export default function SongContextPage() {
  const navigate = useNavigate()
  const { session, updateSession } = useSession()
  const [form, setForm] = useState(
    session.familiarity ?? {
      heardBefore: 'Yes',
      familiarity: 'Somewhat Familiar',
      similarFrequency: 'Rarely',
      artistRecognition: 'I do not recognize the artist',
    },
  )
  const [error, setError] = useState('')

  function setField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  function continueFlow() {
    if (
      !form.heardBefore ||
      !form.familiarity ||
      !form.similarFrequency ||
      !form.artistRecognition
    ) {
      setError('Please answer every familiarity question.')
      return
    }
    updateSession({ familiarity: form, submittedAt: new Date().toISOString() })
    navigate(PATHS.submissionComplete)
  }

  return (
    <PageLayout>
      <SectionHeader
        title="Song Context"
        subtitle="Report prior exposure before you annotate. Familiarity is a known confound in music emotion research."
      />
      <div className="space-y-6">
        <GlassCard className="p-6 sm:p-8">
          <h2 className="text-lg font-bold">1. How familiar are you with this song?</h2>
          <div className="mt-4">
            <ChoiceGrid
              options={FAMILIARITY}
              value={form.familiarity}
              onChange={(v) => setField('familiarity', v)}
              columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
            />
          </div>
        </GlassCard>

        <GlassCard className="p-6 sm:p-8">
          <h2 className="text-lg font-bold">2. Have you heard this song before?</h2>
          <div className="mt-4">
            <ChoiceGrid options={HEARD} value={form.heardBefore} onChange={(v) => setField('heardBefore', v)} />
          </div>
        </GlassCard>

        <GlassCard className="p-6 sm:p-8">
          <h2 className="text-lg font-bold">3. How often do you listen to similar music?</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {SIMILAR.map((option) => {
              const on = form.similarFrequency === option
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setField('similarFrequency', option)}
                  className={`rounded-full border px-4 py-2 text-sm font-semibold ${
                    on
                      ? 'border-immersio bg-immersio text-[#062623]'
                      : 'border-white/10 text-zinc-300'
                  }`}
                >
                  {option}
                </button>
              )
            })}
          </div>
        </GlassCard>

        <GlassCard className="p-6 sm:p-8">
          <h2 className="text-lg font-bold">4. Do you recognize the artist?</h2>
          <div className="mt-4">
            <ChoiceGrid
              options={ARTIST}
              value={form.artistRecognition}
              onChange={(v) => setField('artistRecognition', v)}
            />
          </div>
        </GlassCard>

        {error ? <p className="text-sm text-coral">{error}</p> : null}

        <div className="flex justify-end">
          <Button variant="teal" onClick={continueFlow}>
            Submit Session →
          </Button>
        </div>
      </div>
    </PageLayout>
  )
}
