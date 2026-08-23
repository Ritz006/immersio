import { NAVARASA } from '../../constants/annotationTypes'

export default function AnnotationTimeline({ segments, duration, onAdd }) {
  return (
    <section>
      <div className="mb-3 flex items-center justify-between">
        <p className="text-[11px] font-extrabold tracking-[0.2em] text-zinc-500">
          ANNOTATION TIMELINE
        </p>
        <button
          type="button"
          onClick={onAdd}
          className="text-[11px] font-bold tracking-[0.12em] text-immersio"
        >
          + Add Segment
        </button>
      </div>
      <div className="flex h-3 overflow-hidden rounded-full bg-white/10">
        {segments.map((seg) => {
          const rasa = NAVARASA.find((r) => r.id === seg.rasa)
          const width = duration ? ((seg.end - seg.start) / duration) * 100 : 100 / segments.length
          return (
            <div
              key={seg.id}
              className="h-full"
              style={{ width: `${width}%`, background: rasa?.color ?? '#3ee8d8' }}
            />
          )
        })}
      </div>
    </section>
  )
}
