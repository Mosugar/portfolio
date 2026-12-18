import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Arabic subset only; the font is only used (and downloaded) on Arabic pages, see globals.css
import '@fontsource/ibm-plex-sans-arabic/arabic-400.css'
import '@fontsource/ibm-plex-sans-arabic/arabic-500.css'
import '@fontsource/ibm-plex-sans-arabic/arabic-600.css'
import '@fontsource/ibm-plex-sans-arabic/arabic-700.css'
import './styles/globals.css'
import App from './App.jsx'
import { initAnalytics } from './lib/analytics'
import { settleInitialLang } from './i18n/languages'

// Settle ?lang= before GA starts: changing the URL afterwards would count as a second page view
settleInitialLang()
initAnalytics()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
