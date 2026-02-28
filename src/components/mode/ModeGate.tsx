import { type ReactNode } from 'react'
import { useMode, type PresentationMode } from '@/context/ModeContext'

interface ModeGateProps {
  show?: PresentationMode | PresentationMode[]
  hide?: PresentationMode | PresentationMode[]
  children: ReactNode
}

export function ModeGate({ show, hide, children }: ModeGateProps) {
  const { mode } = useMode()

  if (show) {
    const allowed = Array.isArray(show) ? show : [show]
    if (!allowed.includes(mode)) return null
  }

  if (hide) {
    const blocked = Array.isArray(hide) ? hide : [hide]
    if (blocked.includes(mode)) return null
  }

  return <>{children}</>
}
