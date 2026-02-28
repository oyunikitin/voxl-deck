import { useState, type ReactNode } from 'react'
import styles from './Tooltip.module.css'

interface TooltipProps {
  content: ReactNode
  children: ReactNode
}

export function Tooltip({ content, children }: TooltipProps) {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null)

  return (
    <g
      onMouseMove={(e) => {
        const svg = (e.target as SVGElement).closest('svg')
        if (!svg) return
        const rect = svg.getBoundingClientRect()
        setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top })
      }}
      onMouseLeave={() => setPos(null)}
    >
      {children}
      {pos && (
        <foreignObject x={pos.x + 12} y={pos.y - 40} width={200} height={80}>
          <div className={styles.tooltip}>{content}</div>
        </foreignObject>
      )}
    </g>
  )
}
