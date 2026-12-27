import '@fontsource/alfa-slab-one/latin-400.css'
import '@fontsource/alfa-slab-one/latin-ext-400.css'
import '@fontsource-variable/figtree'
import './styles.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
