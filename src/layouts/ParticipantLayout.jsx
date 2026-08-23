import { Outlet } from 'react-router-dom'
import { SessionProvider } from '../context/SessionContext'

export default function ParticipantLayout() {
  return (
    <SessionProvider>
      <Outlet />
    </SessionProvider>
  )
}
