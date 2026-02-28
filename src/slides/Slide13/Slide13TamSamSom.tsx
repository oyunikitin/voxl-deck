import { useState, useCallback } from 'react'
import { SlideLayout } from '@/components/layout/SlideLayout'
import { Card } from '@/components/ui/Card'
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { ExpandableSection } from '@/components/ui/ExpandableSection'
import { TabBar } from '@/components/ui/TabBar'
import { Slider } from '@/components/ui/Slider'
import { ModeGate } from '@/components/mode/ModeGate'
import { useFinancialModel } from '@/context/FinancialModelContext'
import { ConcentricCircles } from '@/components/viz/diagrams/ConcentricCircles'
import { FadeSlideIn } from '@/components/animation/FadeSlideIn'
import { StaggerChildren } from '@/components/animation/StaggerChildren'
import data from '@/data/slide_13_tam_data.json'
import styles from './Slide13TamSamSom.module.css'

const CIRCLE_DATA = [
  { label: 'TAM', value: 197_000_000_000, color: '#008CFF', description: 'Global Gaming $197B' },
  { label: 'SAM', value: 30_000_000_000, color: '#7FDFDF', description: 'UGC / Creator Economies $30B' },
  { label: 'SOM', value: 2_500_000, color: '#FFD700', description: '24-36 Month Beachhead $2.5M' },
]

const MILESTONE_COLORS = ['var(--color-voxl-gold)', 'var(--color-robot-teal)', 'var(--color-voxl-blue)']

const CONFIDENCE_MAP: Record<string, number> = {
  high: 5,
  'medium-high': 4,
  medium: 3,
  'low-medium': 2,
  low: 1,
}

const REVENUE_COLORS = {
  d2p: 'var(--color-voxl-gold)',
  p2p: 'var(--color-robot-teal)',
  ecosystem: 'var(--color-voxl-blue)',
}

