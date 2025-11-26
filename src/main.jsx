import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Count from './Count.jsx'
import MLVivaQuestions from './ML.jsx'
import PasswordShow from './PasswordShow.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MLVivaQuestions />
  </StrictMode>,
)
 