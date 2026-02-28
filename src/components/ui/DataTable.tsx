import styles from './DataTable.module.css'
import { cn } from '@/utils/format'

interface DataTableProps {
  headers: string[]
  rows: (string | number)[][]
  highlightRow?: number
  className?: string
}

export function DataTable({ headers, rows, highlightRow, className }: DataTableProps) {
  return (
    <div className={cn(styles.wrapper, className)}>
      <table className={styles.table}>
        <thead>
          <tr>
            {headers.map((h, i) => (
              <th key={i}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr key={ri} className={ri === highlightRow ? styles.highlight : undefined}>
              {row.map((cell, ci) => (
                <td key={ci}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
