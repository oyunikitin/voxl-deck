import { useState, type ReactNode } from 'react'
import styles from './ExpandableSection.module.css'
import { cn } from '@/utils/format'

interface ExpandableSectionProps {
  title: string
  children: ReactNode
  defaultOpen?: boolean
  className?: string
}

export function ExpandableSection({ title, children, defaultOpen = false, className }: ExpandableSectionProps) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className={cn(styles.section, className)}>
      <button className={styles.header} onClick={() => setOpen(!open)} aria-expanded={open}>
        <span className={styles.title}>{title}</span>
        <span className={cn(styles.chevron, open && styles.open)}>▾</span>
      </button>
      {open && <div className={styles.content}>{children}</div>}
    </div>
  )
}
