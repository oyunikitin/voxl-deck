import { useInView } from '@/hooks/useInView'
import styles from './DominoCascade.module.css'
import { cn } from '@/utils/format'

interface DominoItem {
  label: string
  description: string
  color: string
  metric?: string
}

interface DominoCascadeProps {
  items: DominoItem[]
  className?: string
}

export function DominoCascade({ items, className }: DominoCascadeProps) {
  const [ref, inView] = useInView<HTMLDivElement>()

  return (
    <div ref={ref} className={cn(styles.cascade, className)}>
      {items.map((item, i) => (
        <div
          key={i}
          className={cn(styles.domino, inView && styles.fallen)}
          style={{
            borderLeftColor: item.color,
            animationDelay: `${i * 200}ms`,
          }}
        >
          <div className={styles.header}>
            <span className={styles.number}>{i + 1}</span>
            <span className={styles.label}>{item.label}</span>
          </div>
          <p className={styles.desc}>{item.description}</p>
          {item.metric && <span className={styles.metric}>{item.metric}</span>}
          {i < items.length - 1 && <span className={styles.arrow}>→</span>}
        </div>
      ))}
    </div>
  )
}
