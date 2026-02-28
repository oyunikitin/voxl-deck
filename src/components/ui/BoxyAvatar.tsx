import styles from './BoxyAvatar.module.css'
import { cn } from '@/utils/format'

interface BoxyAvatarProps {
  size?: number
  name?: string
  className?: string
}

export function BoxyAvatar({ size = 48, name, className }: BoxyAvatarProps) {
  return (
    <div
      className={cn(styles.avatar, className)}
      style={{ width: size, height: size }}
      title={name}
    >
      <div className={styles.face}>
        <div className={styles.eyes}>
          <span className={styles.eye} />
          <span className={styles.eye} />
        </div>
      </div>
    </div>
  )
}
