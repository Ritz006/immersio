export default function ProgressIndicator({ value, label }) {
  const pct = Math.round(Math.min(100, Math.max(0, value)))
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-[11px] font-bold tracking-[0.14em] text-zinc-500">
        <span>{label ?? 'PROFILE COMPLETION'}</span>
        <span className="text-immersio">{pct}%</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-immersio to-[#7ff8ee]"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
