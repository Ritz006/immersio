export default function BarChart({ items, max }) {
  const peak = max || Math.max(...items.map((i) => i.value), 1)
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div key={item.label}>
          <div className="mb-1 flex justify-between text-xs text-zinc-400">
            <span>{item.label}</span>
            <span>{item.value}</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full"
              style={{
                width: `${(item.value / peak) * 100}%`,
                background: item.color || '#3ee8d8',
              }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}
