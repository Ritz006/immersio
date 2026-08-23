export default function Footer() {
  return (
    <footer className="mt-14 flex flex-col gap-4 border-t border-white/10 py-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
      <p>© 2024 IMMERSIO Research Lab</p>
      <nav className="flex flex-wrap gap-x-6 gap-y-2">
        <a href="#ethics" className="hover:text-zinc-300">
          Ethics Policy
        </a>
        <a href="#methodology" className="hover:text-zinc-300">
          Methodology
        </a>
        <a href="#api" className="hover:text-zinc-300">
          API Docs
        </a>
        <a href="#support" className="hover:text-zinc-300">
          Support
        </a>
      </nav>
    </footer>
  )
}
