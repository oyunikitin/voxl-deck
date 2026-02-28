import { useMode } from '@/context/ModeContext'
import { downloadJSON } from '@/utils/export'
import styles from './ExportButton.module.css'

interface ExportButtonProps {
  data: unknown
  filename: string
  label?: string
}

export function ExportButton({ data, filename, label = 'Export JSON' }: ExportButtonProps) {
  const { isBuilder } = useMode()
  if (!isBuilder) return null

  return (
    <button className={styles.btn} onClick={() => downloadJSON(data, filename)}>
      {label}
    </button>
  )
}
