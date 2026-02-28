import styles from './Toggle.module.css'
import { cn } from '@/utils/format'

interface ToggleProps {
  labelA: string
  labelB: string
  value: boolean
  onChange: (v: boolean) => void
  className?: string
}

export function Toggle({ labelA, labelB, value, onChange, className }: ToggleProps) {
  return (
    <div className={cn(styles.toggle, className)}>
      <span className={cn(styles.label, !value && styles.activeLabel)}>{labelA}</span>
      <button
        className={cn(styles.switch, value && styles.on)}
        onClick={() => onChange(!value)}
        role="switch"
        aria-checked={value}
      >
        <span className={styles.thumb} />
      </button>
      <span className={cn(styles.label, value && styles.activeLabel)}>{labelB}</span>
    </div>
  )
}
