import { Children, type ReactNode, type CSSProperties } from 'react'
import { useInView } from '@/hooks/useInView'
import { useAnimation } from '@/context/AnimationContext'

interface StaggerChildrenProps {
  children: ReactNode
  staggerMs?: number
  className?: string
}

export function StaggerChildren({ children, staggerMs = 100, className }: StaggerChildrenProps) {
  const [ref, inView] = useInView<HTMLDivElement>()
  const { animationsEnabled } = useAnimation()

  return (
    <div ref={ref} className={className}>
      {Children.map(children, (child, i) => {
        const style: CSSProperties = animationsEnabled
          ? {
              opacity: inView ? 1 : 0,
              animation: inView
                ? `slideUp 0.4s ease ${i * staggerMs}ms both`
                : 'none',
            }
          : {}

        return <div style={style}>{child}</div>
      })}
    </div>
  )
}
