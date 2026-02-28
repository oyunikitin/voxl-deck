import { useNavigation, SLIDE_TITLES } from '@/context/NavigationContext'
import styles from './SlideOverview.module.css'

export function SlideOverview() {
  const { currentSlide, goToSlide, toggleOverview } = useNavigation()

  return (
    <div className={styles.overlay} onClick={toggleOverview}>
      <div className={styles.grid} onClick={(e) => e.stopPropagation()}>
        <h2 className={styles.title}>Slide Overview</h2>
        <p className={styles.hint}>Press ESC to close</p>
        <div className={styles.slides}>
          {SLIDE_TITLES.map((title, i) => (
            <button
              key={i}
              className={`${styles.card} ${i === currentSlide ? styles.active : ''}`}
              onClick={() => goToSlide(i)}
            >
              <span className={styles.number}>{i + 1}</span>
              <span className={styles.label}>{title}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
