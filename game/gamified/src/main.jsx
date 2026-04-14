import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index-with-theme.css'
import App from './AppWithTheme.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
