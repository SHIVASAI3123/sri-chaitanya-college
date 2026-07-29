import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { authService } from '../services/authService'

const AuthContext = createContext(null)
const ThemeContext = createContext(null)
export const useAuth = () => useContext(AuthContext)
export const useTheme = () => useContext(ThemeContext)

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('scjc_theme') || 'system')
  const [systemDark,setSystemDark]=useState(()=>matchMedia('(prefers-color-scheme: dark)').matches)
  useEffect(()=>{
    const media=matchMedia('(prefers-color-scheme: dark)')
    const update=event=>setSystemDark(event.matches)
    media.addEventListener('change',update)
    return()=>media.removeEventListener('change',update)
  },[])
  const resolvedTheme=theme==='system'?(systemDark?'dark':'light'):theme
  useEffect(() => { document.documentElement.dataset.theme = resolvedTheme; document.documentElement.dataset.themePreference=theme; localStorage.setItem('scjc_theme', theme) }, [theme,resolvedTheme])
  const toggleTheme=()=>setTheme(value=>value==='light'?'dark':value==='dark'?'system':'light')
  return <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme, toggleTheme }}>{children}</ThemeContext.Provider>
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null), [checking,setChecking] = useState(true)
  useEffect(()=>{let active=true;authService.currentUser().then(next=>{if(active)setUser(next)}).finally(()=>{if(active)setChecking(false)});return()=>{active=false}},[])
  const value = useMemo(() => ({
    user, checking,
    login: async (email, password) => { const next = await authService.login(email, password); setUser(next); return next },
    logout: async () => { await authService.logout(); setUser(null) },
  }), [user, checking])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
