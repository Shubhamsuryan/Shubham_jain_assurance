import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import './styles/layout.css'
import './styles/components.css'
import './styles/chatbot.css'
import App from './App.jsx'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Built pages arrive with their HTML in place. In development the root is empty.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
