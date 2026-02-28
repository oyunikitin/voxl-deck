import { useState, useMemo } from 'react'
import { SlideLayout } from '@/components/layout/SlideLayout'
import { Card } from '@/components/ui/Card'
import { Slider } from '@/components/ui/Slider'
import { ModeGate } from '@/components/mode/ModeGate'
import { AreaChart } from '@/components/viz/charts/AreaChart'
import { useFinancialModel } from '@/context/FinancialModelContext'
import { formatCurrency } from '@/utils/format'
import { cn } from '@/utils/format'
import data from '@/data/slide_17_market_projections_data.json'
import styles from './Slide17MarketProjections.module.css'

export function Slide17MarketProjections() {
  const { outputs } = useFinancialModel()
  const {
    hero,
    market_growth_chart,
    anchor_comparisons,
    slice_calculator,
    compound_mechanics_thesis,
    conclusion_callout,
  } = data

  // Slice calculator state
  const [captureRate, setCaptureRate] = useState(0.01)
  const [activePreset, setActivePreset] = useState<number | null>(null)

  const handlePreset = (idx: number, pct: number) => {
    setCaptureRate(pct * 100) // store as percentage for display
    setActivePreset(idx)
  }

  // Compute slice results
  const sliceResults = useMemo(() => {
    const rate = captureRate / 100
    return slice_calculator.target_markets.map((m) => ({
      id: m.id,
      label: m.label,
      val2025: m.value_2025 * rate,
      val2030: m.value_2030 * rate,
    }))
  }, [captureRate, slice_calculator.target_markets])

  // Build area chart datasets from market growth data
  const chartLabels = market_growth_chart.series[0].data.map((d) => String(d.year))
  const chartDatasets = market_growth_chart.series.map((s) => ({
    label: s.label,
    values: s.data.map((d) => d.value),
    color: s.color,
  }))

  // Extract key metrics from anchor comparisons
  const anchors = anchor_comparisons.anchors

  return (
    <SlideLayout>
      {/* Hero */}
      <header className={styles.hero}>
        <h1 className={styles.headline}>{hero.headline}</h1>
        <p className={styles.sub}>{hero.sub}</p>
      </header>

      {/* Market Growth Area Chart */}
      <section className={styles.marketChartSection}>
        <h2 className={styles.sectionTitle}>{market_growth_chart.title}</h2>
        <p className={styles.sectionSub}>{market_growth_chart.description}</p>
        <AreaChart
          datasets={chartDatasets}
          labels={chartLabels}
          height={300}
        />
      </section>

      {/* Anchor Comparisons */}
      <ModeGate show={['investor', 'builder']}>
        <section>
          <h2 className={styles.sectionTitle}>{anchor_comparisons.title}</h2>
          <p className={styles.sectionSub}>{anchor_comparisons.description}</p>
          <div className={styles.anchorsGrid}>
            {anchors.map((anchor) => {
              const metricsEntries = Object.entries(anchor.metrics).slice(0, 4)
              return (
                <Card key={anchor.id} accentColor={anchor.color} className={styles.anchorCard}>
                  <h3 className={styles.anchorName}>{anchor.name}</h3>
                  <p className={styles.anchorTagline}>{anchor.tagline}</p>
                  <div className={styles.anchorMetrics}>
                    {metricsEntries.map(([key, metric]) => (
                      <div key={key} className={styles.metricRow}>
                        <span className={styles.metricLabel}>{(metric as { label: string }).label}</span>
                        <span className={styles.metricVal}>{(metric as { value: string }).value}</span>
                      </div>
                    ))}
                  </div>
                  <div className={styles.anchorComparison}>
                    <p className={styles.comparisonText}>
                      {anchor.voxl_comparison.what_roblox_proves ||
                        anchor.voxl_comparison.what_fortnite_proves ||
                        anchor.voxl_comparison.what_modding_proves}
                    </p>
                  </div>
                </Card>
              )
            })}
          </div>
        </section>
      </ModeGate>

      {/* Slice Calculator */}
      <ModeGate show={['investor', 'builder']}>
        <section className={styles.calculatorSection}>
          <h2 className={styles.sectionTitle}>{slice_calculator.title}</h2>
          <p className={styles.sectionSub}>{slice_calculator.description}</p>

          <div className={styles.calcControls}>
            <div className={styles.calcSliderPanel}>
              <Slider
                label="Capture Rate (%)"
                value={captureRate}
                min={0.001}
                max={1}
                step={0.001}
                onChange={(v) => {
                  setCaptureRate(v)
                  setActivePreset(null)
                }}
                format={(v) => `${v.toFixed(3)}%`}
              />
              <div className={styles.presetButtons}>
                {slice_calculator.capture_presets.map((preset, idx) => (
                  <button
                    key={preset.label}
                    className={cn(styles.presetBtn, activePreset === idx && styles.presetBtnActive)}
                    onClick={() => handlePreset(idx, preset.pct)}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <Card>
              <p className={styles.sectionSub}>
                At {captureRate.toFixed(3)}% capture, your Y5 model projects {formatCurrency(outputs.yearlyProjections[4]?.netRevenue ?? 0)} net revenue.
              </p>
            </Card>
          </div>

          <div className={styles.calcResultsGrid}>
            {sliceResults.map((r) => (
              <Card key={r.id} className={styles.calcResultCard}>
                <p className={styles.calcResultMarket}>{r.label}</p>
                <p className={styles.calcResult2025}>{formatCurrency(r.val2025)}</p>
                <p className={styles.calcResult2030}>2030: {formatCurrency(r.val2030)}</p>
              </Card>
            ))}
          </div>

          <div className={styles.insightCallout} style={{ marginTop: 'var(--space-lg)' }}>
            <p className={styles.insightText}>{slice_calculator.key_insight}</p>
          </div>
        </section>
      </ModeGate>

      {/* Compound Mechanics */}
      <section>
        <h2 className={styles.sectionTitle}>{compound_mechanics_thesis.headline}</h2>
        <p className={styles.sectionSub}>{compound_mechanics_thesis.description}</p>
        <div className={styles.compoundGrid}>
          {compound_mechanics_thesis.mechanics.map((m) => (
            <Card key={m.id}>
              <h3 className={styles.compoundLabel}>{m.label}</h3>
              <p className={styles.compoundDesc}>{m.description}</p>
              <span className={styles.compoundMultiplier}>{m.multiplier}</span>
            </Card>
          ))}
        </div>
      </section>

      {/* Conclusion Stats */}
      <div className={styles.conclusionBar}>
        {conclusion_callout.stats.map((stat) => (
          <div key={stat.label} className={styles.conclusionStat}>
            <p className={styles.conclusionVal}>{stat.value}</p>
            <p className={styles.conclusionLabel}>{stat.label}</p>
            <p className={styles.conclusionResult}>{stat.result}</p>
          </div>
        ))}
      </div>
    </SlideLayout>
  )
}
