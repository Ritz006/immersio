export default function SectionHeader({ kicker, title, subtitle, action }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        {kicker ? (
          <p className="text-[11px] font-bold tracking-[0.2em] text-zinc-500">{kicker}</p>
        ) : null}
        <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400">{subtitle}</p>
        ) : null}
      </div>
      {action}
    </div>
  )
}
