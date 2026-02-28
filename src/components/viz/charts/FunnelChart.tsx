import styles from './FunnelChart.module.css'
import { cn, formatNumber } from '@/utils/format'

interface FunnelStage {
  label: string
  value: number
  color: string
}

interface FunnelChartProps {
  stages: FunnelStage[]
  title?: string
  className?: string
}

export function FunnelChart({ stages, title, className }: FunnelChartProps) {
  const maxVal = stages[0]?.value || 1

  return (
    <div className={cn(styles.funnel, className)}>
      {title && <h4 className={styles.title}>{title}</h4>}
      {stages.map((stage, i) => {
        const widthPct = Math.max(20, (stage.value / maxVal) * 100)
        const convRate = i > 0 ? ((stage.value / stages[i - 1].value) * 100).toFixed(1) : null

        return (
          <div key={i} className={styles.stage}>
            <div
              className={styles.bar}
              style={{ width: `${widthPct}%`, background: stage.color }}
            >
              <span className={styles.label}>{stage.label}</span>
              <span className={styles.value}>{formatNumber(stage.value)}</span>
            </div>
            {convRate && (
              <span className={styles.rate}>{convRate}%</span>
            )}
          </div>
        )
      })}
    </div>
  )
}
