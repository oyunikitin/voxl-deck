import { useMode, type PresentationMode } from '@/context/ModeContext'
import styles from './ModeSwitcher.module.css'

const MODES: { id: PresentationMode; label: string }[] = [
  { id: 'presenter', label: 'Presenter' },
  { id: 'investor', label: 'Investor' },
  { id: 'builder', label: 'Builder' },
]

export function ModeSwitcher() {
  const { mode, setMode } = useMode()

  return (
    <div className={styles.switcher} role="tablist" aria-label="Presentation mode">
      {MODES.map((m) => (
        <button
          key={m.id}
          role="tab"
          aria-selected={mode === m.id}
          className={`${styles.tab} ${mode === m.id ? styles.active : ''}`}
          onClick={() => setMode(m.id)}
        >
          {m.label}
        </button>
      ))}
    </div>
  )
}
