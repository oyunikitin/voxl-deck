import { useNavigation } from '@/context/NavigationContext'
import { ModeSwitcher } from '@/components/mode/ModeSwitcher'
import styles from './NavigationBar.module.css'

export function NavigationBar() {
  const { currentSlide, totalSlides, prevSlide, nextSlide } = useNavigation()

  return (
    <nav className={styles.nav} aria-label="Slide navigation">
      <div className={styles.left}>
        <VoxlLogoSmall />
      </div>

      <div className={styles.center}>
        <button
          className={styles.arrowBtn}
          onClick={prevSlide}
          disabled={currentSlide === 0}
          aria-label="Previous slide"
        >
          ‹
        </button>
        <span className={styles.progress}>
          {currentSlide + 1} / {totalSlides}
        </span>
        <button
          className={styles.arrowBtn}
          onClick={nextSlide}
          disabled={currentSlide === totalSlides - 1}
          aria-label="Next slide"
        >
          ›
        </button>
      </div>

      <div className={styles.right}>
        <ModeSwitcher />
      </div>
    </nav>
  )
}

function VoxlLogoSmall() {
  return (
    <img
      src="/assets/shared/voxl_logo.svg"
      alt="VOXL"
      className={styles.logo}
      data-pixel
    />
  )
}
