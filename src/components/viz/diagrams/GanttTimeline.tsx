import styles from './GanttTimeline.module.css'
import { cn } from '@/utils/format'

interface GanttPhase {
  label: string
  startMonth: number
  endMonth: number
  color: string
  milestones?: { month: number; label: string }[]
}

interface GanttTimelineProps {
  phases: GanttPhase[]
  totalMonths?: number
  currentMonth?: number
  className?: string
}

export function GanttTimeline({
  phases,
  totalMonths = 24,
  currentMonth,
  className,
}: GanttTimelineProps) {
  const months = Array.from({ length: totalMonths }, (_, i) => i + 1)

  return (
    <div className={cn(styles.gantt, className)}>
      {/* Month headers */}
      <div className={styles.header}>
        <div className={styles.labelCol} />
        {months.map((m) => (
          <div
            key={m}
            className={cn(styles.monthCell, m === currentMonth && styles.currentMonth)}
          >
            {m}
          </div>
        ))}
      </div>

      {/* Phase rows */}
      {phases.map((phase, pi) => (
        <div key={pi} className={styles.row}>
          <div className={styles.labelCol}>{phase.label}</div>
          <div className={styles.barTrack}>
            <div
              className={styles.bar}
              style={{
                left: `${((phase.startMonth - 1) / totalMonths) * 100}%`,
                width: `${((phase.endMonth - phase.startMonth + 1) / totalMonths) * 100}%`,
                background: phase.color,
              }}
            />
            {phase.milestones?.map((ms, mi) => (
              <div
                key={mi}
                className={styles.milestone}
                style={{ left: `${((ms.month - 0.5) / totalMonths) * 100}%` }}
                title={ms.label}
              >
                ◆
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* "You Are Here" marker */}
      {currentMonth && (
        <div
          className={styles.nowLine}
          style={{ left: `calc(120px + ${((currentMonth - 0.5) / totalMonths) * 100}% * (100% - 120px) / 100%)` }}
        />
      )}
    </div>
  )
}
