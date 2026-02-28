import { SVGContainer } from '../shared/SVGContainer'
import styles from './BarChart.module.css'

interface BarData {
  label: string
  value: number
  color?: string
}

interface BarChartProps {
  data: BarData[]
  height?: number
  className?: string
}

export function BarChart({ data, height = 250, className }: BarChartProps) {
  const maxVal = Math.max(...data.map((d) => d.value))
  const barWidth = 40
  const gap = 20
  const chartWidth = data.length * (barWidth + gap) - gap + 60
  const chartHeight = height - 40
  const leftPad = 50

  return (
    <div className={className}>
      <SVGContainer width="100%" height={height} viewBox={`0 0 ${chartWidth + leftPad} ${height}`}>
        {/* Y axis labels */}
        {[0, 0.25, 0.5, 0.75, 1].map((pct) => {
          const y = chartHeight - pct * chartHeight + 10
          const val = Math.round(maxVal * pct)
          return (
            <g key={pct}>
              <line x1={leftPad} y1={y} x2={chartWidth + leftPad} y2={y} stroke="var(--border)" strokeWidth={0.5} />
              <text x={leftPad - 8} y={y + 4} textAnchor="end" className={styles.axisLabel}>{val}</text>
            </g>
          )
        })}

        {/* Bars */}
        {data.map((d, i) => {
          const barH = (d.value / maxVal) * chartHeight
          const x = leftPad + i * (barWidth + gap)
          const y = chartHeight - barH + 10

          return (
            <g key={i}>
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={barH}
                rx={4}
                fill={d.color || 'var(--color-voxl-blue)'}
                opacity={0.85}
              />
              <text
                x={x + barWidth / 2}
                y={chartHeight + 28}
                textAnchor="middle"
                className={styles.barLabel}
              >
                {d.label}
              </text>
            </g>
          )
        })}
      </SVGContainer>
    </div>
  )
}
