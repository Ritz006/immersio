export default function ProfileStatTile({ icon, value, label }) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#0f1218]/80 px-3 py-4">
      <div className="mb-2">{icon}</div>
      <p className="text-2xl font-extrabold tracking-tight">{value}</p>
      <p className="mt-1 text-[10px] font-semibold tracking-[0.14em] text-zinc-500">
        {label}
      </p>
    </div>
  )
}
