import React from 'react'
import { createRoot } from 'react-dom/client'

function App() {
  return (
    <div style={{fontFamily: 'sans-serif', padding: 24}}>
      <h1>proj-20250817-125943-fxrxa</h1>
      <p>React + Vite frontend served by Express backend on Render.</p>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)
