import { createContext, useCallback, useMemo, useState } from 'react'
import { CURRENT_TRACK } from '../data/track'

// eslint-disable-next-line react-refresh/only-export-components
export const SessionContext = createContext(null)

const empty = {
  profile: null,
  listening: null,
  familiarity: null,
  annotation: null,
  submittedAt: null,
}

export function SessionProvider({ children }) {
  const [session, setSession] = useState(empty)
  const [track, setTrack] = useState(CURRENT_TRACK)

  const updateSession = useCallback((patch) => {
    setSession((prev) => ({ ...prev, ...patch }))
  }, [])

  const resetSession = useCallback((keepProfile = true) => {
    setSession((prev) => ({
      ...empty,
      profile: keepProfile ? prev.profile : null,
    }))
  }, [])

  const value = useMemo(
    () => ({ session, track, setTrack, updateSession, resetSession }),
    [session, track, setTrack, updateSession, resetSession],
  )

  return (
    <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
  )
}
