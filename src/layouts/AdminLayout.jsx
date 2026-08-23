import { Link, Navigate, Outlet } from 'react-router-dom'
import Sidebar from '../components/layout/Sidebar'
import { PATHS } from '../router/paths'
import { useAuth } from '../hooks/useAuth'

export default function AdminLayout() {
  const { isAdmin } = useAuth()

  if (!isAdmin) return <Navigate to={PATHS.admin} replace />

  return (
    <div className="min-h-svh bg-page bg-dot-grid text-white">
      <div className="flex min-h-svh">
        <div className="hidden lg:block">
          <Sidebar />
        </div>
        <div className="min-w-0 flex-1">
          <div className="border-b border-white/10 px-4 py-3 lg:hidden">
            <Link to={PATHS.home} className="text-[12px] font-extrabold tracking-[0.24em] text-immersio">
              IMMERSIO ADMIN
            </Link>
            <div className="mt-3">
              <Sidebar mobile />
            </div>
          </div>
          <div className="px-5 py-8 sm:px-8 lg:px-10">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  )
}
