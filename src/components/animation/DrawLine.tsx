import { useEffect, useRef } from 'react'
import { useInView } from '@/hooks/useInView'
import { useAnimation } from '@/context/AnimationContext'

interface DrawLineProps {
  d: string
  stroke?: string
  strokeWidth?: number
  duration?: number
  delay?: number
  className?: string
}

export function DrawLine({
  d,
  stroke = 'var(--color-voxl-blue)',
  strokeWidth = 2,
  duration = 1.5,
  delay = 0,
  className,
}: DrawLineProps) {
  const pathRef = useRef<SVGPathElement>(null)
  const [containerRef, inView] = useInView<HTMLDivElement>()
  const { animationsEnabled } = useAnimation()

  useEffect(() => {
    const path = pathRef.current
    if (!path) return

    const length = path.getTotalLength()
    path.style.strokeDasharray = `${length}`

    if (!inView || !animationsEnabled) {
      path.style.strokeDashoffset = `${length}`
      return
    }

    path.style.strokeDashoffset = `${length}`
    path.style.animation = `drawPath ${duration}s ease ${delay}s forwards`
  }, [inView, duration, delay, animationsEnabled])

  return (
    <div ref={containerRef} className={className}>
      <svg width="100%" height="100%" style={{ overflow: 'visible' }}>
        <path
          ref={pathRef}
          d={d}
          fill="none"
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}
