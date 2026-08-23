const tones = {
  teal: 'border-immersio/40 bg-immersio/10 text-immersio',
  coral: 'border-coral/40 bg-coral/15 text-coral',
  mute: 'border-white/10 bg-white/5 text-zinc-300',
}

export default function PillTag({ tone = 'teal', className = '', children }) {
  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-0.5 text-[10px] font-bold tracking-[0.12em] uppercase ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  )
}
