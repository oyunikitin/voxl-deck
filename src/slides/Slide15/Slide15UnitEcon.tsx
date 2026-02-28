import { SlideLayout } from '@/components/layout/SlideLayout'
import { Card } from '@/components/ui/Card'
import { Slider } from '@/components/ui/Slider'
import { ScenarioToggle } from '@/components/ui/ScenarioToggle'
import { ModeGate } from '@/components/mode/ModeGate'
import { TornadoChart } from '@/components/viz/charts/TornadoChart'
import { useFinancialModel } from '@/context/FinancialModelContext'
import { formatCurrency, formatNumber, formatPercent } from '@/utils/format'
import data from '@/data/slide_15_unit_econ_data.json'
import styles from './Slide15UnitEcon.module.css'

const FORMULA_COLORS: Record<string, string> = {
  gmv: '#FFD700',
  net_revenue: '#00D4AA',
  creator_payouts: '#4A90D9',
  gross_profit: '#9B59B6',
}

export function Slide15UnitEcon() {
  const { drivers, setDriver, outputs, scenario } = useFinancialModel()
  const { hero, formulas, sensitivity_analysis, key_drivers, cross_validation, investor_notes } = data

  // Build tornado chart items from sensitivity data
  const baseGP = outputs.grossProfit
  const tornadoItems = sensitivity_analysis.ranked_variables.map((v) => {
    const pctImpact = v.pct_change_on_gp / 100
    return {
      label: v.variable,
      low: baseGP * (1 - pctImpact),
      high: baseGP * (1 + pctImpact),
      baseline: baseGP,
    }
  })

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

      {/* Formulas */}
      <div className={styles.formulaGrid}>
        {formulas.map((f) => {
          const color = FORMULA_COLORS[f.id] || '#888'
          return (
            <Card key={f.id} accentColor={color} className={styles.formulaCard}>
              <div>
                <span
                  className={styles.formulaNumber}
                  style={{ background: color, color: '#fff' }}
                >
                  {f.number}
                </span>
                <h3 className={styles.formulaLabel}>{f.label}</h3>
              </div>
              <code className={styles.formulaExpr}>
                {f.formula_mau || f.formula || f.formula_simplified}
              </code>
              <p className={styles.formulaDesc}>{f.description}</p>
            </Card>
          )
        })}
      </div>

      {/* Interactive Sliders (investor/builder) */}
      <ModeGate show={['investor', 'builder']}>
        <section className={styles.slidersSection}>
          <h2 className={styles.sectionTitle}>Model Inputs</h2>
          <p className={styles.sectionSub}>
            Adjust drivers to see how they affect outputs. Scenario: {scenario}
          </p>
          <div className={styles.sliderGrid}>
            <Slider
              label="MAU"
              value={drivers.mau}
              min={1000}
              max={500000}
              step={1000}
              onChange={(v) => setDriver('mau', v)}
              format={(v) => formatNumber(v)}
            />
            <Slider
              label="Payer %"
              value={drivers.payerPct}
              min={1}
              max={20}
              step={0.5}
              onChange={(v) => setDriver('payerPct', v)}
              format={(v) => formatPercent(v)}
            />
            <Slider
              label="ARPPU ($/mo)"
              value={drivers.arppu}
              min={5}
              max={100}
              step={1}
              onChange={(v) => setDriver('arppu', v)}
              format={(v) => `$${v}`}
            />
            <Slider
              label="Active Creators"
              value={drivers.creators}
              min={100}
              max={20000}
              step={100}
              onChange={(v) => setDriver('creators', v)}
              format={(v) => formatNumber(v)}
            />
            <Slider
              label="GMV per Creator ($/yr)"
              value={drivers.gmvPerCreator}
              min={100}
              max={10000}
              step={100}
              onChange={(v) => setDriver('gmvPerCreator', v)}
              format={(v) => `$${v.toLocaleString()}`}
            />
            <Slider
              label="Take Rate %"
              value={drivers.takeRate}
              min={5}
              max={40}
              step={1}
              onChange={(v) => setDriver('takeRate', v)}
              format={(v) => formatPercent(v)}
            />
            <Slider
              label="Creator Share %"
              value={drivers.creatorShare}
              min={50}
              max={90}
              step={1}
              onChange={(v) => setDriver('creatorShare', v)}
              format={(v) => formatPercent(v)}
            />
            <Slider
              label="Retention %"
              value={drivers.retention}
              min={5}
              max={60}
              step={1}
              onChange={(v) => setDriver('retention', v)}
              format={(v) => formatPercent(v)}
            />
          </div>
        </section>
      </ModeGate>

      {/* Output Dashboard */}
      <section>
        <h2 className={styles.sectionTitle}>Computed Outputs</h2>
        <div className={styles.outputGrid}>
          <Card className={styles.outputCard}>
            <p className={styles.outputVal}>{formatCurrency(outputs.gmv)}</p>
            <p className={styles.outputLabel}>GMV</p>
          </Card>
          <Card className={styles.outputCard}>
            <p className={styles.outputVal}>{formatCurrency(outputs.netRevenue)}</p>
            <p className={styles.outputLabel}>Net Revenue</p>
          </Card>
          <Card className={styles.outputCard}>
            <p className={styles.outputVal}>{formatCurrency(outputs.creatorPayouts)}</p>
            <p className={styles.outputLabel}>Creator Payouts</p>
          </Card>
          <Card className={styles.outputCard}>
            <p className={styles.outputVal}>{formatCurrency(outputs.grossProfit)}</p>
            <p className={styles.outputLabel}>Gross Profit</p>
          </Card>
        </div>
      </section>

      {/* Tornado Sensitivity Chart (investor/builder) */}
      <ModeGate show={['investor', 'builder']}>
        <section className={styles.tornadoSection}>
          <h2 className={styles.sectionTitle}>{sensitivity_analysis.headline}</h2>
          <p className={styles.sectionSub}>{sensitivity_analysis.description}</p>
          <TornadoChart
            items={tornadoItems}
            formatValue={(v) => formatCurrency(v)}
          />
          <p className={styles.tornadoInsight}>{sensitivity_analysis.key_insight}</p>
        </section>
      </ModeGate>

      {/* Key Drivers */}
      <ModeGate show={['investor', 'builder']}>
        <section>
          <h2 className={styles.sectionTitle}>{key_drivers.headline}</h2>
          <div className={styles.driverGrid}>
            {key_drivers.drivers.map((d) => (
              <Card key={d.driver}>
                <h3 className={styles.driverName}>{d.driver}</h3>
                <p className={styles.driverTarget}>Target: {d.target}</p>
                <p className={styles.driverWhy}>{d.why_it_matters}</p>
              </Card>
            ))}
          </div>
        </section>
      </ModeGate>

      {/* Cross Validation */}
      <ModeGate show={['investor', 'builder']}>
        <section>
          <h2 className={styles.sectionTitle}>{cross_validation.headline}</h2>
          <div className={styles.crossValidation}>
            <Card className={styles.cvBox}>
              <p className={styles.outputVal}>{cross_validation.mau_driven.label}</p>
              <p className={styles.formulaDesc}>{cross_validation.mau_driven.base_result}</p>
              <code className={styles.cvFormula}>{cross_validation.mau_driven.formula}</code>
            </Card>
            <span className={styles.cvEqual}>&asymp;</span>
            <Card className={styles.cvBox}>
              <p className={styles.outputVal}>{cross_validation.creator_driven.label}</p>
              <p className={styles.formulaDesc}>{cross_validation.creator_driven.base_result}</p>
              <code className={styles.cvFormula}>{cross_validation.creator_driven.formula}</code>
            </Card>
          </div>
          <p className={styles.tornadoInsight}>{cross_validation.convergence}</p>
        </section>
      </ModeGate>

      {/* Investor Notes */}
      <ModeGate show={['investor', 'builder']}>
        <section>
          <h2 className={styles.sectionTitle}>Investor Notes</h2>
          <div className={styles.investorNotes}>
            {investor_notes.map((note) => (
              <div key={note.id} className={styles.noteCard}>
                <span className={styles.noteIdx}>{note.id}.</span>
                <span className={styles.noteText}>{note.note}</span>
              </div>
            ))}
          </div>
        </section>
      </ModeGate>
    </SlideLayout>
  )
}
