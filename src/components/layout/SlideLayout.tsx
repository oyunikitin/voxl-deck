import { type ReactNode } from 'react'
import styles from './SlideLayout.module.css'
import { cn } from '@/utils/format'

interface SlideLayoutProps {
  children: ReactNode
  className?: string
  variant?: 'default' | 'hero' | 'dark' | 'full'
}

export function SlideLayout({ children, className, variant = 'default' }: SlideLayoutProps) {
  return (
    <section className={cn(styles.slide, styles[variant], className)}>
      <div className={variant === 'full' ? styles.fullContent : styles.content}>
        {children}
      </div>
    </section>
  )
}
