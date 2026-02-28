import { SVGContainer } from '../shared/SVGContainer'
import styles from './StackedBarChart.module.css'

interface StackedBarData {
  label: string
  segments: { label: string; value: number; color: string }[]
}

interface StackedBarChartProps {
  data: StackedBarData[]
  height?: number
  className?: string
}

export function StackedBarChart({ data, height = 280, className }: StackedBarChartProps) {
  const maxTotal = Math.max(...data.map((d) => d.segments.reduce((s, seg) => s + seg.value, 0)))
  const barWidth = 50
  const gap = 24
  const leftPad = 50
  const topPad = 10
  const bottomPad = 40
  const chartH = height - topPad - bottomPad
  const chartW = data.length * (barWidth + gap) - gap + leftPad + 20

  return (
    <div className={className}>
      <SVGContainer width="100%" height={height} viewBox={`0 0 ${chartW} ${height}`}>
        {data.map((d, i) => {
          const x = leftPad + i * (barWidth + gap)
          let y = topPad + chartH

          return (
            <g key={i}>
              {d.segments.map((seg, si) => {
                const segH = (seg.value / maxTotal) * chartH
                y -= segH
                return (
                  <rect
                    key={si}
                    x={x}
                    y={y}
                    width={barWidth}
                    height={segH}
                    fill={seg.color}
                    rx={si === d.segments.length - 1 ? 4 : 0}
                  />
                )
              })}
              <text
                x={x + barWidth / 2}
                y={topPad + chartH + 20}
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
