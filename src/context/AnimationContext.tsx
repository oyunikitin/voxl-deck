import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'

interface AnimationContextValue {
  animationsEnabled: boolean
  toggleAnimations: () => void
  prefersReducedMotion: boolean
}

const AnimationContext = createContext<AnimationContextValue | null>(null)

export function AnimationProvider({ children }: { children: ReactNode }) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  const [manualOverride, setManualOverride] = useState<boolean | null>(null)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mq.matches)
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  const animationsEnabled = manualOverride ?? !prefersReducedMotion

  const toggleAnimations = () => {
    setManualOverride((prev) => (prev === null ? prefersReducedMotion : !prev))
  }

  return (
    <AnimationContext.Provider value={{ animationsEnabled, toggleAnimations, prefersReducedMotion }}>
      {children}
    </AnimationContext.Provider>
  )
}

export function useAnimation() {
  const ctx = useContext(AnimationContext)
  if (!ctx) throw new Error('useAnimation must be used within AnimationProvider')
  return ctx
}
