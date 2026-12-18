import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './i18n/index.js'
// Privremeno „uskoro” (prosinac 2026.). Za povratak pune stranice:
// import App from './App.jsx' i renderiraj <App /> umjesto <ComingSoon />.
import ComingSoon from './ComingSoon.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ComingSoon />
  </StrictMode>,
)
