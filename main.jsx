import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

// Storage shim — replaces window.storage (Claude artifact API)
// with localStorage so the app works identically as a real PWA
window.storage = {
  get: async (key) => {
    const value = localStorage.getItem(key)
    return value ? { key, value } : null
  },
  set: async (key, value) => {
    localStorage.setItem(key, value)
    return { key, value }
  },
  delete: async (key) => {
    localStorage.removeItem(key)
    return { key, deleted: true }
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
