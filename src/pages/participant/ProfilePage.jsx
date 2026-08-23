import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PageLayout from '../../components/layout/PageLayout'
import GlassCard from '../../components/common/GlassCard'
import FormInput from '../../components/common/FormInput'
import FormSelect from '../../components/common/FormSelect'
import ProgressIndicator from '../../components/common/ProgressIndicator'
import Button from '../../components/common/Button'
import { ClockIcon, HeadphonesIcon, LockIcon, UserIcon } from '../../components/common/Icons'
import { GENRES } from '../../constants/annotationTypes'
import { useSession } from '../../hooks/useSession'
import { PATHS } from '../../router/paths'

const empty = {
  name: '',
  age: '',
  gender: '',
  country: '',
  language: '',
  frequency: '',
  duration: '',
  training: '',
  peakZone: '',
  genres: [],
  consent: false,
}

export default function ProfilePage() {
  const { session, updateSession } = useSession()
  const [form, setForm] = useState(session.profile ?? empty)
  const [errors, setErrors] = useState({})
  const [editing, setEditing] = useState(!session.profile)

  function setField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  function toggleGenre(genre) {
    setForm((prev) => ({
      ...prev,
      genres: prev.genres.includes(genre)
        ? prev.genres.filter((g) => g !== genre)
        : [...prev.genres, genre],
    }))
  }

  const completion = useMemo(() => {
    const checks = [
      form.name,
      form.age,
      form.gender,
      form.country,
      form.language,
      form.frequency,
      form.duration,
      form.training,
      form.peakZone,
      form.genres.length > 0,
      form.consent,
    ]
    return (checks.filter(Boolean).length / checks.length) * 100
  }, [form])

  function validate() {
    const next = {}
    if (!form.name.trim()) next.name = 'Subject name is required.'
    const age = Number(form.age)
    if (!form.age || Number.isNaN(age) || age < 18 || age > 100) {
      next.age = 'Enter an age between 18 and 100.'
    }
    if (!form.gender) next.gender = 'Select a gender identity.'
    if (!form.country) next.country = 'Select a country.'
    if (!form.language) next.language = 'Select a preferred language.'
    if (!form.frequency) next.frequency = 'Select listening frequency.'
    if (!form.duration) next.duration = 'Select typical listening duration.'
    if (!form.training) next.training = 'Select musical training.'
    if (!form.peakZone) next.peakZone = 'Select a peak temporal zone.'
    if (!form.genres.length) next.genres = 'Select at least one genre.'
    if (!form.consent) next.consent = 'Research consent is required to continue.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function onSubmit(event) {
    event.preventDefault()
    if (!validate()) return
    updateSession({ profile: form })
    setEditing(false)
  }

  if (session.profile && !editing) {
    const profile = session.profile
    return (
      <PageLayout wide>
        <div className="pt-8">
          <Link to={PATHS.home} className="block text-center text-[13px] font-extrabold tracking-[0.28em] text-immersio">
            IMMERSIO
          </Link>
          <GlassCard className="profile-dashboard mt-8 overflow-hidden border-immersio/25 p-6 sm:p-10">
            <p className="text-[11px] font-bold tracking-[0.18em] text-immersio">RESEARCHER PROFILE</p>
            <div className="mt-4 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
              <div><h1 className="text-3xl font-extrabold tracking-tight">{profile.name}</h1><p className="mt-1 text-sm text-zinc-400">Participant metadata is securely recorded.</p></div>
              <Button type="button" variant="ghost" onClick={() => setEditing(true)}>Edit profile</Button>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"><div className="rounded-xl bg-black/20 p-4"><p className="text-[10px] text-zinc-500">XP PROGRESS</p><p className="mt-2 font-bold text-immersio">4,620 / 7,000 XP</p></div><div className="rounded-xl bg-black/20 p-4"><p className="text-[10px] text-zinc-500">SONGS TAGGED</p><p className="mt-2 text-2xl font-bold">428</p></div><div className="rounded-xl bg-black/20 p-4"><p className="text-[10px] text-zinc-500">GLOBAL RANK</p><p className="mt-2 text-2xl font-bold">#3</p></div><div className="rounded-xl bg-black/20 p-4"><p className="text-[10px] text-zinc-500">CONSISTENCY</p><p className="mt-2 text-2xl font-bold text-immersio">94%</p></div></div>
            <dl className="mt-6 grid gap-5 sm:grid-cols-2">
              {[
                ['Age', profile.age], ['Gender', profile.gender], ['Country', profile.country], ['Language', profile.language],
                ['Listening frequency', profile.frequency], ['Typical duration', profile.duration], ['Musical training', profile.training], ['Peak listening time', profile.peakZone],
              ].map(([label, value]) => <div key={label} className="rounded-xl border border-white/10 bg-[#10131a] p-4"><dt className="text-[10px] font-bold tracking-[0.14em] text-zinc-500 uppercase">{label}</dt><dd className="mt-2 text-sm font-semibold text-white">{value}</dd></div>)}
              <div className="rounded-xl border border-white/10 bg-[#10131a] p-4 sm:col-span-2"><dt className="text-[10px] font-bold tracking-[0.14em] text-zinc-500 uppercase">Genres</dt><dd className="mt-2 text-sm font-semibold text-white">{profile.genres.join(', ')}</dd></div>
            </dl>
            <div className="mt-8 grid gap-5 lg:grid-cols-[.85fr_1.15fr]">
              <section className="rounded-xl border border-white/10 bg-[#10131a]/80 p-5"><div className="flex items-center justify-between"><h2 className="font-bold">Research Achievements</h2><button type="button" className="text-xs font-bold text-immersio">View all</button></div><div className="mt-4 grid grid-cols-2 gap-3 text-xs"><div className="rounded-lg bg-immersio/10 p-3">🔥<p className="mt-2 font-bold">7-Day Streak</p><p className="mt-1 text-zinc-500">Tagged daily</p></div><div className="rounded-lg bg-white/[.04] p-3">🎧<p className="mt-2 font-bold">Night Owl</p><p className="mt-1 text-zinc-500">Late sessions</p></div><div className="rounded-lg bg-white/[.04] p-3">◉<p className="mt-2 font-bold">Deep Diver</p><p className="mt-1 text-zinc-500">Complex tracks</p></div><div className="rounded-lg bg-white/[.02] p-3 text-zinc-500">🔒<p className="mt-2 font-bold">Master Ear</p><p className="mt-1">572 / 1000</p></div></div></section>
              <section className="rounded-xl border border-white/10 bg-[#10131a]/80 p-5"><div className="flex items-center justify-between"><h2 className="font-bold">Recent Annotations</h2><button type="button" className="text-xs font-bold text-immersio">Filter</button></div><div className="mt-4 space-y-2 text-xs">{[['Midnight Synthesis','Joy · Energy','V: +0.82  A: +0.64'],['Nocturne No. 2','Melancholy · Calm','V: -0.46  A: -0.24'],['Summer Pulse','Excitement · Joy','V: +0.91  A: +0.72']].map(([track, emotion, score]) => <div key={track} className="grid grid-cols-[1.2fr_1fr_1fr] gap-2 rounded-lg bg-white/[.035] p-3"><span className="font-semibold">{track}</span><span className="text-immersio">{emotion}</span><span className="text-zinc-400">{score}</span></div>)}</div></section>
            </div>
            <div className="mt-8 flex justify-end"><Link to={PATHS.player}><Button variant="teal">Start Annotation →</Button></Link></div>
          </GlassCard>
        </div>
      </PageLayout>
    )
  }

  return (
    <PageLayout withHeader={false}>
      <div className="mx-auto max-w-[760px] pt-6">
        <Link to={PATHS.home} className="block text-center text-[13px] font-extrabold tracking-[0.28em] text-immersio">
          IMMERSIO
        </Link>
        <GlassCard className="mt-8 p-6 sm:p-10">
          <h1 className="text-3xl font-extrabold tracking-tight text-immersio sm:text-4xl">
            Initialize Profile
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            Configure your metadata to participate in the IMMERSIO Music Research Lab.
          </p>
          <div className="mt-6">
            <ProgressIndicator value={completion} />
          </div>

          <form className="mt-8 space-y-5" onSubmit={onSubmit}>
            <FormInput
              id="name"
              label="Subject Name"
              icon={<UserIcon className="size-4" />}
              placeholder="Enter primary designation."
              value={form.name}
              onChange={(e) => setField('name', e.target.value)}
              error={errors.name}
            />

            <div className="grid gap-5 sm:grid-cols-2">
              <FormInput
                id="age"
                label="Chronological Age"
                icon={<LockIcon className="size-4" />}
                placeholder="Years."
                inputMode="numeric"
                value={form.age}
                onChange={(e) => setField('age', e.target.value)}
                error={errors.age}
              />
              <FormSelect
                id="gender"
                label="Gender Identity"
                value={form.gender}
                onChange={(e) => setField('gender', e.target.value)}
                error={errors.gender}
              >
                <option value="">Select Parameter.</option>
                <option>Female</option>
                <option>Male</option>
                <option>Non-binary</option>
                <option>Prefer not to say</option>
              </FormSelect>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <FormSelect
                id="country"
                label="Country"
                value={form.country}
                onChange={(e) => setField('country', e.target.value)}
                error={errors.country}
              >
                <option value="">Select country</option>
                <option>India</option>
                <option>United States</option>
                <option>United Kingdom</option>
                <option>Canada</option>
                <option>Australia</option>
                <option>Other</option>
              </FormSelect>
              <FormSelect
                id="language"
                label="Preferred Language"
                value={form.language}
                onChange={(e) => setField('language', e.target.value)}
                error={errors.language}
              >
                <option value="">Select language</option>
                <option>English</option>
                <option>Hindi</option>
                <option>Tamil</option>
                <option>Spanish</option>
                <option>French</option>
                <option>Other</option>
              </FormSelect>
            </div>

            <div>
              <p className="mb-2 text-[11px] font-bold tracking-[0.16em] text-zinc-400 uppercase">
                Primary Audio Frequencies
              </p>
              <div className="flex flex-wrap gap-2">
                {GENRES.map((genre) => {
                  const on = form.genres.includes(genre)
                  return (
                    <button
                      key={genre}
                      type="button"
                      onClick={() => toggleGenre(genre)}
                      className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${
                        on
                          ? 'border-immersio bg-immersio/15 text-immersio'
                          : 'border-immersio/40 text-zinc-300'
                      }`}
                    >
                      {genre}
                    </button>
                  )
                })}
              </div>
              {errors.genres ? (
                <p className="mt-1.5 text-xs text-coral">{errors.genres}</p>
              ) : null}
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <FormSelect
                id="frequency"
                label="Exposure Frequency"
                icon={<HeadphonesIcon className="size-4" />}
                value={form.frequency}
                onChange={(e) => setField('frequency', e.target.value)}
                error={errors.frequency}
              >
                <option value="">Select Interval.</option>
                <option>Daily</option>
                <option>Weekly</option>
                <option>Monthly</option>
                <option>Rarely</option>
              </FormSelect>
              <FormSelect
                id="peakZone"
                label="Peak Temporal Zone"
                icon={<ClockIcon className="size-4" />}
                value={form.peakZone}
                onChange={(e) => setField('peakZone', e.target.value)}
                error={errors.peakZone}
              >
                <option value="">Select Phase.</option>
                <option>Morning</option>
                <option>Afternoon</option>
                <option>Evening</option>
                <option>Night</option>
              </FormSelect>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <FormSelect
                id="duration"
                label="Typical Listening Duration"
                value={form.duration}
                onChange={(e) => setField('duration', e.target.value)}
                error={errors.duration}
              >
                <option value="">Select duration</option>
                <option>Under 15 minutes</option>
                <option>15–30 minutes</option>
                <option>30–60 minutes</option>
                <option>Over 1 hour</option>
              </FormSelect>
              <FormSelect
                id="training"
                label="Musical Training"
                value={form.training}
                onChange={(e) => setField('training', e.target.value)}
                error={errors.training}
              >
                <option value="">Select training</option>
                <option>None</option>
                <option>Amateur / self-taught</option>
                <option>Formal instruction</option>
                <option>Professional</option>
              </FormSelect>
            </div>

            <label className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#10131a] p-4 text-sm text-zinc-300">
              <input
                type="checkbox"
                checked={form.consent}
                onChange={(e) => setField('consent', e.target.checked)}
                className="mt-1 accent-[#3ee8d8]"
              />
              <span>
                I consent to the collection of my metadata and emotion annotations for
                IMMERSIO music emotion recognition research.
                {errors.consent ? (
                  <span className="mt-1 block text-xs text-coral">{errors.consent}</span>
                ) : null}
              </span>
            </label>

            <div className="flex justify-end pt-2">
              <Button type="submit" variant="teal">
                INJECT METADATA →
              </Button>
            </div>
          </form>
        </GlassCard>
        <p className="mt-8 text-center text-[10px] tracking-[0.18em] text-zinc-600">
          PRIVACY PROTOCOL | METADATA STANDARDS | API ACCESS | ETHICS STATEMENT
        </p>
      </div>
    </PageLayout>
  )
}
