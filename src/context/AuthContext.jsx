import { createContext, useContext, useState } from 'react'

// ============================================================
// AuthContext — holds the current "logged in" user.
// Frontend-only: just role + display info, no real auth.
// ============================================================

const AuthContext = createContext(null)

// Per-role default user identity used after login.
const ROLE_USERS = {
  Doctor: { userName: 'Dr. Bilal Ahmed', userInitials: 'BA' },
  Receptionist: { userName: 'Sadia Noor', userInitials: 'SN' },
  Pharmacist: { userName: 'Ali Murtaza', userInitials: 'AM' },
  Admin: { userName: 'Hassan Raza', userInitials: 'HR' },
}

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(null) // null = logged out

  // Log in as a given role, deriving the display name/initials.
  const login = (role) => {
    const user = ROLE_USERS[role] ?? { userName: 'User', userInitials: 'U' }
    setAuth({ role, ...user })
  }

  const logout = () => setAuth(null)

  return (
    <AuthContext.Provider value={{ ...auth, isAuthed: !!auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

// Convenience hook for consuming the auth context.
export function useAuth() {
  return useContext(AuthContext)
}