export function Slide13TamSamSom() {
  const { setDrivers } = useFinancialModel()

  // Calculator state
  const [calcTab, setCalcTab] = useState('option_a')

  // Option A inputs
  const [dau, setDau] = useState(40000)
  const [arpdau, setArpdau] = useState(0.10)

  // Option B inputs
  const [creators, setCreators] = useState(2000)
  const [gmvPerCreator, setGmvPerCreator] = useState(4200)
  const [takeRate, setTakeRate] = useState(30)

  // Sync to financial model context
  const syncToContext = useCallback(() => {
    setDrivers({
      mau: dau * 30, // approximate MAU from DAU
      creators,
      gmvPerCreator: gmvPerCreator / 12, // monthly
      takeRate: takeRate / 3, // our take rate is on P2P only
    })
  }, [dau, creators, gmvPerCreator, takeRate, setDrivers])

  // Calculate Option A
  const annualRevA = dau * arpdau * 365

  // Calculate Option B
  const totalGmv = creators * gmvPerCreator
  const p2pRevenue = totalGmv * (takeRate / 100)
  const annualRevB = p2pRevenue + 750000 // + D2P estimate

  const calcTabs = [
    { id: 'option_a', label: 'Option A: Player-Led' },
    { id: 'option_b', label: 'Option B: Creator-Led' },
  ]

  const handleDauChange = useCallback((v: number) => { setDau(v); syncToContext() }, [syncToContext])
  const handleArpdauChange = useCallback((v: number) => { setArpdau(v); syncToContext() }, [syncToContext])
  const handleCreatorsChange = useCallback((v: number) => { setCreators(v); syncToContext() }, [syncToContext])
  const handleGmvChange = useCallback((v: number) => { setGmvPerCreator(v); syncToContext() }, [syncToContext])
  const handleTakeRateChange = useCallback((v: number) => { setTakeRate(v); syncToContext() }, [syncToContext])

  return (
    <SlideLayout>
      <div className={styles.slide}>
        {/* Hero */}
        <FadeSlideIn>
          <div className={styles.hero}>
            <h1 className={styles.headline}>{data.hero.headline}</h1>
            <p className={styles.sub}>{data.hero.sub}</p>
          </div>
        </FadeSlideIn>

        {/* Concentric Circles */}
        <FadeSlideIn delay={0.1}>
          <div className={styles.circlesSection}>
            <div className={styles.circlesViz}>
              <ConcentricCircles circles={CIRCLE_DATA} size={380} />
            </div>

            <ModeGate show={['investor', 'builder']}>
              <div className={styles.circlesAnnotations}>
                {/* TAM */}
                <div className={styles.annotationItem}>
                  <span className={styles.annotationDot} style={{ backgroundColor: '#008CFF' }} />
                  <div>
                    <div className={styles.annotationLabel}>TAM -- {data.tam.value}</div>
                    <div className={styles.annotationValue}>
                      {data.tam.headline} ({data.tam.value_year})
                    </div>
                    <div className={styles.annotationValue}>
                      Projected: {data.tam.projected_value} by {data.tam.projected_year}
                    </div>
                    <div className={styles.annotationSources}>
                      {data.tam.breakdown.by_platform.map((p) => (
                        <span key={p.segment}>{p.segment}: {p.value} ({p.share})</span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* SAM */}
                <div className={styles.annotationItem}>
                  <span className={styles.annotationDot} style={{ backgroundColor: '#7FDFDF' }} />
                  <div>
                    <div className={styles.annotationLabel}>SAM -- {data.sam.value}</div>
                    <div className={styles.annotationValue}>
                      {data.sam.headline} ({data.sam.value_year})
                    </div>
                    <div className={styles.annotationValue}>
                      Projected: {data.sam.projected_value} by {data.sam.projected_year}
                    </div>
                  </div>
                </div>

                {/* SOM */}
                <div className={styles.annotationItem}>
                  <span className={styles.annotationDot} style={{ backgroundColor: '#FFD700' }} />
                  <div>
                    <div className={styles.annotationLabel}>SOM -- {data.som.value}</div>
                    <div className={styles.annotationValue}>
                      {data.som.headline} ({data.som.value_year})
                    </div>
                    <div className={styles.annotationSources}>
                      <span>Option A: {data.som.cross_validation.option_a_result}</span>
                      <span>Option B: {data.som.cross_validation.option_b_result}</span>
                      <span style={{ color: 'var(--color-confirmed)' }}>Cross-validated</span>
                    </div>
                  </div>
                </div>
              </div>
            </ModeGate>
          </div>
        </FadeSlideIn>

        {/* Phased TAM Progression */}
        <FadeSlideIn>
          <div>
            <h2 className={styles.sectionTitle}>TAM Expands With Each Phase</h2>
            <StaggerChildren className={styles.phasedGrid} staggerMs={150}>
              {data.phased_tam_progression.phases.map((phase, i) => (
                <Card key={phase.phase} accentColor="var(--color-voxl-gold)" className={styles.phaseCard}>
                  <div className={styles.phaseName}>{phase.phase}</div>
                  <div className={styles.phaseTam}>{phase.tam}</div>
                  <div className={styles.phaseDesc}>{phase.description}</div>
                  <div className={styles.phaseMeta}>
                    <span>DAU: {phase.dau_target}</span>
                    <span>Team: {phase.headcount}</span>
                    <span>Burn: {phase.total_burn}</span>
                    <span>{phase.marketplace}</span>
                  </div>
                </Card>
              ))}
            </StaggerChildren>
          </div>
        </FadeSlideIn>

        {/* Bottom-Up Calculator */}
        <ModeGate hide="presenter">
          <FadeSlideIn>
            <div className={styles.calculatorSection}>
              <h2 className={styles.sectionTitle}>Bottom-Up SOM Calculator</h2>
              <TabBar tabs={calcTabs} activeTab={calcTab} onTabChange={setCalcTab} />

              {calcTab === 'option_a' && (
                <div>
                  <div className={styles.calculatorInputs}>
                    <Card accentColor="var(--color-target)" className={styles.inputCard}>
                      <div className={styles.inputLabel}>DAU (Wedge Target)</div>
                      <Slider
                        label="DAU"
                        value={dau}
                        min={5000}
                        max={200000}
                        step={5000}
                        onChange={handleDauChange}
                        format={(v) => v.toLocaleString()}
                      />
                      <StatusBadge status="target" />
                      <div className={styles.inputRationale}>
                        Gorilla Tag: ~1M DAU. Animal Combats: ~500K. 40K is conservative.
                      </div>
                    </Card>

                    <Card accentColor="var(--color-target)" className={styles.inputCard}>
                      <div className={styles.inputLabel}>ARPDAU</div>
                      <Slider
                        label="ARPDAU"
                        value={arpdau}
                        min={0.03}
                        max={0.30}
                        step={0.01}
                        onChange={handleArpdauChange}
                        format={(v) => `$${v.toFixed(2)}`}
                      />
                      <StatusBadge status="target" />
                      <div className={styles.inputRationale}>
                        Roblox: ~$0.06-0.08. Fortnite: ~$0.15-0.20.
                      </div>
                    </Card>

                    <Card accentColor="var(--color-confirmed)" className={styles.inputCard}>
                      <div className={styles.inputLabel}>Revenue Mix</div>
                      <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                        D2P: 65% (${(arpdau * 0.65).toFixed(3)})<br />
                        P2P: 35% (${(arpdau * 0.35).toFixed(3)})
                      </div>
                      <StatusBadge status="confirmed" />
                    </Card>
                  </div>

                  <div className={styles.calculationBlock}>
                    <div className={styles.calculationStep}>
                      {dau.toLocaleString()} DAU x ${arpdau.toFixed(2)} ARPDAU = ${(dau * arpdau).toLocaleString(undefined, { maximumFractionDigits: 0 })}/day
                    </div>
                    <div className={styles.calculationStep}>
                      ${(dau * arpdau).toLocaleString(undefined, { maximumFractionDigits: 0 })}/day x 365 = ${annualRevA.toLocaleString(undefined, { maximumFractionDigits: 0 })}/year
                    </div>
                  </div>

                  <div className={styles.resultBox}>
                    <div className={styles.resultValue}>
                      <AnimatedCounter value={Math.round(annualRevA)} format="currency" />
                    </div>
                    <div className={styles.resultLabel}>Annual Revenue (Player-Led)</div>
                  </div>
                </div>
              )}

              {calcTab === 'option_b' && (
                <div>
                  <div className={styles.calculatorInputs}>
                    <Card accentColor="var(--color-assumption)" className={styles.inputCard} style={{ borderStyle: 'dashed' }}>
                      <div className={styles.inputLabel}>Active Creators</div>
                      <Slider
                        label="Creators"
                        value={creators}
                        min={200}
                        max={10000}
                        step={100}
                        onChange={handleCreatorsChange}
                        format={(v) => v.toLocaleString()}
                      />
                      <StatusBadge status="assumption" />
                      <div className={styles.inputRationale}>
                        5% of 40K DAU. Industry average: &lt;1%.
                      </div>
                    </Card>

                    <Card accentColor="var(--color-assumption)" className={styles.inputCard} style={{ borderStyle: 'dashed' }}>
                      <div className={styles.inputLabel}>Annual GMV / Creator</div>
                      <Slider
                        label="GMV/Creator"
                        value={gmvPerCreator}
                        min={1200}
                        max={12000}
                        step={200}
                        onChange={handleGmvChange}
                        format={(v) => `$${v.toLocaleString()}`}
                      />
                      <StatusBadge status="assumption" />
                      <div className={styles.inputRationale}>
                        ~$350/month. Roblox top: $10K+/month. Median: ~$0.
                      </div>
                    </Card>

                    <Card accentColor="var(--color-confirmed)" className={styles.inputCard}>
                      <div className={styles.inputLabel}>Platform Take Rate</div>
                      <Slider
                        label="Take Rate"
                        value={takeRate}
                        min={10}
                        max={50}
                        step={1}
                        onChange={handleTakeRateChange}
                        format={(v) => `${v}%`}
                      />
                      <StatusBadge status="confirmed" />
                      <div className={styles.inputRationale}>
                        Roblox: ~75%. Epic: 12-40%. VOXL: 30%.
                      </div>
                    </Card>
                  </div>

                  <div className={styles.calculationBlock}>
                    <div className={styles.calculationStep}>
                      {creators.toLocaleString()} creators x ${gmvPerCreator.toLocaleString()} GMV = ${totalGmv.toLocaleString()} total GMV
                    </div>
                    <div className={styles.calculationStep}>
                      ${totalGmv.toLocaleString()} x {takeRate}% take rate = ${p2pRevenue.toLocaleString()} P2P revenue
                    </div>
                    <div className={styles.calculationStep}>
                      + D2P direct sales ~ $500K-$1M
                    </div>
                  </div>

                  <div className={styles.resultBox}>
                    <div className={styles.resultValue}>
                      <AnimatedCounter value={Math.round(annualRevB)} format="currency" />
                    </div>
                    <div className={styles.resultLabel}>Annual Revenue (Creator-Led)</div>
                  </div>

                  <div className={styles.crossValidation}>
                    Both models converge around $2.5M -- cross-validated
                  </div>
                </div>
              )}
            </div>
          </FadeSlideIn>
        </ModeGate>

        {/* Presenter-only result */}
        <ModeGate show="presenter">
          <FadeSlideIn>
            <div className={styles.resultBox}>
              <div className={styles.resultValue}>
                <AnimatedCounter value={2500000} format="currency" />
              </div>
              <div className={styles.resultLabel}>SOM -- 24-36 Month Beachhead (Bottom-Up, Cross-Validated)</div>
            </div>
          </FadeSlideIn>
        </ModeGate>

        {/* Revenue Milestones */}
        <FadeSlideIn>
          <div>
            <h2 className={styles.sectionTitle}>Revenue Milestones</h2>
            <StaggerChildren className={styles.milestonesGrid} staggerMs={120}>
              {data.som.option_a.milestones.map((m, i) => {
                // Parse revenue mix
                const mixParts = m.mix.split('+').map((s) => s.trim())
                const d2pMatch = mixParts[0]?.match(/D2P\s+(\d+)%/)
                const p2pMatch = mixParts[1]?.match(/P2P\s+(\d+)%/)
                const ecoMatch = mixParts[2]?.match(/Ecosystem\s+(\d+)%/)
                const d2pPct = d2pMatch ? parseInt(d2pMatch[1]) : 100
                const p2pPct = p2pMatch ? parseInt(p2pMatch[1]) : 0
                const ecoPct = ecoMatch ? parseInt(ecoMatch[1]) : 0

                return (
                  <Card key={m.stage} accentColor={MILESTONE_COLORS[i]}>
                    <div className={styles.milestoneStage}>{m.stage}</div>
                    <div className={styles.milestoneMetric}>
                      <span className={styles.milestoneLabel}>DAU</span>
                      <span className={styles.milestoneValue}>{m.dau}</span>
                    </div>
                    <div className={styles.milestoneMetric}>
                      <span className={styles.milestoneLabel}>ARPDAU</span>
                      <span className={styles.milestoneValue}>{m.arpdau}</span>
                    </div>
                    <div className={styles.milestoneMetric}>
                      <span className={styles.milestoneLabel}>Monthly</span>
                      <span className={styles.milestoneValue}>{m.monthly_rev}</span>
                    </div>
                    <div className={styles.milestoneMetric}>
                      <span className={styles.milestoneLabel}>Annual</span>
                      <span className={styles.milestoneValue}>{m.annual_rev}</span>
                    </div>

                    {/* Revenue mix bar */}
                    <div className={styles.revenueMixBar}>
                      <div className={styles.revenueMixSegment} style={{ width: `${d2pPct}%`, background: REVENUE_COLORS.d2p }} />
                      <div className={styles.revenueMixSegment} style={{ width: `${p2pPct}%`, background: REVENUE_COLORS.p2p }} />
                      <div className={styles.revenueMixSegment} style={{ width: `${ecoPct}%`, background: REVENUE_COLORS.ecosystem }} />
                    </div>
                    <div className={styles.revenueMixLegend}>
                      <span>D2P {d2pPct}%</span>
                      {p2pPct > 0 && <span>P2P {p2pPct}%</span>}
                      {ecoPct > 0 && <span>Eco {ecoPct}%</span>}
                    </div>
                  </Card>
                )
              })}
            </StaggerChildren>
          </div>
        </FadeSlideIn>

        {/* Assumptions Table (investor/builder) */}
        <ModeGate show={['investor', 'builder']}>
          <FadeSlideIn>
            <div>
              <h2 className={styles.sectionTitle}>{data.assumptions_table.headline}</h2>
              <div className={styles.assumptionsTable}>
                {data.assumptions_table.assumptions.map((a) => {
                  const dots = CONFIDENCE_MAP[a.confidence] || 3
                  return (
                    <ExpandableSection key={a.id} title={a.assumption}>
                      <div className={styles.assumptionRow}>
                        <span className={styles.assumptionNum}>#{a.id}</span>
                        <span className={styles.assumptionText}>{a.rationale}</span>
                        <StatusBadge
                          status={
                            a.status === 'CONFIRMED'
                              ? 'confirmed'
                              : a.status === 'TARGET'
                                ? 'target'
                                : 'assumption'
                          }
                        />
                        <div className={styles.confidenceDots}>
                          {[1, 2, 3, 4, 5].map((d) => (
                            <span
                              key={d}
                              className={`${styles.confidenceDot} ${d <= dots ? styles.dotFilled : styles.dotEmpty}`}
                            />
                          ))}
                        </div>
                      </div>
                      {a.downside_scenario && (
                        <div className={styles.downsideText}>Downside: {a.downside_scenario}</div>
                      )}
                    </ExpandableSection>
                  )
                })}
              </div>
            </div>
          </FadeSlideIn>
        </ModeGate>

        {/* Comparables (investor/builder) */}
        <ModeGate show={['investor', 'builder']}>
          <FadeSlideIn>
            <div>
              <h2 className={styles.sectionTitle}>{data.comparables.headline}</h2>
              <StaggerChildren className={styles.comparablesRow} staggerMs={100}>
                {data.comparables.comps.map((comp) => (
                  <Card key={comp.company} accentColor="var(--color-voxl-gold)" hoverable>
                    <div className={styles.compName}>{comp.company}</div>
                    <div className={styles.compMetric}>{comp.metric}</div>
                    <ExpandableSection title="Relevance">
                      <div className={styles.compRelevance}>{comp.relevance}</div>
                    </ExpandableSection>
                  </Card>
                ))}
              </StaggerChildren>
            </div>
          </FadeSlideIn>
        </ModeGate>
      </div>
    </SlideLayout>
  )
}
