import { useState } from 'react'
import styles from './CreatorDashboardMockup.module.css'
import { cn } from '@/utils/format'

interface CreatorDashboardMockupProps {
  className?: string
}

const STATS = [
  { label: 'Total Earnings',  value: '$12,450', accent: 'green' as const },
  { label: 'Active Assets',   value: '24',      accent: 'blue' as const },
  { label: 'Remix Count',     value: '1,283',   accent: 'blue' as const },
  { label: 'Avg Rating',      value: '4.8',     accent: 'gold' as const },
]

const CHART_MONTHS = [
  { label: 'Sep', value: 680,   height: 22 },
  { label: 'Oct', value: 1120,  height: 38 },
  { label: 'Nov', value: 1540,  height: 52 },
  { label: 'Dec', value: 1890,  height: 64 },
  { label: 'Jan', value: 2200,  height: 76 },
  { label: 'Feb', value: 2450,  height: 88 },
]

const ASSETS_TABLE = [
  { name: 'Neon Cityscape', type: 'World',     remixes: 142, earnings: '$3,200', status: 'live' as const },
  { name: 'Cyber Mech',     type: 'Character', remixes: 89,  earnings: '$2,100', status: 'live' as const },
  { name: 'Pixel Sword',    type: 'Item',      remixes: 214, earnings: '$1,650', status: 'live' as const },
  { name: 'Sky Castle',     type: 'World',     remixes: 0,   earnings: '$0',     status: 'draft' as const },
]

const accentClass = {
  green: styles.statGreen,
  blue: styles.statBlue,
  gold: styles.statGold,
} as const

type TimeRange = '6M' | '1Y' | 'All'

export function CreatorDashboardMockup({ className }: CreatorDashboardMockupProps) {
  const [hoveredBar, setHoveredBar] = useState<number | null>(null)
  const [hoveredRow, setHoveredRow] = useState<string | null>(null)
  const [timeRange, setTimeRange] = useState<TimeRange>('6M')
  const [sortBy, setSortBy] = useState<'remixes' | 'earnings'>('earnings')

  const sortedAssets = [...ASSETS_TABLE].sort((a, b) => {
    if (sortBy === 'remixes') return b.remixes - a.remixes
    return parseInt(b.earnings.replace(/[$,]/g, '')) - parseInt(a.earnings.replace(/[$,]/g, ''))
  })

  return (
    <div className={cn(styles.wrapper, className)}>
      {/* ── Header ── */}
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <div className={styles.creatorAvatar} />
          <span className={styles.creatorName}>Alice.voxl</span>
        </div>
        <span className={styles.earningsBadge}>$2,450 this month</span>
      </div>

      {/* ── Stats row ── */}
      <div className={styles.statsRow}>
        {STATS.map((s) => (
          <div key={s.label} className={styles.statCard}>
            <span className={styles.statLabel}>{s.label}</span>
            <span className={cn(styles.statValue, accentClass[s.accent])}>
              {s.value}
            </span>
          </div>
        ))}
      </div>

      {/* ── Earnings chart ── */}
      <div className={styles.chartSection}>
        <div className={styles.chartHeader}>
          <div className={styles.chartTitle}>Monthly Earnings</div>
          <div className={styles.timeRangeButtons}>
            {(['6M', '1Y', 'All'] as TimeRange[]).map((t) => (
              <button
                key={t}
                className={cn(styles.timeBtn, timeRange === t && styles.timeBtnActive)}
                onClick={() => setTimeRange(t)}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <div className={styles.chart}>
          {CHART_MONTHS.map((m, i) => (
            <div
              key={m.label}
              className={cn(styles.barGroup, hoveredBar === i && styles.barGroupHovered)}
              onMouseEnter={() => setHoveredBar(i)}
              onMouseLeave={() => setHoveredBar(null)}
            >
              <span className={cn(styles.barValue, hoveredBar === i && styles.barValueVisible)}>
                ${(m.value / 1000).toFixed(1)}k
              </span>
              <div
                className={styles.bar}
                style={{ height: `${m.height}%` }}
              />
            </div>
          ))}
        </div>
        <div className={styles.chartLabels}>
          {CHART_MONTHS.map((m, i) => (
            <span
              key={m.label}
              className={cn(styles.barLabel, hoveredBar === i && styles.barLabelActive)}
            >
              {m.label}
            </span>
          ))}
        </div>
      </div>

      {/* ── Assets table ── */}
      <div className={styles.tableSection}>
        <div className={styles.tableHeader}>
          <div className={styles.tableTitle}>Your Assets</div>
          <div className={styles.sortButtons}>
            <button
              className={cn(styles.sortBtn, sortBy === 'earnings' && styles.sortBtnActive)}
              onClick={() => setSortBy('earnings')}
            >
              By Earnings
            </button>
            <button
              className={cn(styles.sortBtn, sortBy === 'remixes' && styles.sortBtnActive)}
              onClick={() => setSortBy('remixes')}
            >
              By Remixes
            </button>
          </div>
        </div>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Asset</th>
              <th>Type</th>
              <th>Remixes</th>
              <th>Earnings</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {sortedAssets.map((a) => (
              <tr
                key={a.name}
                className={cn(hoveredRow === a.name && styles.rowHovered)}
                onMouseEnter={() => setHoveredRow(a.name)}
                onMouseLeave={() => setHoveredRow(null)}
              >
                <td style={{ fontWeight: 600 }}>{a.name}</td>
                <td>{a.type}</td>
                <td>{a.remixes}</td>
                <td className={styles.earningsCell}>{a.earnings}</td>
                <td>
                  <span className={a.status === 'live' ? styles.statusLive : styles.statusDraft}>
                    {a.status === 'live' ? 'Live' : 'Draft'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
