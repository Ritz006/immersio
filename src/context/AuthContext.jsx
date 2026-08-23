import { createContext, useMemo, useState } from 'react'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [isAdmin, setIsAdmin] = useState(false)
  const value = useMemo(() => ({
    isAdmin,
    loginAdmin: (adminId, secret) => {
      if (!adminId.trim() || !secret.trim()) return false
      setIsAdmin(true)
      return true
    },
    logoutAdmin: () => setIsAdmin(false),
  }), [isAdmin])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
