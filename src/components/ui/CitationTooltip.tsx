import { useState, type ReactNode } from 'react'
import styles from './CitationTooltip.module.css'

interface CitationTooltipProps {
  source: string
  confidence?: 'confirmed' | 'target' | 'assumption' | 'derived'
  children: ReactNode
}

export function CitationTooltip({ source, confidence = 'confirmed', children }: CitationTooltipProps) {
  const [show, setShow] = useState(false)

  return (
    <span
      className={styles.wrapper}
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
    >
      {children}
      <span className={styles.marker}>*</span>
      {show && (
        <span className={styles.tooltip}>
          <span className={`${styles.badge} ${styles[confidence]}`}>{confidence}</span>
          <span className={styles.source}>{source}</span>
        </span>
      )}
    </span>
  )
}
