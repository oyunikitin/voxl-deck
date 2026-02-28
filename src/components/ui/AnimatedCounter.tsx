import { useCountUp } from '@/hooks/useCountUp'
import { useInView } from '@/hooks/useInView'
import { formatNumber, formatCurrency } from '@/utils/format'
import styles from './AnimatedCounter.module.css'
import { cn } from '@/utils/format'

interface AnimatedCounterProps {
  value: number
  duration?: number
  format?: 'number' | 'currency' | 'percent'
  prefix?: string
  suffix?: string
  label?: string
  className?: string
}

export function AnimatedCounter({
  value,
  duration = 1500,
  format = 'number',
  prefix = '',
  suffix = '',
  label,
  className,
}: AnimatedCounterProps) {
  const [ref, inView] = useInView()
  const count = useCountUp(value, duration, inView)

  const formatted =
    format === 'currency'
      ? formatCurrency(count)
      : format === 'percent'
        ? `${count}%`
        : formatNumber(count)

  return (
    <div ref={ref} className={cn(styles.counter, className)}>
      <span className={styles.value}>
        {prefix}
        {formatted}
        {suffix}
      </span>
      {label && <span className={styles.label}>{label}</span>}
    </div>
  )
}
