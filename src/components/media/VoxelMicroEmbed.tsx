import styles from './VoxelMicroEmbed.module.css'
import { cn } from '@/utils/format'

interface VoxelMicroEmbedProps {
  className?: string
  height?: number
}

export function VoxelMicroEmbed({ className, height = 500 }: VoxelMicroEmbedProps) {
  return (
    <div className={cn(styles.wrapper, className)}>
      <iframe
        src="https://voxlmicrocosm.vercel.app/"
        style={{ height: `${height}px` }}
        className={styles.iframe}
        loading="lazy"
        allow="autoplay"
        title="VOXL Microcosm — Live voxel editor demo"
      />
    </div>
  )
}
