import { demoAccounts, DEMO_PASSWORD } from '../data/erpData'
import { tokenStorage } from './api'

const USER_KEY = 'scjc_demo_user'
export const authService = {
  async login(email, password) {
    await new Promise(resolve => setTimeout(resolve, 500))
    const account = demoAccounts[email.toLowerCase()]
    if (!account || password !== DEMO_PASSWORD) throw new Error('Invalid demo credentials')
    const user = { email: email.toLowerCase(), ...account }
    tokenStorage.set({ accessToken: `demo.${account.role}.token`, refreshToken: 'demo.refresh.token' })
    localStorage.setItem(USER_KEY, JSON.stringify(user))
    return user
  },
  logout() { tokenStorage.clear(); localStorage.removeItem(USER_KEY) },
  currentUser() {
    try { return JSON.parse(localStorage.getItem(USER_KEY)) } catch { return null }
  },
  async refreshToken() { return null }, // Backend JWT refresh endpoint connects here.
}
