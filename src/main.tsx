import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './assets/scss/main.scss'
import Policy from './policy/policy-page'

createRoot(document.getElementById('pro-rod')!).render(
  <StrictMode>
    <div className='page'>
      <Policy />
    </div>
  </StrictMode>,
)
