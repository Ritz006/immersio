const variants = {
  join: 'inline-flex h-12 items-center gap-2.5 rounded-full bg-gradient-to-r from-[#7ff8ee] to-[#1db8ab] px-7 text-[13px] font-extrabold tracking-[0.14em] text-[#062623] shadow-[0_0_28px_rgba(62,232,216,0.28)] transition hover:brightness-110',
  outline:
    'inline-flex h-10 items-center justify-center rounded-lg border border-white/20 bg-[#1a1e27] px-4 text-sm font-semibold text-white transition hover:border-white/40',
  ghost:
    'inline-flex items-center text-xs font-bold tracking-[0.16em] text-immersio transition hover:text-white',
  teal: 'inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-immersio px-5 text-[13px] font-extrabold tracking-[0.12em] text-[#062623] transition hover:brightness-110 disabled:opacity-40',
  ghostAdmin:
    'inline-flex h-10 items-center justify-center rounded-lg border border-white/20 bg-transparent px-4 text-[11px] font-bold tracking-[0.14em] text-white transition hover:border-white/50',
  danger:
    'inline-flex h-10 items-center justify-center rounded-lg bg-coral px-4 text-[11px] font-extrabold tracking-[0.14em] text-white transition hover:brightness-110',
  gradient:
    'inline-flex h-11 items-center justify-center rounded-xl bg-gradient-to-r from-coral to-immersio px-5 text-[13px] font-extrabold tracking-[0.12em] text-white transition hover:brightness-110',
}

export default function Button({
  variant = 'join',
  className = '',
  children,
  ...props
}) {
  return (
    <button type="button" className={`${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  )
}
