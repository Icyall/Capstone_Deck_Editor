import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'

//
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <App /> 
    </HashRouter> //Enables page nagivation using URLS 
  </StrictMode>, //Help by running codes twice to catch bugs
)
