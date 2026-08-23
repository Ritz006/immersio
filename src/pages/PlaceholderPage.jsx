import { Link } from 'react-router-dom'
import { PATHS } from '../router/paths'

export default function PlaceholderPage({ title }) {
  return (
    <main className="min-h-svh bg-page px-6 py-10 text-zinc-400">
      <Link to={PATHS.home} className="text-[11px] font-extrabold tracking-[0.28em] text-immersio">
        IMMERSIO
      </Link>
      <h1 className="mt-3 text-2xl font-semibold text-white">{title}</h1>
    </main>
  )
}
