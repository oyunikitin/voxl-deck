import { useState, type ReactNode } from 'react'
import styles from './VideoLightbox.module.css'

interface VideoLightboxProps {
  src: string
  children: ReactNode
}

export function VideoLightbox({ src, children }: VideoLightboxProps) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <div onClick={() => setOpen(true)} style={{ cursor: 'pointer' }}>
        {children}
      </div>
      {open && (
        <div className={styles.overlay} onClick={() => setOpen(false)}>
          <div className={styles.content} onClick={(e) => e.stopPropagation()}>
            <button className={styles.close} onClick={() => setOpen(false)}>
              ×
            </button>
            <video
              src={src}
              controls
              autoPlay
              className={styles.video}
            />
          </div>
        </div>
      )}
    </>
  )
}
