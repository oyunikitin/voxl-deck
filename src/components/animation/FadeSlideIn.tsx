import { type ReactNode, type CSSProperties } from 'react'
import { useInView } from '@/hooks/useInView'
import { useAnimation } from '@/context/AnimationContext'

interface FadeSlideInProps {
  children: ReactNode
  direction?: 'up' | 'down' | 'left' | 'right'
  delay?: number
  duration?: number
  className?: string
}

export function FadeSlideIn({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.5,
  className,
}: FadeSlideInProps) {
  const [ref, inView] = useInView<HTMLDivElement>()
  const { animationsEnabled } = useAnimation()

  const animName = `slide${direction.charAt(0).toUpperCase() + direction.slice(1)}`

  const style: CSSProperties = animationsEnabled
    ? {
        opacity: inView ? 1 : 0,
        animation: inView ? `${animName} ${duration}s ease ${delay}s both` : 'none',
      }
    : {}

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  )
}
