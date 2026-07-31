import { demoAccounts, DEMO_PASSWORD } from '../data/erpData'
import { apiRequest, tokenStorage } from './api'

const USER_KEY = 'scjc_demo_user'
export const isDemoMode = import.meta.env.VITE_DEMO_MODE === 'true' || !import.meta.env.VITE_API_URL
export const authService = {
  async login(email, password) {
    if (isDemoMode) {
      const account = demoAccounts[email.toLowerCase()]
      if (!account || password !== DEMO_PASSWORD) throw new Error('Invalid demo credentials')
      const user = { email: email.toLowerCase(), ...account }
      tokenStorage.set({ accessToken: `demo.${account.role}.token`, refreshToken: 'demo.refresh.token' })
      localStorage.setItem(USER_KEY, JSON.stringify(user))
      return user
    }
    const tokens = await apiRequest('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) })
    tokenStorage.set(tokens)
    const user = tokens.user
    localStorage.setItem(USER_KEY, JSON.stringify(user))
    return user
  },
  async logout() {
    const refreshToken = tokenStorage.getRefresh()
    try { if (refreshToken && !isDemoMode) await apiRequest('/auth/logout', { method: 'POST', body: JSON.stringify({ refreshToken }) }) } finally {
      tokenStorage.clear()
      localStorage.removeItem(USER_KEY)
    }
  },
  async currentUser() {
    if (!tokenStorage.getAccess()) return null
    if (isDemoMode) {
      try { return JSON.parse(localStorage.getItem(USER_KEY)) } catch { return null }
    }
    try {
      const user = await apiRequest('/auth/me')
      localStorage.setItem(USER_KEY, JSON.stringify(user))
      return user
    } catch {
      tokenStorage.clear()
      localStorage.removeItem(USER_KEY)
      return null
    }
  },
}
