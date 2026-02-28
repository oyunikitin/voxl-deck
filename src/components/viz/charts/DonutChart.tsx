import { useState } from 'react'
import { SVGContainer } from '../shared/SVGContainer'
import styles from './DonutChart.module.css'

interface DonutSegment {
  label: string
  value: number
  color: string
}

interface DonutChartProps {
  segments: DonutSegment[]
  size?: number
  innerRadius?: number
  className?: string
}

export function DonutChart({ segments, size = 240, innerRadius = 60, className }: DonutChartProps) {
  const [hovered, setHovered] = useState<number | null>(null)
  const cx = size / 2
  const cy = size / 2
  const r = size / 2 - 10
  const total = segments.reduce((s, seg) => s + seg.value, 0)

  let cumAngle = -90

  const paths = segments.map((seg, i) => {
    const angle = (seg.value / total) * 360
    const startAngle = cumAngle
    const endAngle = cumAngle + angle
    cumAngle = endAngle

    const startRad = (startAngle * Math.PI) / 180
    const endRad = (endAngle * Math.PI) / 180

    const x1 = cx + r * Math.cos(startRad)
    const y1 = cy + r * Math.sin(startRad)
    const x2 = cx + r * Math.cos(endRad)
    const y2 = cy + r * Math.sin(endRad)

    const ix1 = cx + innerRadius * Math.cos(startRad)
    const iy1 = cy + innerRadius * Math.sin(startRad)
    const ix2 = cx + innerRadius * Math.cos(endRad)
    const iy2 = cy + innerRadius * Math.sin(endRad)

    const largeArc = angle > 180 ? 1 : 0

    const d = [
      `M ${x1} ${y1}`,
      `A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2}`,
      `L ${ix2} ${iy2}`,
      `A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${ix1} ${iy1}`,
      'Z',
    ].join(' ')

    return (
      <path
        key={i}
        d={d}
        fill={seg.color}
        opacity={hovered !== null && hovered !== i ? 0.4 : 1}
        style={{ transition: 'opacity 0.2s, transform 0.2s', cursor: 'pointer' }}
        onMouseEnter={() => setHovered(i)}
        onMouseLeave={() => setHovered(null)}
      />
    )
  })

  const hoveredSeg = hovered !== null ? segments[hovered] : null

  return (
    <div className={className}>
      <SVGContainer width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {paths}
        <text
          x={cx}
          y={cy - 6}
          textAnchor="middle"
          className={styles.centerLabel}
        >
          {hoveredSeg ? `${Math.round((hoveredSeg.value / total) * 100)}%` : ''}
        </text>
        <text
          x={cx}
          y={cy + 14}
          textAnchor="middle"
          className={styles.centerSub}
        >
          {hoveredSeg ? hoveredSeg.label : ''}
        </text>
      </SVGContainer>
    </div>
  )
}
