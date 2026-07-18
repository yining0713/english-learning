import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { LessonsProvider } from './state/LessonsContext.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <LessonsProvider>
        <App />
      </LessonsProvider>
    </BrowserRouter>
  </StrictMode>,
)
