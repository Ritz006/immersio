export default function SliderControl({
  label,
  minLabel,
  maxLabel,
  min = 0,
  max = 1,
  step = 0.01,
  value,
  onChange,
}) {
  const fill = ((Number(value) - min) / (max - min)) * 100
  return (
    <div>
      {label ? (
        <p className="mb-2 text-[11px] font-bold tracking-[0.16em] text-zinc-400 uppercase">
          {label}
        </p>
      ) : null}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="immersio-range w-full"
        style={{ '--fill': `${fill}%` }}
      />
      {(minLabel || maxLabel) && (
        <div className="mt-1 flex justify-between text-[11px] text-zinc-500">
          <span>{minLabel}</span>
          <span>{maxLabel}</span>
        </div>
      )}
    </div>
  )
}
