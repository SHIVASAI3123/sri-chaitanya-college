import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { authService } from '../services/authService'

const AuthContext = createContext(null)
const ThemeContext = createContext(null)
export const useAuth = () => useContext(AuthContext)
export const useTheme = () => useContext(ThemeContext)

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('scjc_theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'))
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem('scjc_theme', theme) }, [theme])
  return <ThemeContext.Provider value={{ theme, toggleTheme: () => setTheme(value => value === 'dark' ? 'light' : 'dark') }}>{children}</ThemeContext.Provider>
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(authService.currentUser), [checking] = useState(false)
  const value = useMemo(() => ({
    user, checking,
    login: async (email, password) => { const next = await authService.login(email, password); setUser(next); return next },
    logout: () => { authService.logout(); setUser(null) },
  }), [user, checking])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
