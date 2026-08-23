export default function ProgressCircle({ value, label }) {
  const pct = Math.round(value)
  const r = 28
  const c = 2 * Math.PI * r
  const offset = c - (pct / 100) * c
  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 72 72" className="size-20 -rotate-90">
        <circle cx="36" cy="36" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6" />
        <circle
          cx="36"
          cy="36"
          r={r}
          fill="none"
          stroke="#3ee8d8"
          strokeWidth="6"
          strokeDasharray={c}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <p className="-mt-12 text-lg font-extrabold text-immersio">{pct}%</p>
      {label ? <p className="mt-8 text-[10px] font-bold tracking-[0.14em] text-zinc-500">{label}</p> : null}
    </div>
  )
}
