export default function ConsensusMap({ points, average }) {
  const toLeft = (x) => ((x + 1) / 2) * 100
  const toTop = (y) => ((1 - y) / 2) * 100

  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-white/10 bg-[#10131a]">
      <div className="absolute inset-0 grid grid-cols-2 grid-rows-2">
        <div className="border-r border-b border-white/10" />
        <div className="border-b border-white/10" />
        <div className="border-r border-white/10" />
        <div />
      </div>
      <span className="absolute top-3 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.14em] text-zinc-500">
        EXCITED
      </span>
      <span className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.14em] text-zinc-500">
        CALM
      </span>
      <span className="absolute top-1/2 left-3 -translate-y-1/2 text-[10px] tracking-[0.14em] text-zinc-500">
        NEGATIVE
      </span>
      <span className="absolute top-1/2 right-3 -translate-y-1/2 text-[10px] tracking-[0.14em] text-zinc-500">
        POSITIVE
      </span>
      {points.map((p) => (
        <span
          key={p.id}
          title={p.label}
          className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-coral"
          style={{ left: `${toLeft(p.x)}%`, top: `${toTop(p.y)}%` }}
        />
      ))}
      {average ? (
        <>
          <span
            className="absolute h-px w-8 -translate-x-1/2 -translate-y-1/2 bg-immersio"
            style={{ left: `${toLeft(average.x)}%`, top: `${toTop(average.y)}%` }}
          />
          <span
            className="absolute h-8 w-px -translate-x-1/2 -translate-y-1/2 bg-immersio"
            style={{ left: `${toLeft(average.x)}%`, top: `${toTop(average.y)}%` }}
          />
        </>
      ) : null}
    </div>
  )
}
