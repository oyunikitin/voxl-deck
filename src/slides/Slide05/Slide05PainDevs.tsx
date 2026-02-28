import { useState } from 'react'
import { SlideLayout } from '@/components/layout/SlideLayout'
import { Card } from '@/components/ui/Card'
import { ModeGate } from '@/components/mode/ModeGate'
import { ExpandableSection } from '@/components/ui/ExpandableSection'
import { Toggle } from '@/components/ui/Toggle'
import { StaggerChildren } from '@/components/animation/StaggerChildren'
import { FadeSlideIn } from '@/components/animation/FadeSlideIn'
import data from '../../data/slide_05_pain_devs_data.json'
import styles from './Slide05PainDevs.module.css'

const CARD_COLORS = ['#FF8800', '#CC6600', '#995500']

/* ---- Fragmented diagram positions (larger) ---- */
const FRAG_POSITIONS = [
  { x: 130, y: 80 },  { x: 570, y: 80 },
  { x: 60, y: 250 },  { x: 640, y: 250 },
  { x: 100, y: 420 }, { x: 600, y: 420 },
  { x: 280, y: 490 }, { x: 420, y: 490 },
]
const FRAG_COLORS = ['#E74C3C', '#E74C3C', '#FF8800', '#FF8800', '#F39C12', '#F39C12', '#F39C12', '#FF8800']

/* ---- Unified orbit positions ---- */
function orbitPos(i: number, total: number, cx: number, cy: number, r: number) {
  const angle = (2 * Math.PI * i) / total - Math.PI / 2
  return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) }
}

