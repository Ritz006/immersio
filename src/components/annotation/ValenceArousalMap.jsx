import { useState } from 'react'
import { clamp, signedFixed } from '../../utils/format'

export default function ValenceArousalMap({ valence, arousal, onChange }) {
  const [dragging, setDragging] = useState(false)
  function handlePointer(event) {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = clamp((event.clientX - rect.left) / rect.width, 0, 1)
    const y = clamp((event.clientY - rect.top) / rect.height, 0, 1)
    onChange({
      valence: Number((x * 2 - 1).toFixed(2)),
      arousal: Number((1 - y * 2).toFixed(2)),
    })
  }

  function startDrag(event) {
    event.currentTarget.setPointerCapture(event.pointerId)
    setDragging(true)
    handlePointer(event)
  }

  function stopDrag(event) {
    setDragging(false)
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId)
  }

  const left = ((valence + 1) / 2) * 100
  const top = ((1 - arousal) / 2) * 100

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_140px] lg:items-center">
      <div>
        <p className="mb-3 text-[11px] font-extrabold tracking-[0.2em] text-zinc-500">
          VALENCE — AROUSAL
        </p>
        <button
          type="button"
          onPointerDown={startDrag}
          onPointerMove={(event) => { if (dragging) handlePointer(event) }}
          onPointerUp={stopDrag}
          onPointerCancel={stopDrag}
          className="relative aspect-square w-full cursor-crosshair touch-none overflow-hidden rounded-2xl border border-white/10 bg-[#10131a]"
          aria-label="Valence arousal map"
        >
          <div className="absolute inset-0 grid grid-cols-2 grid-rows-2">
            <div className="border-r border-b border-white/10" />
            <div className="border-b border-white/10" />
            <div className="border-r border-white/10" />
            <div />
          </div>
          <span className="absolute top-2 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.14em] text-zinc-500">
            HIGH AROUSAL
          </span>
          <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.14em] text-zinc-500">
            LOW AROUSAL
          </span>
          <span className="absolute top-1/2 left-2 -translate-y-1/2 text-[10px] tracking-[0.14em] text-zinc-500">
            NEG
          </span>
          <span className="absolute top-1/2 right-2 -translate-y-1/2 text-[10px] tracking-[0.14em] text-zinc-500">
            POS
          </span>
          <span
            className={`absolute size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-immersio shadow-[0_0_16px_rgba(62,232,216,0.8)] ${dragging ? 'scale-125' : 'transition-[left,top,transform] duration-150 ease-out'}`}
            style={{ left: `${left}%`, top: `${top}%` }}
          />
        </button>
      </div>
      <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm">
        <p className="text-[10px] font-bold tracking-[0.16em] text-zinc-500">CURRENT POSITION</p>
        <p className="mt-3 text-immersio">Valence {signedFixed(valence)}</p>
        <p className="mt-1 text-immersio">Arousal {signedFixed(arousal)}</p>
      </div>
    </div>
  )
}
