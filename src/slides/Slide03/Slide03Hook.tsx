import { useState } from 'react'
import { SlideLayout } from '@/components/layout/SlideLayout'
import { Toggle } from '@/components/ui/Toggle'
import { ExpandableSection } from '@/components/ui/ExpandableSection'
import { ModeGate } from '@/components/mode/ModeGate'
import { TypewriterText } from '@/components/animation/TypewriterText'
import { FadeSlideIn } from '@/components/animation/FadeSlideIn'
import { PixelImage } from '@/components/ui/PixelImage'
import { useMode } from '@/context/ModeContext'
import hookData from '../../data/slide_03_hook_data.json'
import styles from './Slide03Hook.module.css'
import { cn } from '@/utils/format'

const BEFORE_NODES = hookData.the_problem_today.broken_chain_nodes
const AFTER_NODES = hookData.the_fix_after_voxl.fixed_chain_nodes

// SVG layout — generous sizing for readability
const NODE_W = 190
const NODE_H = 130
const GAP = 50
const TOTAL_W = 5 * NODE_W + 4 * GAP
const SVG_W = TOTAL_W + 60
const SVG_H = 380
const NODE_Y = 90

function nodeX(i: number) {
  return 30 + i * (NODE_W + GAP)
}

// Evidence table for investor mode
const EVIDENCE_ROWS = [
  { point: 'Roblox creator payout rate', value: '~25%', source: 'Roblox disclosures', confidence: 'Industry data' },
  { point: 'Roblox paid creators', value: '<1% of 3M+', source: 'voxl_pitch.pdf p6', confidence: 'HIGH' },
  { point: 'Remix royalties to upstream', value: '$0', source: 'No mechanism exists', confidence: 'ASSUMPTION' },
  { point: 'VOXL time to first creation', value: '~5 min', source: 'voxl_pitch.pdf p14', confidence: 'HIGH' },
]

const BEFORE_ICONS = ['\u{1F3A8}', '\u{1F527}', '\u{1F500}', '\u{1F4B0}', '\u{274C}']
const AFTER_ICONS = ['\u{1F3A8}', '\u{1F3AE}', '\u{1F500}', '\u{1F6D2}', '\u{2705}']

const BEFORE_LABELS = ['Creator', 'External Tools', 'Remixer', 'Platform', 'Creator']
const BEFORE_SUBS = ['Makes assets', 'Roblox Studio / Blender', 'Copies freely', 'Captures all $$$', 'Gets $0']

const AFTER_LABELS = ['Creator', 'In-Game Builder', 'Remixer', 'Marketplace', 'Creator']
const AFTER_SUBS = ['Any player', '5 min / Blueprints', 'Remix freely', 'Social discovery', 'Earns royalties!']

function BrokenChainSVG({ showAfter }: { showAfter: boolean }) {
  const labels = showAfter ? AFTER_LABELS : BEFORE_LABELS
  const subs = showAfter ? AFTER_SUBS : BEFORE_SUBS
  const icons = showAfter ? AFTER_ICONS : BEFORE_ICONS

  return (
    <svg
      className={styles.diagram}
      viewBox={`0 0 ${SVG_W} ${SVG_H}`}
      role="img"
      aria-label={showAfter ? 'VOXL: Value flows back to creators' : 'Today: Broken revenue chain'}
    >
      {/* Arrows between nodes */}
      {[0, 1, 2, 3].map((i) => {
        const x1 = nodeX(i) + NODE_W
        const x2 = nodeX(i + 1)
        const y = NODE_Y + NODE_H / 2

        if (!showAfter && i === 3) {
          // Broken arrow with X
          const midX = (x1 + x2) / 2
          return (
            <g key={`arrow-${i}`}>
              <line x1={x1} y1={y} x2={midX - 12} y2={y} className={styles.arrowBroken} />
              <line x1={midX + 12} y1={y} x2={x2} y2={y} className={styles.arrowBroken} />
              <g className={styles.breakGroup}>
                <text x={midX} y={y + 6} className={styles.breakX}>
                  &#x2716;
                </text>
              </g>
            </g>
          )
        }

        return (
          <g key={`arrow-${i}`}>
            <line
              x1={x1}
              y1={y}
              x2={x2}
              y2={y}
              className={showAfter ? styles.arrowHealed : styles.arrow}
            />
            {/* Arrow tip */}
            <polygon
              points={`${x2},${y} ${x2 - 10},${y - 6} ${x2 - 10},${y + 6}`}
              className={showAfter ? styles.arrowTipHealed : styles.arrowTip}
            />
          </g>
        )
      })}

      {/* Backward revenue curve (After state) */}
      {showAfter && (
        <g>
          <path
            d={`M ${nodeX(3) + NODE_W / 2} ${NODE_Y + NODE_H + 20} C ${nodeX(2)} ${NODE_Y + NODE_H + 80}, ${nodeX(1)} ${NODE_Y + NODE_H + 80}, ${nodeX(0) + NODE_W / 2} ${NODE_Y + NODE_H + 20}`}
            className={styles.arrowRevenue}
          />
          <text
            x={SVG_W / 2}
            y={NODE_Y + NODE_H + 72}
            className={styles.revenueLabel}
          >
            $$$ Revenue flows back to creators $$$
          </text>
        </g>
      )}

      {/* Nodes */}
      {labels.map((label, i) => {
        const x = nodeX(i)
        let rectClass = styles.nodeRectDefault

        if (showAfter) {
          if (i === 1) rectClass = styles.nodeRectBlue
          else if (i === 4) rectClass = styles.nodeRectCreatorWin
          else rectClass = styles.nodeRectHealed
        } else {
          if (i === 3) rectClass = styles.nodeRectPlatform
          else if (i === 4) rectClass = styles.nodeRectBroken
        }

        return (
          <g
            key={`node-${i}`}
            className={showAfter ? styles.heartbeatGroup : undefined}
            style={showAfter ? { animationDelay: `${i * 0.15}s` } : undefined}
            role="img"
            aria-label={`${label}: ${subs[i]}`}
          >
            <rect
              x={x}
              y={NODE_Y}
              width={NODE_W}
              height={NODE_H}
              className={cn(styles.nodeRect, rectClass)}
            />
            {/* Icon */}
            <text x={x + NODE_W / 2} y={NODE_Y + 40} className={styles.nodeIcon}>
              {icons[i]}
            </text>
            {/* Label */}
            <text x={x + NODE_W / 2} y={NODE_Y + 75} className={styles.nodeLabel}>
              {label}
            </text>
            {/* Sub-label */}
            <text x={x + NODE_W / 2} y={NODE_Y + 100} className={styles.nodeSublabel}>
              {subs[i]}
            </text>
            {/* Dollar badge on last node */}
            {!showAfter && i === 4 && (
              <text x={x + NODE_W / 2} y={NODE_Y - 16} className={styles.dollarBadgeRed}>
                $0
              </text>
            )}
            {showAfter && i === 4 && (
              <text x={x + NODE_W / 2} y={NODE_Y - 16} className={styles.dollarBadgeGreen}>
                $$$
              </text>
            )}
            {/* Dollar badge on platform (before) */}
            {!showAfter && i === 3 && (
              <text x={x + NODE_W / 2} y={NODE_Y - 16} className={styles.dollarBadgeGreen}>
                $$$
              </text>
            )}
          </g>
        )
      })}
    </svg>
  )
}

