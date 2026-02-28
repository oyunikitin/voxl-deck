import { useState, useRef } from 'react'
import styles from './VideoCard.module.css'
import { cn } from '@/utils/format'

interface VideoCardProps {
  src: string
  title: string
  description?: string
  className?: string
}

export function VideoCard({ src, title, description, className }: VideoCardProps) {
  const [playing, setPlaying] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  const togglePlay = () => {
    if (!videoRef.current) return
    if (playing) {
      videoRef.current.pause()
    } else {
      videoRef.current.play().catch(() => {})
    }
    setPlaying(!playing)
  }

  return (
    <div className={cn(styles.card, className)}>
      <div className={styles.videoWrap} onClick={togglePlay}>
        <video
          ref={videoRef}
          src={src}
          loop
          muted
          playsInline
          className={styles.video}
          onEnded={() => setPlaying(false)}
        />
        {!playing && (
          <div className={styles.playOverlay}>
            <span className={styles.playIcon}>▶</span>
          </div>
        )}
      </div>
      <div className={styles.info}>
        <h4 className={styles.title}>{title}</h4>
        {description && <p className={styles.desc}>{description}</p>}
      </div>
    </div>
  )
}
