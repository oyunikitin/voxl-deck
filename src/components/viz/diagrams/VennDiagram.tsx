import { useState } from 'react'
import { SVGContainer } from '../shared/SVGContainer'
import styles from './VennDiagram.module.css'

interface VennCircle {
  id: string
  label: string
  color: string
  cx: number
  cy: number
  r: number
}

interface VennDiagramProps {
  circles: VennCircle[]
  centerLabel?: string
  size?: number
  className?: string
}

export function VennDiagram({ circles, centerLabel, size = 400, className }: VennDiagramProps) {
  const [hovered, setHovered] = useState<string | null>(null)

  return (
    <div className={className}>
      <SVGContainer width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {circles.map((c) => (
          <g
            key={c.id}
            onMouseEnter={() => setHovered(c.id)}
            onMouseLeave={() => setHovered(null)}
            style={{ cursor: 'pointer' }}
          >
            <circle
              cx={c.cx}
              cy={c.cy}
              r={c.r}
              fill={c.color}
              opacity={hovered === c.id ? 0.35 : 0.2}
              stroke={c.color}
              strokeWidth={hovered === c.id ? 2.5 : 1.5}
            />
            <text
              x={c.cx}
              y={c.cy}
              textAnchor="middle"
              className={styles.circleLabel}
              fill={c.color}
            >
              {c.label}
            </text>
          </g>
        ))}
        {centerLabel && (
          <text
            x={size / 2}
            y={size / 2}
            textAnchor="middle"
            className={styles.centerLabel}
          >
            {centerLabel}
          </text>
        )}
      </SVGContainer>
    </div>
  )
}
