import React from 'react'
import { createRoot } from 'react-dom/client'
import 'leaflet/dist/leaflet.css'
import './index.css'
import './App.css'
import { App } from './App'

createRoot(document.getElementById('root')).render(<App />)

// Caches map tiles you have already viewed so they still show when data drops.
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {})
  })
}
