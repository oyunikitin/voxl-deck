import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ModeProvider } from './context/ModeContext'
import { NavigationProvider } from './context/NavigationContext'
import { FinancialModelProvider } from './context/FinancialModelContext'
import { AnimationProvider } from './context/AnimationContext'
import { App } from './App'
import './theme/global.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AnimationProvider>
        <ModeProvider>
          <FinancialModelProvider>
            <NavigationProvider>
              <App />
            </NavigationProvider>
          </FinancialModelProvider>
        </ModeProvider>
      </AnimationProvider>
    </BrowserRouter>
  </StrictMode>
)
