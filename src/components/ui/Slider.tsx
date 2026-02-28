import { type ChangeEvent } from 'react'
import styles from './Slider.module.css'
import { cn } from '@/utils/format'

interface SliderProps {
  label: string
  value: number
  min: number
  max: number
  step?: number
  onChange: (value: number) => void
  format?: (v: number) => string
  className?: string
}

export function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  format,
  className,
}: SliderProps) {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(Number(e.target.value))
  }

  const displayValue = format ? format(value) : value.toString()

  return (
    <div className={cn(styles.slider, className)}>
      <div className={styles.header}>
        <label className={styles.label}>{label}</label>
        <span className={styles.value}>{displayValue}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={handleChange}
        className={styles.input}
      />
    </div>
  )
}
