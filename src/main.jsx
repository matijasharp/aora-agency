import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// Privremeno „uskoro” (prosinac 2026.). Za povratak pune stranice:
// import './i18n/index.js' i import App from './App.jsx', pa renderiraj <App />.
import ComingSoon from './ComingSoon.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ComingSoon />
  </StrictMode>,
)
