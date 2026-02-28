import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

export const SLIDE_ROUTES = [
  '/cover',
  '/summary',
  '/hook',
  '/pain-creators',
  '/pain-devs',
  '/solution',
  '/asset-graph',
  '/walkthrough',
  '/why-chain',
  '/differentiation',
  '/traction',
  '/market-map',
  '/tam-sam-som',
  '/business-model',
  '/unit-econ',
  '/financials',
  '/market-projections',
  '/roadmap',
  '/gtm',
  '/flywheel',
  '/funnels-kpis',
  '/team-ask',
] as const

export const SLIDE_TITLES = [
  'Cover',
  'Executive Summary',
  'The Hook',
  'Creator Pain',
  'Developer Pain',
  'Solution',
  'Asset Graph',
  'Walkthrough',
  'Why Blockchain',
  'Differentiation',
  'Traction',
  'Market Map',
  'TAM / SAM / SOM',
  'Business Model',
  'Unit Economics',
  'Financials',
  'Market Projections',
  'Roadmap',
  'Go-to-Market',
  'Flywheel',
  'Funnels & KPIs',
  'Team & Ask',
] as const

interface NavigationContextValue {
  currentSlide: number
  totalSlides: number
  slideRoute: string
  slideTitle: string
  goToSlide: (index: number) => void
  nextSlide: () => void
  prevSlide: () => void
  showOverview: boolean
  toggleOverview: () => void
}

const NavigationContext = createContext<NavigationContextValue | null>(null)

export function NavigationProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate()
  const location = useLocation()
  const [showOverview, setShowOverview] = useState(false)

  const currentSlide = Math.max(
    0,
    SLIDE_ROUTES.findIndex((r) => location.pathname === r)
  )

  const goToSlide = useCallback(
    (index: number) => {
      if (index >= 0 && index < SLIDE_ROUTES.length) {
        navigate(SLIDE_ROUTES[index])
        setShowOverview(false)
      }
    },
    [navigate]
  )

  const nextSlide = useCallback(() => {
    goToSlide(currentSlide + 1)
  }, [currentSlide, goToSlide])

  const prevSlide = useCallback(() => {
    goToSlide(currentSlide - 1)
  }, [currentSlide, goToSlide])

  const toggleOverview = useCallback(() => {
    setShowOverview((v) => !v)
  }, [])

  // Keyboard navigation
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        (e.target instanceof HTMLElement && e.target.isContentEditable)
      ) {
        return
      }

      switch (e.key) {
        case 'ArrowRight':
        case ' ':
          e.preventDefault()
          if (showOverview) return
          nextSlide()
          break
        case 'ArrowLeft':
          e.preventDefault()
          if (showOverview) return
          prevSlide()
          break
        case 'Escape':
          e.preventDefault()
          toggleOverview()
          break
      }
    }

    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [nextSlide, prevSlide, toggleOverview, showOverview])

  return (
    <NavigationContext.Provider
      value={{
        currentSlide,
        totalSlides: SLIDE_ROUTES.length,
        slideRoute: SLIDE_ROUTES[currentSlide],
        slideTitle: SLIDE_TITLES[currentSlide],
        goToSlide,
        nextSlide,
        prevSlide,
        showOverview,
        toggleOverview,
      }}
    >
      {children}
    </NavigationContext.Provider>
  )
}

export function useNavigation() {
  const ctx = useContext(NavigationContext)
  if (!ctx) throw new Error('useNavigation must be used within NavigationProvider')
  return ctx
}
