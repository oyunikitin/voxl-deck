import styles from './StatusBadge.module.css'
import { cn } from '@/utils/format'

interface StatusBadgeProps {
  status: 'confirmed' | 'target' | 'assumption' | 'derived'
  label?: string
  className?: string
}

const STATUS_LABELS: Record<string, string> = {
  confirmed: 'Confirmed',
  target: 'Target',
  assumption: 'Assumption',
  derived: 'Derived',
}

export function StatusBadge({ status, label, className }: StatusBadgeProps) {
  return (
    <span className={cn(styles.badge, styles[status], className)}>
      {label || STATUS_LABELS[status]}
    </span>
  )
}
