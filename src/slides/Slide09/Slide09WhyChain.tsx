import { useState, useEffect, useCallback } from 'react'
import { SlideLayout } from '@/components/layout/SlideLayout'
import { TabBar } from '@/components/ui/TabBar'
import { Card } from '@/components/ui/Card'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { ExpandableSection } from '@/components/ui/ExpandableSection'
import { DataTable } from '@/components/ui/DataTable'
import { ModeGate } from '@/components/mode/ModeGate'
import { useMode } from '@/context/ModeContext'
import { FadeSlideIn } from '@/components/animation/FadeSlideIn'
import { StaggerChildren } from '@/components/animation/StaggerChildren'
import data from '@/data/slide_09_why_chain_data.json'
import styles from './Slide09WhyChain.module.css'

const TAB_IDS = ['on_chain', 'off_chain', 'ux_abstraction'] as const
const TAB_COLORS: Record<string, string> = {
  on_chain: 'var(--color-robot-teal)',
  off_chain: 'var(--color-voxl-blue)',
  ux_abstraction: '#9B59B6',
}

const LAYER_LABELS: Record<string, { label: string; meta: string }> = {
  ux_abstraction: { label: 'UX Abstraction', meta: 'player-facing' },
  off_chain: { label: 'Off-Chain Services', meta: 'speed + scale' },
  on_chain: { label: 'On-Chain (Sui)', meta: 'truth + trust' },
}

