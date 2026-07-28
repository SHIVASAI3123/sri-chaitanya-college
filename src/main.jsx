import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './styles/design-system.css'
import './index.css'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider, ThemeProvider } from './context/AppContexts'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider><AuthProvider><App /></AuthProvider></ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
