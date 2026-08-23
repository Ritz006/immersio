export default function FormInput({
  id,
  label,
  icon,
  error,
  className = '',
  ...props
}) {
  return (
    <label className={`block ${className}`} htmlFor={id}>
      {label ? (
        <span className="mb-2 block text-[11px] font-bold tracking-[0.16em] text-zinc-400 uppercase">
          {label}
        </span>
      ) : null}
      <span className="flex h-12 items-center gap-3 rounded-xl border border-white/10 bg-[#10131a] px-3 focus-within:border-immersio/60">
        {icon ? <span className="text-immersio">{icon}</span> : null}
        <input
          id={id}
          className="h-full w-full bg-transparent text-sm text-white outline-none placeholder:text-zinc-500"
          {...props}
        />
      </span>
      {error ? <span className="mt-1.5 block text-xs text-coral">{error}</span> : null}
    </label>
  )
}