export function Slide09WhyChain() {
  const { isPresenter } = useMode()
  const [activeTab, setActiveTab] = useState<string>('on_chain')

  // Auto-switch tabs in presenter mode
  useEffect(() => {
    if (!isPresenter) return
    const interval = setInterval(() => {
      setActiveTab((prev) => {
        const idx = TAB_IDS.indexOf(prev as (typeof TAB_IDS)[number])
        return TAB_IDS[(idx + 1) % TAB_IDS.length]
      })
    }, 8000)
    return () => clearInterval(interval)
  }, [isPresenter])

  const currentTabData = data.tabs.find((t) => t.id === activeTab)
  const tabColor = TAB_COLORS[activeTab] || 'var(--color-voxl-blue)'

  const tabs = data.tabs.map((t) => ({ id: t.id, label: t.label }))

  const handleLayerClick = useCallback((id: string) => {
    setActiveTab(id)
  }, [])

  // Build latency table
  const latencyHeaders = ['Operation', 'Latency', 'Where', 'Note']
  const latencyRows = data.latency_cost_constraints.constraints.map((c) => [
    c.operation,
    c.latency,
    c.frequency,
    c.rationale,
  ])

  return (
    <SlideLayout>
      <div className={styles.slide}>
        {/* Section 1: Hero */}
        <FadeSlideIn>
          <div className={styles.hero}>
            <h1 className={styles.headline}>{data.hero.headline}</h1>
            <p className={styles.sub}>{data.hero.sub}</p>
          </div>
        </FadeSlideIn>

        {/* Layer Stack Overview */}
        <FadeSlideIn delay={0.1}>
          <div className={styles.layerStack}>
            {['ux_abstraction', 'off_chain', 'on_chain'].map((id) => (
              <div
                key={id}
                className={styles.layerRow}
                style={{ borderLeftColor: TAB_COLORS[id] }}
                onClick={() => handleLayerClick(id)}
              >
                <span className={styles.layerLabel} style={{ color: TAB_COLORS[id] }}>
                  {LAYER_LABELS[id].label}
                </span>
                <span className={styles.layerMeta}>{LAYER_LABELS[id].meta}</span>
              </div>
            ))}
          </div>
        </FadeSlideIn>

        {/* Section 2: Tab architecture */}
        <div className={styles.tabSection}>
          <TabBar tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

          {currentTabData && (
            <FadeSlideIn key={activeTab}>
              <div>
                <h2 className={styles.tabSubtitle} style={{ color: tabColor }}>
                  {currentTabData.subtitle}
                </h2>

                {/* Blockchain info for on_chain tab */}
                {activeTab === 'on_chain' && (
                  <Card accentColor={tabColor} style={{ marginBottom: 'var(--space-md)' }}>
                    <div className={styles.componentTitle}>
                      {(data.tabs[0] as any).blockchain?.name} -- {(data.tabs[0] as any).blockchain?.type}
                    </div>
                    <div className={styles.componentMeta}>
                      <StatusBadge status="target" label={(data.tabs[0] as any).blockchain?.status} />
                    </div>
                  </Card>
                )}

                {/* Design principle for UX tab */}
                {activeTab === 'ux_abstraction' && (
                  <div className={styles.callout}>
                    &ldquo;{(data.tabs[2] as any).design_principle?.statement}&rdquo;
                  </div>
                )}

                {/* Key message for off-chain */}
                {activeTab === 'off_chain' && (
                  <div className={styles.callout}>
                    Less than 1% of operations touch the blockchain. The chain is a settlement layer,
                    not a compute platform.
                  </div>
                )}

                {/* Component boxes -- show top 3 with minimal info */}
                <StaggerChildren className={styles.componentGrid} staggerMs={80}>
                  {currentTabData.components.slice(0, 3).map((comp) => (
                    <Card
                      key={comp.id}
                      accentColor={tabColor}
                      hoverable
                      className={styles.componentBox}
                    >
                      <div className={styles.componentTitle}>{comp.label}</div>
                      <div className={styles.componentMeta}>
                        {'latency' in comp && <span>{String((comp as Record<string, unknown>).latency)}</span>}
                        <StatusBadge
                          status={comp.confirmed ? 'confirmed' : 'assumption'}
                        />
                      </div>
                    </Card>
                  ))}
                </StaggerChildren>

                {/* Full component details + remaining components for builder */}
                <ModeGate show="builder">
                  <ExpandableSection title={`All components & data flow (${currentTabData.components.length})`}>
                    <p className={styles.tabDescription}>{currentTabData.description}</p>

                    <StaggerChildren className={styles.componentGrid} staggerMs={80}>
                      {currentTabData.components.map((comp) => {
                        const isAssumption = 'assumption_flag' in comp && comp.assumption_flag
                        return (
                          <Card
                            key={comp.id}
                            accentColor={tabColor}
                            hoverable
                            className={styles.componentBox}
                          >
                            <div className={styles.componentTitle}>{comp.label}</div>
                            <div className={styles.componentDesc}>{comp.description}</div>
                            <div className={styles.componentMeta}>
                              {'latency' in comp && <span>{String((comp as Record<string, unknown>).latency)}</span>}
                              <StatusBadge
                                status={comp.confirmed ? 'confirmed' : 'assumption'}
                              />
                            </div>

                            {isAssumption && (
                              <div className={styles.assumptionBadge}>
                                <StatusBadge status="assumption" />
                              </div>
                            )}

                            <ExpandableSection title="Details">
                              <p className={styles.componentDesc}>{comp.details}</p>
                              {'assumption_note' in comp && (
                                <p className={styles.componentDesc} style={{ color: 'var(--color-assumption)' }}>
                                  {String((comp as Record<string, unknown>).assumption_note)}
                                </p>
                              )}
                            </ExpandableSection>
                          </Card>
                        )
                      })}
                    </StaggerChildren>

                    <div className={styles.dataFlowSection}>
                      <div className={styles.dataFlowTitle}>Data Flow</div>
                      <ul className={styles.dataFlowList}>
                        {currentTabData.data_flow.map((step, i) => (
                          <li key={i} className={styles.dataFlowItem} style={{ borderLeftColor: tabColor }}>
                            {step}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </ExpandableSection>
                </ModeGate>
              </div>
            </FadeSlideIn>
          )}
        </div>

        {/* Section 3: Latency & Cost (builder only) */}
        <ModeGate show="builder">
          <FadeSlideIn>
            <div className={styles.latencySection}>
              <ExpandableSection title={data.latency_cost_constraints.title}>
                <DataTable headers={latencyHeaders} rows={latencyRows} />
              </ExpandableSection>
            </div>
          </FadeSlideIn>
        </ModeGate>

        {/* Section 4: Risk & Evidence (investor/builder only) */}
        <ModeGate show={['investor', 'builder']}>
          <FadeSlideIn>
            <div className={styles.riskGrid}>
              {/* Risk & Trust */}
              <Card accentColor="var(--color-risk-medium)">
                <div className={styles.riskListTitle}>{data.risk_trust_assumptions.title}</div>
                {data.risk_trust_assumptions.assumptions.map((item) => (
                  <ExpandableSection key={item.id} title={item.statement}>
                    <div className={styles.riskItem}>
                      <span
                        className={styles.riskDot}
                        style={{
                          backgroundColor:
                            item.risk_level === 'high'
                              ? 'var(--color-risk-high)'
                              : item.risk_level === 'medium'
                                ? 'var(--color-risk-medium)'
                                : 'var(--color-risk-low)',
                        }}
                      />
                      <div>
                        <div>{item.mitigation}</div>
                        {'assumption_flag' in item && item.assumption_flag && (
                          <StatusBadge status="assumption" />
                        )}
                      </div>
                    </div>
                  </ExpandableSection>
                ))}
              </Card>

              {/* Evidence checklist */}
              <Card accentColor="var(--color-voxl-blue)">
                <div className={styles.riskListTitle}>{data.evidence_checklist.title}</div>
                {data.evidence_checklist.items.map((item) => (
                  <div key={item.id} className={styles.evidenceItem}>
                    <span
                      className={styles.priorityLabel}
                      style={{
                        background:
                          item.priority === 'critical'
                            ? 'var(--color-risk-high)'
                            : item.priority === 'high'
                              ? 'var(--color-risk-medium)'
                              : 'var(--surface-2)',
                        color: item.priority === 'critical' || item.priority === 'high' ? '#fff' : undefined,
                      }}
                    >
                      {item.priority}
                    </span>
                    <span>{item.question}</span>
                  </div>
                ))}
              </Card>
            </div>
          </FadeSlideIn>
        </ModeGate>

        {/* Market context (investor/builder only) */}
        <ModeGate show={['investor', 'builder']}>
          <FadeSlideIn>
            <div>
              <h2 className={styles.sectionTitle}>Why Not Just a Database?</h2>
              <StaggerChildren className={styles.componentGrid}>
                {data.market_context.signals.map((signal) => (
                  <Card key={signal.platform} accentColor="var(--color-robot-teal)" hoverable>
                    <div className={styles.componentTitle}>{signal.platform}</div>
                    <div className={styles.componentDesc}>{signal.observation}</div>
                    <ExpandableSection title="Why blockchain solves this">
                      <div className={styles.componentDesc}>{signal.why_chain_solves}</div>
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
