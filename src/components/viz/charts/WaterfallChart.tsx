import { SVGContainer } from '../shared/SVGContainer'
import styles from './WaterfallChart.module.css'

interface WaterfallItem {
  label: string
  value: number
  isTotal?: boolean
}

interface WaterfallChartProps {
  data: WaterfallItem[]
  height?: number
  className?: string
}

export function WaterfallChart({ data, height = 280, className }: WaterfallChartProps) {
  const barWidth = 50
  const gap = 16
  const leftPad = 50
  const topPad = 20
  const bottomPad = 50
  const chartH = height - topPad - bottomPad
  const chartW = data.length * (barWidth + gap) - gap + leftPad + 20

  let runningTotal = 0
  const processed = data.map((d) => {
    if (d.isTotal) {
      return { ...d, start: 0, end: runningTotal }
    }
    const start = runningTotal
    runningTotal += d.value
    return { ...d, start, end: runningTotal }
  })

  const allVals = processed.flatMap((d) => [d.start, d.end])
  const maxVal = Math.max(...allVals) * 1.1
  const minVal = Math.min(0, ...allVals) * 1.1
  const range = maxVal - minVal || 1

  const toY = (v: number) => topPad + chartH - ((v - minVal) / range) * chartH

  return (
    <div className={className}>
      <SVGContainer width="100%" height={height} viewBox={`0 0 ${chartW} ${height}`}>
        {/* Zero line */}
        <line x1={leftPad} y1={toY(0)} x2={chartW} y2={toY(0)} stroke="var(--border)" strokeWidth={1} />

        {processed.map((d, i) => {
          const x = leftPad + i * (barWidth + gap)
          const y1 = toY(d.start)
          const y2 = toY(d.end)
          const barH = Math.abs(y1 - y2)
          const barY = Math.min(y1, y2)
          const isPositive = d.end >= d.start

          return (
            <g key={i}>
              <rect
                x={x}
                y={barY}
                width={barWidth}
                height={Math.max(barH, 1)}
                rx={3}
                fill={d.isTotal ? 'var(--color-voxl-blue)' : isPositive ? 'var(--color-heal)' : 'var(--color-downside)'}
                opacity={0.8}
              />
              {/* Connector line to next bar */}
              {i < processed.length - 1 && !data[i + 1].isTotal && (
                <line
                  x1={x + barWidth}
                  y1={toY(d.end)}
                  x2={x + barWidth + gap}
                  y2={toY(d.end)}
                  stroke="var(--muted)"
                  strokeWidth={0.5}
                  strokeDasharray="2 2"
                />
              )}
              <text
                x={x + barWidth / 2}
                y={height - 10}
                textAnchor="middle"
                className={styles.label}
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