export function Slide05PainDevs() {
  const [showVoxl, setShowVoxl] = useState(false)

  const painCards = data.pain_cards
  const traditional = data.time_to_ship_comparison.traditional_pipeline
  const voxlPipeline = data.time_to_ship_comparison.voxl_pipeline
  const fragmented = data.fragmented_vs_unified_diagram.fragmented_today
  const unified = data.fragmented_vs_unified_diagram.unified_voxl

  const tradFlex = [4, 2, 2, 2, 2, 3]
  const voxlFlex = [1, 2, 1, 1, 0.5, 1.5]
  const tradColors = ['#CC4400', '#DD5500', '#DD6600', '#EE7700', '#EE8800', '#FF8800']
  const voxlColors = ['#009944', '#00AA55', '#00BB66', '#00CC66', '#00CC66', '#00CC66']

  return (
    <SlideLayout className={styles.slide}>
      {/* Section 1: Three Pain Cards */}
      <StaggerChildren staggerMs={150} className={styles.cardsGrid}>
        {painCards.map((card, i) => (
          <Card key={card.id} accentColor={CARD_COLORS[i]} className={styles.painCard}>
            <h3 className={styles.cardHeadline}>{card.headline}</h3>
            <p className={styles.cardBody}>{card.description}</p>
            <p className={styles.kicker}>{card.emotional_hook}</p>

            <ModeGate show={['investor', 'builder']}>
              <ExpandableSection title="VOXL Contrast">
                <div className={styles.contrastBox}>
                  <p className={styles.contrastDetail}>
                    <strong>{card.voxl_contrast.headline}</strong> — {card.voxl_contrast.detail}
                  </p>
                </div>
              </ExpandableSection>
            </ModeGate>
          </Card>
        ))}
      </StaggerChildren>

      {/* Section 2: Time to Ship */}
      <div className={styles.timeSection}>
        <h2 className={styles.timeSectionTitle}>Time to Ship</h2>

        <div className={styles.timelineTrack}>
          <div className={styles.trackLabel}>
            <span className={styles.trackLabelText}>{traditional.label}</span>
            <span className={styles.trackDuration}>{traditional.total_time}</span>
          </div>
          <div className={styles.trackBar}>
            {traditional.steps.map((step, i) => (
              <div key={i} className={styles.trackStep} style={{ flex: tradFlex[i], background: tradColors[i] }} title={step.note}>
                <span className={styles.stepName}>{step.step}</span>
                <span className={styles.stepDuration}>{step.duration}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.timelineTrack}>
          <div className={styles.trackLabel}>
            <span className={styles.trackLabelText}>{voxlPipeline.label}</span>
            <span className={styles.trackDuration}>{voxlPipeline.total_time}</span>
          </div>
          <div className={styles.trackBar}>
            {voxlPipeline.steps.map((step, i) => (
              <div key={i} className={styles.trackStep} style={{ flex: voxlFlex[i], background: voxlColors[i] }} title={step.note}>
                <span className={styles.stepName}>{step.step}</span>
                <span className={styles.stepDuration}>{step.duration}</span>
              </div>
            ))}
          </div>
        </div>

        <FadeSlideIn delay={0.6}>
          <div className={styles.speedBadge}>
            <span className={styles.speedBadgeInner}>~50x faster</span>
          </div>
        </FadeSlideIn>
      </div>

      {/* Section 3: Fragmented vs Unified */}
      <div className={styles.diagramSection}>
        <h2 className={styles.diagramSectionTitle}>Developer Ecosystem</h2>
        <div className={styles.toggleWrap}>
          <Toggle labelA="Today (Fragmented)" labelB="With VOXL" value={showVoxl} onChange={setShowVoxl} />
        </div>

        <div className={styles.diagramCanvas}>
          <svg className={styles.diagram} viewBox="0 0 700 540" role="img" aria-label={showVoxl ? 'Unified VOXL ecosystem' : 'Fragmented developer ecosystem'}>
            {!showVoxl ? (
              <>
                {/* Center: Developer */}
                <circle cx="350" cy="270" r="52" fill="var(--surface)" stroke="var(--muted)" strokeWidth="3" />
                <text x="350" y="275" textAnchor="middle" className={styles.svgLabelLg}>
                  Developer
                </text>

                {/* Scattered tool nodes */}
                {fragmented.scattered_nodes.map((node, i) => {
                  const pos = FRAG_POSITIONS[i]
                  return (
                    <g key={node.name}>
                      <line x1="350" y1="270" x2={pos.x} y2={pos.y} stroke={FRAG_COLORS[i]} strokeWidth="2" strokeDasharray="8 5" opacity="0.5" />
                      <circle cx={pos.x} cy={pos.y} r="44" fill="var(--surface)" stroke={FRAG_COLORS[i]} strokeWidth="2.5" />
                      <text x={pos.x} y={pos.y - 6} textAnchor="middle" className={styles.svgLabel}>
                        {node.name}
                      </text>
                      <text x={pos.x} y={pos.y + 14} textAnchor="middle" className={styles.svgLabelSm}>
                        {node.category}
                      </text>
                    </g>
                  )
                })}

                <text x="350" y="530" textAnchor="middle" className={styles.svgCaption}>
                  Value leaks across 8+ disconnected tools
                </text>
              </>
            ) : (
              <>
                {/* Center: VOXL hub */}
                <circle cx="350" cy="260" r="56" fill="rgba(0,140,255,0.1)" />
                <circle cx="350" cy="260" r="52" fill="var(--surface)" stroke="var(--color-voxl-blue)" strokeWidth="3.5" />
                <text x="350" y="266" textAnchor="middle" className={styles.svgLabelVoxl}>
                  VOXL
                </text>

                {/* Orbit nodes */}
                {unified.orbit_nodes.map((node, i) => {
                  const pos = orbitPos(i, unified.orbit_nodes.length, 350, 260, 185)
                  return (
                    <g key={node.name}>
                      <line x1="350" y1="260" x2={pos.x} y2={pos.y} stroke="#22c55e" strokeWidth="2.5" opacity="0.6" />
                      <circle cx={pos.x} cy={pos.y} r="44" fill="var(--surface)" stroke="#22c55e" strokeWidth="2.5" />
                      <text x={pos.x} y={pos.y - 6} textAnchor="middle" className={styles.svgLabel}>
                        {node.name}
                      </text>
                      <text x={pos.x} y={pos.y + 14} textAnchor="middle" className={styles.svgLabelSm}>
                        {node.category}
                      </text>
                    </g>
                  )
                })}

                <text x="350" y="520" textAnchor="middle" className={styles.svgCaptionGreen}>
                  All tools unified — value stays in the ecosystem
                </text>
              </>
            )}
          </svg>
        </div>
      </div>

      {/* Investor: Key Quotes */}
      <ModeGate show="investor">
        <div className={styles.quotesSection}>
          <ExpandableSection title="Key Investor Quotes">
            {data.key_quotes_for_investor_mode.slice(0, 3).map((q, i) => (
              <div key={i} className={styles.quoteCard}>
                "{q.quote}"
                <span className={styles.quoteSource}>{q.source}</span>
              </div>
            ))}
          </ExpandableSection>
        </div>
      </ModeGate>
    </SlideLayout>
  )
}
