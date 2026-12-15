import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
//Starts React and puts the app on the page
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <App /> 
    </HashRouter> 
  </StrictMode>, //Help by running codes twice to catch bugs, hashrouter enables page nagivation using URLS 
)
