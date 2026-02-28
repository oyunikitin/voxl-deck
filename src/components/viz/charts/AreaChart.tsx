import { SVGContainer } from '../shared/SVGContainer'
import styles from './AreaChart.module.css'

interface AreaDataset {
  label: string
  values: number[]
  color: string
}

interface AreaChartProps {
  datasets: AreaDataset[]
  labels: string[]
  height?: number
  className?: string
}

export function AreaChart({ datasets, labels, height = 250, className }: AreaChartProps) {
  const allValues = datasets.flatMap((d) => d.values)
  const maxVal = Math.max(...allValues) * 1.1
  const leftPad = 60
  const rightPad = 20
  const topPad = 20
  const bottomPad = 40
  const chartW = 600
  const chartH = height - topPad - bottomPad
  const totalW = chartW + leftPad + rightPad

  const xStep = chartW / (labels.length - 1 || 1)
  const toX = (i: number) => leftPad + i * xStep
  const toY = (v: number) => topPad + chartH - (v / maxVal) * chartH

  return (
    <div className={className}>
      <SVGContainer width="100%" height={height} viewBox={`0 0 ${totalW} ${height}`}>
        {/* Grid */}
        {[0, 0.25, 0.5, 0.75, 1].map((pct) => {
          const y = toY(maxVal * pct)
          return (
            <g key={pct}>
              <line x1={leftPad} y1={y} x2={leftPad + chartW} y2={y} stroke="var(--border)" strokeWidth={0.5} />
              <text x={leftPad - 8} y={y + 4} textAnchor="end" className={styles.axisLabel}>
                {Math.round(maxVal * pct)}
              </text>
            </g>
          )
        })}

        {labels.map((l, i) => (
          <text key={i} x={toX(i)} y={height - 8} textAnchor="middle" className={styles.axisLabel}>{l}</text>
        ))}

        {/* Areas (render in reverse order so first is on top) */}
        {[...datasets].reverse().map((ds) => {
          const linePoints = ds.values.map((v, i) => `${toX(i)},${toY(v)}`).join(' ')
          const areaPoints = [
            `${toX(0)},${toY(0)}`,
            ...ds.values.map((v, i) => `${toX(i)},${toY(v)}`),
            `${toX(ds.values.length - 1)},${toY(0)}`,
          ].join(' ')

          return (
            <g key={ds.label}>
              <polygon points={areaPoints} fill={ds.color} opacity={0.15} />
              <polyline points={linePoints} fill="none" stroke={ds.color} strokeWidth={2} />
            </g>
          )
        })}
      </SVGContainer>
    </div>
  )
}
