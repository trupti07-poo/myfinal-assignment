import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import App from './App.jsx'
import './App.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#1A1A1A',
            color: '#FAFAF7',
            border: '1px solid rgba(201,168,76,0.3)',
            fontFamily: "'Jost', sans-serif",
            fontSize: '14px',
          },
          success: {
            iconTheme: { primary: '#C9A84C', secondary: '#0A0A0A' }
          },
          error: {
            iconTheme: { primary: '#ef4444', secondary: '#FAFAF7' }
          }
        }}
      />
    </BrowserRouter>
  </React.StrictMode>,
)
