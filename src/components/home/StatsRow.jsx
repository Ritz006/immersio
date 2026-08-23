import { STATS } from '../../data/home'

export default function StatsRow() {
  return (
    <section className="grid grid-cols-1 gap-8 py-10 sm:grid-cols-3 sm:gap-6">
      {STATS.map((stat) => (
        <div key={stat.label} className="text-center">
          <p
            className={`text-[34px] font-extrabold tracking-tight ${
              stat.tone === 'coral' ? 'text-coral' : 'text-immersio'
            }`}
          >
            {stat.value}
          </p>
          <p className="mt-1 text-[11px] font-semibold tracking-[0.18em] text-zinc-500">
            {stat.label}
          </p>
        </div>
      ))}
    </section>
  )
}
