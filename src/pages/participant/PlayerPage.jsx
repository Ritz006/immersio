import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PageLayout from '../../components/layout/PageLayout'
import GlassCard from '../../components/common/GlassCard'
import Button from '../../components/common/Button'
import MusicPlayer from '../../components/player/MusicPlayer'
import NavarasaAnnotator from '../../components/annotation/NavarasaAnnotator'
import ValenceArousalMap from '../../components/annotation/ValenceArousalMap'
import ValenceAnnotator from '../../components/annotation/ValenceAnnotator'
import ArousalAnnotator from '../../components/annotation/ArousalAnnotator'
import AnnotationTimeline from '../../components/annotation/AnnotationTimeline'
import { NoteIcon } from '../../components/common/Icons'
import { useAudioPlayer } from '../../hooks/useAudioPlayer'
import { useSession } from '../../hooks/useSession'
import { PATHS } from '../../router/paths'
import { formatTime } from '../../utils/format'
import { TRACKS } from '../../data/track'

export default function PlayerPage() {
  const navigate = useNavigate()
  const { track, setTrack, session, updateSession } = useSession()
  const player = useAudioPlayer(track.audio)
  const saved = session.annotation
  const [rasa, setRasa] = useState(saved?.rasa ?? 'hasya')
  const [intensity, setIntensity] = useState(saved?.intensity ?? 0.7)
  const [valence, setValence] = useState(saved?.valence ?? 0.62)
  const [arousal, setArousal] = useState(saved?.arousal ?? 0.48)
  const [notes, setNotes] = useState(saved?.notes ?? '')
  const [segments, setSegments] = useState(saved?.segments ?? [{ id: 1, start: 0, end: 80, rasa: 'hasya' }])
  const [error, setError] = useState('')
  const duration = player.duration || track.duration
  const progress = duration ? Math.min(100, (player.currentTime / duration) * 100) : 0

  function addSegment() {
    setSegments((previous) => [...previous, { id: previous.length + 1, start: previous.at(-1)?.end ?? 0, end: duration, rasa }])
  }

  function continueFlow() {
    if (!rasa) return setError('Select a Navarasa before continuing.')
    updateSession({
      annotation: { rasa, intensity, valence, arousal, notes, segments },
      listening: { actualSeconds: player.listenSeconds, completion: progress },
    })
    navigate(PATHS.songContext)
  }

  return (
    <PageLayout wide>
      <div className="grid gap-6 lg:grid-cols-[minmax(280px,0.85fr)_minmax(0,1.15fr)] lg:items-start">
        <GlassCard className="sticky top-6 p-6 sm:p-7">
          <p className="text-[11px] font-bold tracking-[0.2em] text-immersio">NOW PLAYING</p>
          <div className="mt-4"><MusicPlayer track={track} playing={player.playing} currentTime={player.currentTime} duration={duration} onToggle={player.toggle} onSeek={player.seek} audioRef={player.audioRef} compact /></div>
          <div className="mt-8 grid grid-cols-2 gap-3 text-center">
            <div><p className="text-[10px] tracking-[0.12em] text-zinc-500">LISTENED</p><p className="mt-1 font-bold">{formatTime(player.listenSeconds)}</p></div>
            <div><p className="text-[10px] tracking-[0.12em] text-zinc-500">PROGRESS</p><p className="mt-1 font-bold text-immersio">{Math.round(progress)}%</p></div>
          </div>
          <p className="mt-6 flex gap-2 text-xs leading-5 text-zinc-500"><NoteIcon className="mt-0.5 size-4 shrink-0 text-immersio" />Play the stimulus and annotate its emotion as you listen.</p>
          <div className="mt-6 border-t border-white/10 pt-4"><p className="text-[10px] font-bold tracking-[.16em] text-zinc-500">UP NEXT</p><div className="mt-3 space-y-2">{TRACKS.filter((item) => item.id !== track.id).map((item) => <button key={item.id} type="button" onClick={() => setTrack(item)} className="flex w-full items-center gap-3 rounded-lg p-2 text-left transition hover:bg-white/5"><img src={item.art} alt="" className="size-9 rounded-md object-cover" /><span><span className="block text-xs font-semibold">{item.title}</span><span className="block text-[10px] text-zinc-500">{item.artists}</span></span></button>)}</div></div>
        </GlassCard>
        <GlassCard className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3"><div><h1 className="text-2xl font-extrabold tracking-tight">ANNOTATE THIS SEGMENT</h1><p className="mt-1 text-sm text-zinc-400">Ground-truth labels for music emotion recognition.</p></div><span className="rounded-lg border border-white/10 bg-[#10131a] px-3 py-2 text-sm">Segment 1</span></div>
          <div className="mt-8"><NavarasaAnnotator rasa={rasa} intensity={intensity} onRasa={setRasa} onIntensity={setIntensity} /></div>
          <div className="mt-8"><ValenceArousalMap valence={valence} arousal={arousal} onChange={({ valence: value, arousal: energy }) => { setValence(value); setArousal(energy) }} /></div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2"><ValenceAnnotator value={valence} onChange={setValence} /><ArousalAnnotator value={arousal} onChange={setArousal} /></div>
          <div className="mt-8"><AnnotationTimeline segments={segments} duration={duration} onAdd={addSegment} /></div>
          <label className="mt-8 block"><span className="mb-2 block text-[11px] font-bold tracking-[0.16em] text-zinc-500">OPTIONAL NOTES</span><textarea value={notes} onChange={(event) => setNotes(event.target.value)} rows={3} placeholder="Timbre, lyrics, memory, or other qualitative remarks." className="w-full rounded-xl border border-white/10 bg-[#10131a] p-3 text-sm outline-none placeholder:text-zinc-600 focus:border-immersio/50" /></label>
          {error && <p className="mt-3 text-sm text-coral">{error}</p>}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3"><p className="text-xs text-zinc-500">Autosaved locally in session state</p><Button variant="teal" onClick={continueFlow}>Continue to Familiarity →</Button></div>
        </GlassCard>
      </div>
    </PageLayout>
  )
}
