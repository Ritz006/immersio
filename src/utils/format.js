export function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  const total = Math.floor(seconds)
  const m = Math.floor(total / 60)
  const s = total % 60
  return `${m}:${String(s).padStart(2, '0')}`
}

export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

export function signedFixed(value, digits = 2) {
  const n = Number(value) || 0
  const abs = Math.abs(n).toFixed(digits)
  return `${n >= 0 ? '+' : '−'}${abs}`
}
