import { NAVARASA } from '../../constants/annotationTypes'

function RasaMark({ id, color }) {
  const common = 'stroke-black/40'
  switch (id) {
    case 'hasya':
      return (
        <path d="M8 10.5c1.4 2 4.6 2 6 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className={common} />
      )
    case 'shringara':
      return <path d="M12 17.5 6.8 12.4A3.4 3.4 0 0 1 11.6 7.6L12 8l.4-.4a3.4 3.4 0 0 1 4.8 4.8L12 17.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    case 'karuna':
      return <path d="M12 6.5c2.5 3 3.8 5 3.8 7a3.8 3.8 0 1 1-7.6 0c0-2 1.3-4 3.8-7Z" stroke="currentColor" strokeWidth="1.6" />
    case 'raudra':
      return <path d="m9 9 6 6M15 9l-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    case 'shanta':
      return <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.6" />
    case 'veera':
      return <path d="m12 5 5 3v4.3c0 3-2 5.2-5 6.7-3-1.5-5-3.7-5-6.7V8l5-3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    case 'bhayanaka':
      return <path d="M12 5.5 19 18H5l7-12.5ZM12 10v3.5M12 15.7v.1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    case 'bibhatsa':
      return <path d="M8 8.5h8M9 13h6M10.5 16.5h3M6.5 5.5h11v13h-11z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    case 'adbhuta':
      return <path d="m12 4 1.6 5.2L19 11l-5.4 1.8L12 18l-1.6-5.2L5 11l5.4-1.8L12 4Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    default:
      return <circle cx="12" cy="12" r="2.2" fill={color} />
  }
}

export default function EmotionSelector({ value, onChange }) {
  const selected = NAVARASA.find((r) => r.id === value)

  return (
    <div>
      <div className="grid grid-cols-3 gap-4 sm:gap-5">
        {NAVARASA.map((rasa) => {
          const active = rasa.id === value
          return (
            <button
              key={rasa.id}
              type="button"
              onClick={() => onChange(rasa.id)}
              className={`mx-auto flex size-[72px] items-center justify-center rounded-full border transition sm:size-[78px] ${
                active
                  ? 'scale-105 border-white shadow-[0_0_24px_rgba(62,232,216,0.35)]'
                  : 'border-white/10 hover:border-white/30'
              }`}
              style={{ background: rasa.color }}
              aria-pressed={active}
              aria-label={rasa.name}
            >
              <svg viewBox="0 0 24 24" className="size-8 text-black/70" fill="none">
                <RasaMark id={rasa.id} color="#111" />
              </svg>
            </button>
          )
        })}
      </div>
      {selected ? (
        <p className="mt-4 text-center text-sm font-semibold text-white">
          {selected.name}{' '}
          <span className="font-medium text-zinc-400">({selected.gloss})</span>
        </p>
      ) : (
        <p className="mt-4 text-center text-sm text-zinc-500">Select a Navarasa</p>
      )}
    </div>
  )
}
