import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MApp } from './App'

createRoot(document.getElementById('root')!).render(<StrictMode><MApp /></StrictMode>)

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  addEventListener('load', () => { navigator.serviceWorker.register('/sw.js').catch(() => { /* 지원하지 않으면 그냥 온라인으로 */ }) })
}
