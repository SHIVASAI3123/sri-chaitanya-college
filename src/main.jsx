import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './styles/design-system.css'
import './index.css'
import './styles/landing.css'
import './styles/site.css'
import './styles/mobile.css'
import './styles/extras.css'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider, ThemeProvider } from './context/AppContexts'
import { initializeAnalytics } from './services/analytics'
import ContentGate from './components/site/ContentGate'

initializeAnalytics()

if ('serviceWorker' in navigator) {
  if (import.meta.env.PROD) {
    window.addEventListener('load', async () => {
      try {
        const registration = await navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' })
        await registration.update()
      } catch {
        // The application remains fully usable when offline support is unavailable.
      }
    })
  } else {
    // A production worker can otherwise keep controlling the local mobile preview.
    navigator.serviceWorker.getRegistrations()
      .then(registrations => Promise.all(registrations.map(registration => registration.unregister())))
      .then(() => caches.keys())
      .then(keys => Promise.all(keys.filter(key => key.startsWith('scjc-')).map(key => caches.delete(key))))
      .catch(() => {})
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider><AuthProvider><ContentGate><App /></ContentGate></AuthProvider></ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
