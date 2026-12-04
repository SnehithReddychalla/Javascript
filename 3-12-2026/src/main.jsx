import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import LoadingApp from './LoadingApp.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <LoadingApp/>
  </StrictMode>,
)
