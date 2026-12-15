import React from 'react'
import ReactDOM from 'react-dom/client'
import App from '@/App.jsx'
import '@/index.css'
import { initNativeApp } from '@/lib/nativeApp'

// Nell'app store: viewport-fit=cover, overscroll e selezione stile nativo
initNativeApp()

ReactDOM.createRoot(document.getElementById('root')).render(
  <App />
)