import styles from './ScanlineOverlay.module.css'

interface ScanlineOverlayProps {
  opacity?: number
}

export function ScanlineOverlay({ opacity = 0.15 }: ScanlineOverlayProps) {
  return (
    <div
      className={styles.overlay}
      style={{ opacity }}
      aria-hidden="true"
    />
  )
}
