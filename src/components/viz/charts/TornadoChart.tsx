import { SVGContainer } from '../shared/SVGContainer'
import styles from './TornadoChart.module.css'

interface TornadoItem {
  label: string
  low: number
  high: number
  baseline: number
}

interface TornadoChartProps {
  items: TornadoItem[]
  height?: number
  className?: string
  formatValue?: (v: number) => string
}

export function TornadoChart({
  items,
  height: totalHeight,
  className,
  formatValue = (v) => v.toFixed(0),
}: TornadoChartProps) {
  const rowH = 32
  const gap = 8
  const height = totalHeight || items.length * (rowH + gap) + 40
  const leftPad = 120
  const rightPad = 60
  const chartW = 400
  const totalW = leftPad + chartW + rightPad

  const allVals = items.flatMap((d) => [d.low, d.high, d.baseline])
  const minVal = Math.min(...allVals)
  const maxVal = Math.max(...allVals)
  const range = maxVal - minVal || 1

  const toX = (v: number) => leftPad + ((v - minVal) / range) * chartW

  return (
    <div className={className}>
      <SVGContainer width="100%" height={height} viewBox={`0 0 ${totalW} ${height}`}>
        {/* Baseline */}
        {items.length > 0 && (
          <line
            x1={toX(items[0].baseline)}
            y1={10}
            x2={toX(items[0].baseline)}
            y2={height - 10}
            stroke="var(--muted)"
            strokeWidth={1}
            strokeDasharray="4 4"
          />
        )}

        {items.map((item, i) => {
          const y = 20 + i * (rowH + gap)

          return (
            <g key={i}>
              <text x={leftPad - 8} y={y + rowH / 2 + 4} textAnchor="end" className={styles.label}>
                {item.label}
              </text>
              {/* Low bar (red side) */}
              <rect
                x={Math.min(toX(item.low), toX(item.baseline))}
                y={y}
                width={Math.abs(toX(item.baseline) - toX(item.low))}
                height={rowH}
                fill="var(--color-downside)"
                opacity={0.7}
                rx={3}
              />
              {/* High bar (green side) */}
              <rect
                x={toX(item.baseline)}
                y={y}
                width={Math.abs(toX(item.high) - toX(item.baseline))}
                height={rowH}
                fill="var(--color-heal)"
                opacity={0.7}
                rx={3}
              />
              {/* Value labels */}
              <text x={toX(item.low) - 4} y={y + rowH / 2 + 4} textAnchor="end" className={styles.val}>
                {formatValue(item.low)}
              </text>
              <text x={toX(item.high) + 4} y={y + rowH / 2 + 4} textAnchor="start" className={styles.val}>
                {formatValue(item.high)}
              </text>
            </g>
          )
        })}
      </SVGContainer>
    </div>
  )
}