export function Slide03Hook() {
  const { isPresenter } = useMode()
  const [showAfter, setShowAfter] = useState(false)

  const primaryHook = hookData.hook_candidates.primary_hook

  return (
    <SlideLayout>
      <div className={styles.wrapper}>
        {/* Hero render + Headline */}
        <PixelImage
          src="/assets/renders/robot_yellow.webp"
          alt="Voxel robot character"
          className={styles.heroRender}
        />

        <FadeSlideIn>
          {isPresenter && !showAfter ? (
            <TypewriterText
              text={primaryHook}
              speed={40}
              tag="h1"
              className={styles.headline}
            />
          ) : (
            <h1 className={cn(styles.headline, showAfter && styles.headlineFade)}>
              {showAfter ? (
                <>
                  Creators build the value.{' '}
                  <span className={styles.headlineGold}>Everyone gets paid.</span>
                </>
              ) : (
                primaryHook
              )}
            </h1>
          )}
        </FadeSlideIn>

        {/* Before / After toggle */}
        <div className={styles.toggleSection}>
          <Toggle
            labelA="Today (Broken)"
            labelB="With VOXL"
            value={showAfter}
            onChange={setShowAfter}
          />
        </div>

        {/* SVG Diagram */}
        <FadeSlideIn delay={0.2}>
          <div className={styles.diagramContainer}>
            <BrokenChainSVG showAfter={showAfter} />
          </div>
        </FadeSlideIn>

        {/* Annotation */}
        <p className={styles.annotation}>
          {showAfter
            ? 'Every remix triggers royalties. Creators earn from downstream usage forever.'
            : 'Platforms capture all revenue. Creators who build the value get nothing back.'}
        </p>

        {/* Investor: Evidence */}
        <ModeGate show="investor">
          <div className={styles.evidenceSection}>
            <ExpandableSection title="Key Evidence" defaultOpen={false}>
              <table className={styles.evidenceTable}>
                <thead>
                  <tr>
                    <th scope="col">Data Point</th>
                    <th scope="col">Value</th>
                    <th scope="col">Confidence</th>
                  </tr>
                </thead>
                <tbody>
                  {EVIDENCE_ROWS.map((row, i) => (
                    <tr key={i}>
                      <td>{row.point}</td>
                      <td><strong>{row.value}</strong></td>
                      <td>
                        <span
                          className={styles.confidenceBadge}
                          style={{
                            color:
                              row.confidence === 'HIGH'
                                ? 'var(--color-confirmed)'
                                : row.confidence === 'Industry data'
                                  ? 'var(--color-target)'
                                  : 'var(--color-assumption)',
                          }}
                        >
                          {row.confidence}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </ExpandableSection>
          </div>
        </ModeGate>
      </div>
    </SlideLayout>
  )
}
