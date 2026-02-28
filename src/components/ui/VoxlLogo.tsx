import styles from './VoxlLogo.module.css'
import { cn } from '@/utils/format'

interface VoxlLogoProps {
  variant?: 'dark' | 'blue' | 'white'
  size?: number
  className?: string
}

export function VoxlLogo({ variant = 'dark', size = 120, className }: VoxlLogoProps) {
  const src =
    variant === 'blue'
      ? '/assets/shared/voxl_logo_blue.svg'
      : '/assets/shared/voxl_logo.svg'

  return (
    <img
      src={src}
      alt="VOXL"
      className={cn(styles.logo, variant === 'white' && styles.white, className)}
      style={{ height: size }}
      data-pixel
    />
  )
}
