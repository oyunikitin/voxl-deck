import { useState } from 'react'
import { SlideLayout } from '@/components/layout/SlideLayout'
import { Card } from '@/components/ui/Card'
import { ExpandableSection } from '@/components/ui/ExpandableSection'
import { ModeGate } from '@/components/mode/ModeGate'
import { useMode } from '@/context/ModeContext'
import { FadeSlideIn } from '@/components/animation/FadeSlideIn'
import { StaggerChildren } from '@/components/animation/StaggerChildren'
import data from '@/data/slide_10_differentiation_data.json'
import styles from './Slide10Differentiation.module.css'

const COMPETITOR_COLORS: Record<string, string> = {
  roblox: '#FF4444',
  fortnite_uefn: '#FF6B35',
  minecraft: '#7BC67E',
  asset_stores: '#999999',
  web3_tools: '#9B59B6',
  voxl: '#FFD700',
}

const STATUS_ICONS: Record<string, { icon: string; className: string }> = {
  yes: { icon: '\u2713', className: 'statusYes' },
  no: { icon: '\u2717', className: 'statusNo' },
  partial: { icon: '\u26A0', className: 'statusPartial' },
}

const PILLAR_COLORS = ['#FFD700', '#7FDFDF', '#008CFF', '#FF6B35']

