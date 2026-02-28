import { useRef, useEffect } from 'react'
import { useInView } from '@/hooks/useInView'
import styles from './LazyVideo.module.css'
import { cn } from '@/utils/format'

interface LazyVideoProps {
  src: string
  poster?: string
  autoPlay?: boolean
  loop?: boolean
  muted?: boolean
  className?: string
}

export function LazyVideo({
  src,
  poster,
  autoPlay = false,
  loop = true,
  muted = true,
  className,
}: LazyVideoProps) {
  const [containerRef, inView] = useInView<HTMLDivElement>()
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (inView && autoPlay && videoRef.current) {
      videoRef.current.play().catch(() => {})
    }
  }, [inView, autoPlay])

  return (
    <div ref={containerRef} className={cn(styles.container, className)}>
      {inView && (
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          loop={loop}
          muted={muted}
          playsInline
          className={styles.video}
        />
      )}
    </div>
  )
}
