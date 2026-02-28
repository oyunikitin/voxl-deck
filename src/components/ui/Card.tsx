import { type ReactNode, type CSSProperties } from 'react'
import styles from './Card.module.css'
import { cn } from '@/utils/format'

interface CardProps {
  children: ReactNode
  className?: string
  accentColor?: string
  onClick?: () => void
  hoverable?: boolean
  style?: CSSProperties
}

export function Card({ children, className, accentColor, onClick, hoverable, style }: CardProps) {
  return (
    <div
      className={cn(styles.card, hoverable && styles.hoverable, className)}
      style={{
        ...(accentColor ? { borderLeftColor: accentColor } : {}),
        ...style,
      }}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {children}
    </div>
  )
}
