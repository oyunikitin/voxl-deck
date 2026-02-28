import styles from './YellowHighlightBar.module.css'
import { cn } from '@/utils/format'

interface YellowHighlightBarProps {
  className?: string
}

export function YellowHighlightBar({ className }: YellowHighlightBarProps) {
  return <div className={cn(styles.bar, className)} aria-hidden="true" />
}
