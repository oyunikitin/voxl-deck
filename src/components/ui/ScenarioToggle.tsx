import { useFinancialModel, type Scenario } from '@/context/FinancialModelContext'
import styles from './ScenarioToggle.module.css'
import { cn } from '@/utils/format'

const SCENARIOS: { id: Scenario; label: string; color: string }[] = [
  { id: 'downside', label: 'Downside', color: 'var(--color-downside)' },
  { id: 'base', label: 'Base', color: 'var(--color-base)' },
  { id: 'upside', label: 'Upside', color: 'var(--color-upside)' },
]

interface ScenarioToggleProps {
  className?: string
}

export function ScenarioToggle({ className }: ScenarioToggleProps) {
  const { scenario, setScenario } = useFinancialModel()

  return (
    <div className={cn(styles.toggle, className)}>
      {SCENARIOS.map((s) => (
        <button
          key={s.id}
          className={cn(styles.btn, scenario === s.id && styles.active)}
          style={scenario === s.id ? { borderColor: s.color, color: s.color } : {}}
          onClick={() => setScenario(s.id)}
        >
          {s.label}
        </button>
      ))}
    </div>
  )
}
