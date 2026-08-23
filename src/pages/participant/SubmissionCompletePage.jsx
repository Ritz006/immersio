import { Link, useNavigate } from 'react-router-dom'
import PageLayout from '../../components/layout/PageLayout'
import GlassCard from '../../components/common/GlassCard'
import Button from '../../components/common/Button'
import { CheckCircleIcon } from '../../components/common/Icons'
import { NAVARASA } from '../../constants/annotationTypes'
import { useSession } from '../../hooks/useSession'
import { PATHS } from '../../router/paths'
import { formatTime, signedFixed } from '../../utils/format'

export default function SubmissionCompletePage() {
  const navigate = useNavigate()
  const { session, track, resetSession } = useSession()
  const rasa = NAVARASA.find((r) => r.id === session.annotation?.rasa)

  return (
    <PageLayout>
      <div className="mx-auto max-w-2xl py-8 text-center">
        <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-immersio/15 text-immersio">
          <CheckCircleIcon className="size-8" />
        </div>
        <h1 className="mt-6 text-4xl font-extrabold tracking-tight">Submission complete</h1>
        <p className="mt-3 text-zinc-400">
          Thank you. Your listening metrics and emotion labels are stored in this research
          session and ready for the IMMERSIO annotation database.
        </p>

        <GlassCard className="mt-10 p-6 text-left">
          <p className="text-[11px] font-bold tracking-[0.16em] text-zinc-500">SESSION SUMMARY</p>
          <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-zinc-500">Track</dt>
              <dd className="font-semibold">{track.title}</dd>
            </div>
            <div>
              <dt className="text-zinc-500">Navarasa</dt>
              <dd className="font-semibold">{rasa ? `${rasa.name} (${rasa.gloss})` : '—'}</dd>
            </div>
            <div>
              <dt className="text-zinc-500">Valence / Arousal</dt>
              <dd className="font-semibold">
                {session.annotation
                  ? `${signedFixed(session.annotation.valence)} / ${signedFixed(session.annotation.arousal)}`
                  : '—'}
              </dd>
            </div>
            <div>
              <dt className="text-zinc-500">Listen time</dt>
              <dd className="font-semibold">
                {formatTime(session.listening?.actualSeconds ?? 0)}
              </dd>
            </div>
            <div>
              <dt className="text-zinc-500">Familiarity</dt>
              <dd className="font-semibold">{session.familiarity?.familiarity ?? '—'}</dd>
            </div>
            <div>
              <dt className="text-zinc-500">Participant</dt>
              <dd className="font-semibold">{session.profile?.name ?? 'Anonymous'}</dd>
            </div>
          </dl>
        </GlassCard>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to={PATHS.home}
            className="inline-flex h-11 items-center rounded-xl border border-white/20 px-5 text-[13px] font-bold tracking-[0.12em]"
          >
            Return Home
          </Link>
          <Button
            variant="teal"
            onClick={() => {
              resetSession(true)
              navigate(PATHS.player)
            }}
          >
            Start New Session
          </Button>
        </div>
      </div>
    </PageLayout>
  )
}
