import { SVGContainer } from '../shared/SVGContainer'
import styles from './MomentumGauge.module.css'

interface MomentumGaugeProps {
  value: number // 0-100
  label?: string
  size?: number
  className?: string
}

export function MomentumGauge({ value, label = 'Momentum', size = 180, className }: MomentumGaugeProps) {
  const cx = size / 2
  const cy = size / 2 + 10
  const r = size / 2 - 20
  const startAngle = -210
  const endAngle = 30
  const totalAngle = endAngle - startAngle
  const currentAngle = startAngle + (value / 100) * totalAngle

  const toX = (a: number) => cx + r * Math.cos((a * Math.PI) / 180)
  const toY = (a: number) => cy + r * Math.sin((a * Math.PI) / 180)

  // Arc path for background
  const arcBg = describeArc(cx, cy, r, startAngle, endAngle)
  const arcFg = describeArc(cx, cy, r, startAngle, currentAngle)

  // Needle
  const needleLen = r - 10
  const nx = cx + needleLen * Math.cos((currentAngle * Math.PI) / 180)
  const ny = cy + needleLen * Math.sin((currentAngle * Math.PI) / 180)

  const color =
    value < 30 ? 'var(--color-downside)' : value < 70 ? 'var(--color-voxl-gold)' : 'var(--color-heal)'

  return (
    <div className={className}>
      <SVGContainer width={size} height={size * 0.7} viewBox={`0 0 ${size} ${size * 0.7}`}>
        {/* Background arc */}
        <path d={arcBg} fill="none" stroke="var(--border)" strokeWidth={8} strokeLinecap="round" />
        {/* Value arc */}
        <path d={arcFg} fill="none" stroke={color} strokeWidth={8} strokeLinecap="round" />
        {/* Needle */}
        <line x1={cx} y1={cy} x2={nx} y2={ny} stroke="var(--text)" strokeWidth={2} />
        <circle cx={cx} cy={cy} r={4} fill="var(--text)" />
        {/* Value text */}
        <text x={cx} y={cy + 24} textAnchor="middle" className={styles.value}>
          {Math.round(value)}%
        </text>
        <text x={cx} y={cy + 38} textAnchor="middle" className={styles.label}>
          {label}
        </text>
      </SVGContainer>
    </div>
  )
}

function describeArc(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const startRad = (startAngle * Math.PI) / 180
  const endRad = (endAngle * Math.PI) / 180
  const x1 = cx + r * Math.cos(startRad)
  const y1 = cy + r * Math.sin(startRad)
  const x2 = cx + r * Math.cos(endRad)
  const y2 = cy + r * Math.sin(endRad)
  const largeArc = endAngle - startAngle > 180 ? 1 : 0
  return `M ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2}`
}
