import { SlideLayout } from '@/components/layout/SlideLayout'
import { Card } from '@/components/ui/Card'
import { DataTable } from '@/components/ui/DataTable'
import { ScenarioToggle } from '@/components/ui/ScenarioToggle'
import { ModeGate } from '@/components/mode/ModeGate'
import { LineChart } from '@/components/viz/charts/LineChart'
import { BarChart } from '@/components/viz/charts/BarChart'
import { useFinancialModel } from '@/context/FinancialModelContext'
import { formatCurrency, formatNumber } from '@/utils/format'
import data from '@/data/slide_16_financials_data.json'
import styles from './Slide16Financials.module.css'

export function Slide16Financials() {
  const { outputs, scenario } = useFinancialModel()
  const { hero, model_structure } = data
  const projections = outputs.yearlyProjections

  // Build table data from computed projections
  const tableHeaders = ['', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5']
  const tableRows: (string | number)[][] = [
    ['MAU', ...projections.map((p) => formatNumber(p.mau))],
    ['Creators', ...projections.map((p) => formatNumber(p.creators))],
    ['GMV', ...projections.map((p) => formatCurrency(p.gmv))],
    ['Net Revenue', ...projections.map((p) => formatCurrency(p.netRevenue))],
    ['Costs', ...projections.map((p) => formatCurrency(p.costs))],
    ['Profit', ...projections.map((p) => formatCurrency(p.profit))],
  ]

  // Build chart data
  const yearLabels = projections.map((p) => `Y${p.year}`)

  const revenueLineDatasets = [
    {
      label: 'Net Revenue',
      values: projections.map((p) => p.netRevenue),
      color: 'var(--color-base)',
    },
    {
      label: 'Costs',
      values: projections.map((p) => p.costs),
      color: 'var(--color-downside)',
    },
    {
      label: 'Profit',
      values: projections.map((p) => p.profit),
      color: 'var(--color-upside)',
    },
  ]

  const gmvBarData = projections.map((p) => ({
    label: `Y${p.year}`,
    value: p.gmv,
    color: 'var(--color-voxl-gold)',
  }))

  const mauBarData = projections.map((p) => ({
    label: `Y${p.year}`,
    value: p.mau,
    color: 'var(--color-voxl-blue)',
  }))

  const profitBarData = projections.map((p) => ({
    label: `Y${p.year}`,
    value: p.profit,
    color: p.profit >= 0 ? 'var(--color-confirmed)' : 'var(--color-downside)',
  }))

  // Find breakeven year
  const breakevenYear = projections.find((p) => p.profit > 0)

  return (
    <SlideLayout>
      {/* Hero */}
      <header className={styles.hero}>
        <h1 className={styles.headline}>{hero.headline}</h1>
        <p className={styles.sub}>{hero.sub}</p>
      </header>

      {/* Scenario Toggle */}
      <ModeGate show={['investor', 'builder']}>
        <div className={styles.controls}>
          <ScenarioToggle />
        </div>
      </ModeGate>

      {/* Phase Markers */}
      <div className={styles.phasesBar}>
        {model_structure.phases.map((phase) => (
          <div key={phase.name} className={styles.phaseChip}>
            <p className={styles.phaseName}>{phase.name}</p>
            <p className={styles.phaseFocus}>
              {phase.years.map((y) => `Y${y}`).join('-')} -- {phase.focus}
            </p>
          </div>
        ))}
      </div>

      {/* Year-over-Year KPIs */}
      <section>
        <h2 className={styles.sectionTitle}>Year 5 Summary ({scenario})</h2>
        <div className={styles.kpiGrid}>
          {projections.map((p) => (
            <Card key={p.year} className={styles.kpiCard}>
              <p className={styles.kpiYear}>Year {p.year}</p>
              <p className={styles.kpiVal}>{formatCurrency(p.netRevenue)}</p>
              <p className={styles.kpiLabel}>Revenue</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Projection Table (investor/builder) */}
      <ModeGate show={['investor', 'builder']}>
        <section className={styles.tableSection}>
          <h2 className={styles.sectionTitle}>5-Year Projections</h2>
          <DataTable headers={tableHeaders} rows={tableRows} />
        </section>
      </ModeGate>

      {/* Charts */}
      <section>
        <h2 className={styles.sectionTitle}>Financial Projections</h2>
        <div className={styles.chartsGrid}>
          <Card className={styles.chartCard}>
            <h3 className={styles.chartTitle}>Revenue vs Costs vs Profit</h3>
            <LineChart
              datasets={revenueLineDatasets}
              labels={yearLabels}
              height={240}
            />
          </Card>

          <Card className={styles.chartCard}>
            <h3 className={styles.chartTitle}>GMV Growth</h3>
            <BarChart data={gmvBarData} height={240} />
          </Card>

          <ModeGate show={['investor', 'builder']}>
            <Card className={styles.chartCard}>
              <h3 className={styles.chartTitle}>MAU Growth</h3>
              <BarChart data={mauBarData} height={240} />
            </Card>
          </ModeGate>

          <ModeGate show={['investor', 'builder']}>
            <Card className={styles.chartCard}>
              <h3 className={styles.chartTitle}>Annual Profit</h3>
              <BarChart data={profitBarData} height={240} />
            </Card>
          </ModeGate>
        </div>
      </section>

      {/* Breakeven Callout */}
      {breakevenYear && (
        <div className={styles.breakevenCallout}>
          <p className={styles.breakevenText}>
            Breakeven reached in Year {breakevenYear.year} ({scenario} case) with{' '}
            {formatCurrency(breakevenYear.netRevenue)} revenue and{' '}
            {formatCurrency(breakevenYear.profit)} profit at{' '}
            {formatNumber(breakevenYear.mau)} MAU.
          </p>
        </div>
      )}
    </SlideLayout>
  )
}
