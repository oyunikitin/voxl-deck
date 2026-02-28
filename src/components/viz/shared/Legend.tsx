import styles from './Legend.module.css'
import { cn } from '@/utils/format'

interface LegendItem {
  label: string
  color: string
}

interface LegendProps {
  items: LegendItem[]
  className?: string
}

export function Legend({ items, className }: LegendProps) {
  return (
    <div className={cn(styles.legend, className)}>
      {items.map((item) => (
        <div key={item.label} className={styles.item}>
          <span className={styles.dot} style={{ background: item.color }} />
          <span className={styles.label}>{item.label}</span>
        </div>
      ))}
    </div>
  )
}
