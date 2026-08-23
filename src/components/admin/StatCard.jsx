export default function DashboardCard({ label, value, icon, className = '', children }) {
  return (
    <div className={`glass-panel rounded-2xl p-5 ${className}`}>
      <div className="flex items-start justify-between gap-3">
        <p className="text-[11px] font-bold tracking-[0.16em] text-zinc-500">{label}</p>
        {icon ? <span className="text-zinc-500">{icon}</span> : null}
      </div>
      {value != null ? (
        <p className="mt-3 text-3xl font-extrabold tracking-tight text-white">{value}</p>
      ) : null}
      {children}
    </div>
  )
}
