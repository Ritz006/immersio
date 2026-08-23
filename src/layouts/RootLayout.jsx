import { Outlet } from 'react-router-dom'
import { AuthProvider } from '../context/AuthContext'
import { SessionProvider } from '../context/SessionContext'

export default function RootLayout() {
  return (
    <AuthProvider>
      <SessionProvider>
        <Outlet />
      </SessionProvider>
    </AuthProvider>
  )
}
