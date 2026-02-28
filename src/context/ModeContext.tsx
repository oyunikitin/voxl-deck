import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'

export type PresentationMode = 'presenter' | 'investor' | 'builder'

interface ModeContextValue {
  mode: PresentationMode
  setMode: (mode: PresentationMode) => void
  isPresenter: boolean
  isInvestor: boolean
  isBuilder: boolean
}

const ModeContext = createContext<ModeContextValue | null>(null)

const STORAGE_KEY = 'voxl-deck-mode'

export function ModeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<PresentationMode>(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'presenter' || saved === 'investor' || saved === 'builder') return saved
    return 'presenter'
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, mode)
  }, [mode])

  const setMode = (m: PresentationMode) => setModeState(m)

  return (
    <ModeContext.Provider
      value={{
        mode,
        setMode,
        isPresenter: mode === 'presenter',
        isInvestor: mode === 'investor',
        isBuilder: mode === 'builder',
      }}
    >
      {children}
    </ModeContext.Provider>
  )
}

export function useMode() {
  const ctx = useContext(ModeContext)
  if (!ctx) throw new Error('useMode must be used within ModeProvider')
  return ctx
}