export function Slide10Differentiation() {
  const { isInvestor, isBuilder } = useMode()
  const [hoveredCell, setHoveredCell] = useState<string | null>(null)

  const { comparison_matrix, differentiation_bullets, objection_handler, critical_analysis, positioning_statement } =
    data

  const competitorIds = comparison_matrix.competitors.map((c) => c.id)

  return (
    <SlideLayout>
      <div className={styles.slide}>
        {/* Hero */}
        <FadeSlideIn>
          <div className={styles.hero}>
            <h1 className={styles.headline}>{data.hero.headline}</h1>
            <p className={styles.sub}>{data.hero.sub}</p>
            <ModeGate show={['investor', 'builder']}>
              <p style={{ fontFamily: 'var(--font-micro)', fontSize: '0.7rem', color: 'var(--muted)', marginTop: 'var(--space-sm)' }}>
                Source: {data.core_thesis.source}
              </p>
            </ModeGate>
          </div>
        </FadeSlideIn>

        {/* Comparison Matrix */}
        <FadeSlideIn delay={0.1}>
          <div className={styles.matrixSection}>
            <div className={styles.matrixGrid}>
              {/* Header row */}
              <div className={styles.matrixHeaderCell} />
              {comparison_matrix.competitors.map((comp) => (
                <div key={comp.id} className={styles.matrixHeaderCell}>
                  <span className={styles.matrixHeaderDot} style={{ backgroundColor: COMPETITOR_COLORS[comp.id] }} />
                  <span>{comp.name}</span>
                </div>
              ))}

              {/* Dimension rows */}
              {comparison_matrix.dimensions.map((dim) => {
                const isCritical = dim.critical
                return (
                  <div key={dim.id} style={{ display: 'contents' }}>
                    <div className={`${styles.matrixDimCell} ${isCritical ? styles.matrixDimCritical : ''}`}>
                      {isCritical && <span className={styles.criticalStar}>&#9733;</span>}
                      {dim.label}
                    </div>
                    {competitorIds.map((compId) => {
                      const cell = dim.cells[compId as keyof typeof dim.cells]
                      if (!cell) return <div key={compId} className={styles.matrixCell} />
                      const statusInfo = STATUS_ICONS[cell.status] || STATUS_ICONS.no
                      const cellKey = `${dim.id}-${compId}`
                      const isVoxl = compId === 'voxl'
                      const showDetail = (isInvestor || isBuilder) && hoveredCell === cellKey

                      return (
                        <div
                          key={compId}
                          className={`${styles.matrixCell} ${isCritical ? styles.matrixCellCritical : ''} ${isVoxl ? styles.matrixCellVoxl : ''} ${styles.cellTooltip}`}
                          onMouseEnter={() => setHoveredCell(cellKey)}
                          onMouseLeave={() => setHoveredCell(null)}
                        >
                          <span className={styles[statusInfo.className]}>{statusInfo.icon}</span>
                          {showDetail && (
                            <div className={styles.cellDetail}>{cell.detail}</div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                )
              })}
            </div>

            <p className={styles.matrixAnnotation}>
              No competitor has all four critical dimensions (&#9733;). Roblox has distribution but no
              runtime creation. Minecraft has aesthetic coherence but no economy. Web3 has settlement
              but no platform. VOXL combines all four.
            </p>
          </div>
        </FadeSlideIn>

        {/* 4 Differentiation Pillars */}
        <StaggerChildren className={styles.pillarsGrid} staggerMs={100}>
          {differentiation_bullets.bullets.map((bullet, i) => (
            <Card key={bullet.number} accentColor={PILLAR_COLORS[i]} hoverable>
              <div className={styles.pillarNumber} style={{ color: PILLAR_COLORS[i] }}>
                {bullet.number}
              </div>
              <div className={styles.pillarTagline}>{bullet.tagline}</div>
              <div className={styles.pillarSummary}>{bullet.summary}</div>
              <ExpandableSection title="Evidence">
                <ul className={styles.evidenceList}>
                  {bullet.evidence.map((e, j) => (
                    <li key={j} className={styles.evidenceItem}>
                      {e}
                    </li>
                  ))}
                </ul>
                <div className={styles.compoundsNote}>{bullet.why_it_compounds}</div>
              </ExpandableSection>
            </Card>
          ))}
        </StaggerChildren>

        {/* Objection Handler (investor/builder) */}
        <ModeGate show={['investor', 'builder']}>
          <FadeSlideIn>
            <div>
              <h2 className={styles.objectionsTitle}>&ldquo;Why Not Just...&rdquo;</h2>
              <div className={styles.objectionsGrid}>
                {objection_handler.objections.map((obj) => (
                  <Card
                    key={obj.id}
                    accentColor={COMPETITOR_COLORS[obj.id.replace('why_not_', '')] || 'var(--muted)'}
                    hoverable
                  >
                    <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '0.85rem' }}>
                      {obj.objection}
                    </div>
                    <div className={styles.objectionShort}>{obj.short_answer}</div>
                    <ExpandableSection title="Full response">
                      <div className={styles.objectionStrong}>
                        {(() => {
                          const resp = obj.full_response as unknown as Record<string, string | undefined>
                          return resp.strong_argument || resp.what_voxl_adds || resp.fundamental_difference || resp.what_voxl_fixes || ''
                        })()}
                      </div>
                      {('weak_argument' in obj.full_response) && (
                        <div className={styles.objectionWeak}>
                          What NOT to say: {(obj.full_response as unknown as Record<string, string>).weak_argument}
                        </div>
                      )}
                    </ExpandableSection>
                  </Card>
                ))}
              </div>
            </div>
          </FadeSlideIn>
        </ModeGate>

        {/* Critical Analysis (investor/builder) */}
        <ModeGate show={['investor', 'builder']}>
          <FadeSlideIn>
            <div>
              <h2 className={styles.analysisTitle}>Honest Assessment</h2>
              {critical_analysis.insights.map((insight) => (
                <Card key={insight.topic} accentColor="var(--color-voxl-gold)" style={{ marginBottom: 'var(--space-sm)' }}>
                  <ExpandableSection title={insight.topic}>
                    <div className={styles.pillarSummary}>{insight.content}</div>
                    <div style={{ fontFamily: 'var(--font-micro)', fontSize: '0.7rem', color: 'var(--muted)', marginTop: 'var(--space-sm)' }}>
                      Implication: {insight.implication}
                    </div>
                  </ExpandableSection>
                </Card>
              ))}
            </div>
          </FadeSlideIn>
        </ModeGate>

        {/* Anti-positioning */}
        <FadeSlideIn>
          <Card accentColor="var(--color-robot-teal)" className={styles.antiPositioning}>
            <div className={styles.antiLabel}>VOXL is NOT:</div>
            <ul className={styles.antiList}>
              {positioning_statement.anti_positioning.map((item, i) => (
                <li key={i} className={`${styles.antiItem} ${styles.antiItemNot}`}>
                  {item}
                </li>
              ))}
            </ul>
            <div className={styles.antiLabel}>VOXL IS:</div>
            <div className={styles.posStatement}>{positioning_statement.one_liner}</div>
          </Card>
        </FadeSlideIn>
      </div>
    </SlideLayout>
  )
}
