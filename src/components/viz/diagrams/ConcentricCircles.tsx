import { useState } from 'react'
import { SVGContainer } from '../shared/SVGContainer'
import { formatCurrency } from '@/utils/format'
import styles from './ConcentricCircles.module.css'

interface CircleData {
  label: string
  value: number
  color: string
  description?: string
}

interface ConcentricCirclesProps {
  circles: CircleData[]
  size?: number
  className?: string
}

export function ConcentricCircles({ circles, size = 400, className }: ConcentricCirclesProps) {
  const [hovered, setHovered] = useState<number | null>(null)
  const cx = size / 2
  const cy = size / 2
  const maxR = size / 2 - 30

  // Render from largest (outermost) to smallest
  const sorted = [...circles].reverse()

  return (
    <div className={className}>
      <SVGContainer width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {sorted.map((circle, i) => {
          const r = maxR * ((sorted.length - i) / sorted.length)
          const isHovered = hovered === sorted.length - 1 - i

          return (
            <g
              key={circle.label}
              onMouseEnter={() => setHovered(sorted.length - 1 - i)}
              onMouseLeave={() => setHovered(null)}
              style={{ cursor: 'pointer' }}
            >
              <circle
                cx={cx}
                cy={cy}
                r={r}
                fill={circle.color}
                opacity={isHovered ? 0.4 : 0.2}
                stroke={circle.color}
                strokeWidth={isHovered ? 2 : 1}
              />
              {/* Label at edge */}
              <text
                x={cx + r * 0.7}
                y={cy - r * 0.7}
                className={styles.circleLabel}
                fill={circle.color}
              >
                {circle.label}
              </text>
              {i === sorted.length - 1 && (
                <>
                  <text x={cx} y={cy - 8} textAnchor="middle" className={styles.centerValue}>
                    {formatCurrency(circle.value)}
                  </text>
                  <text x={cx} y={cy + 12} textAnchor="middle" className={styles.centerLabel}>
                    {circle.label}
                  </text>
                </>
              )}
            </g>
          )
        })}

        {/* Hovered info */}
        {hovered !== null && (
          <text x={cx} y={size - 10} textAnchor="middle" className={styles.hoverInfo}>
            {circles[hovered].label}: {formatCurrency(circles[hovered].value)}
            {circles[hovered].description ? ` — ${circles[hovered].description}` : ''}
          </text>
        )}
      </SVGContainer>
    </div>
  )
}
