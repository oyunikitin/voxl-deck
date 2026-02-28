import { useState, useMemo, useCallback, useEffect } from 'react'
import { SlideLayout } from '@/components/layout/SlideLayout'
import { Card } from '@/components/ui/Card'
import { ModeGate } from '@/components/mode/ModeGate'
import { ExpandableSection } from '@/components/ui/ExpandableSection'
import { Slider } from '@/components/ui/Slider'
import { ForceGraph } from '@/components/viz/diagrams/ForceGraph'
import { FadeSlideIn } from '@/components/animation/FadeSlideIn'
import { SVGContainer } from '@/components/viz/shared/SVGContainer'
import data from '../../data/slide_07_asset_graph_data.json'
import styles from './Slide07AssetGraph.module.css'

/* ---- Types ---- */
interface AssetNode {
  id: string
  label: string
  type: string
  creator: string
  creator_id: string
  generation: number
  parent?: string
  description: string
  sale_price: number
  color: string
  position: { x: number; y: number }
}

interface AssetEdge {
  from: string
  to: string
  type: string
  label: string
  royalty_to_parent: number
  royalty_to_grandparent?: number
}

/* ---- Data ---- */
const nodes = data.asset_graph.example_chain.nodes as AssetNode[]
const edges = data.asset_graph.example_chain.edges as AssetEdge[]
const royaltyCascade = data.royalty_system.cascade
const licensePresets = data.license_presets.presets
const compoundData = data.compound_earnings_chart
const competitiveData = data.competitive_comparison.platforms

const NODE_TYPE_ICONS: Record<string, string> = {
  original: '\u2605',
  remix: '\uD83C\uDFA8',
  mutation: '\uD83E\uDDEC',
  derivative: '\uD83C\uDF3F',
  world: '\uD83C\uDF0D',
}

/* ---- Helper: compute payout chain for a given node ---- */
function computePayouts(nodeId: string, saleAmount: number) {
  const payouts: { recipient: string; role: string; share: number; amount: number; color: string }[] = []
  const node = nodes.find((n) => n.id === nodeId)
  if (!node) return payouts

  // Direct creator
  payouts.push({
    recipient: `${node.creator} (${node.label})`,
    role: 'Direct Creator',
    share: royaltyCascade.direct_creator.share,
    amount: Math.round(saleAmount * royaltyCascade.direct_creator.share),
    color: node.color,
  })

  // 1st parent
  if (node.parent) {
    const parent = nodes.find((n) => n.id === node.parent)
    if (parent) {
      payouts.push({
        recipient: `${parent.creator} (${parent.label})`,
        role: '1st Parent',
        share: royaltyCascade.first_upstream.share,
        amount: Math.round(saleAmount * royaltyCascade.first_upstream.share),
        color: parent.color,
      })

      // 2nd parent (grandparent)
      if (parent.parent) {
        const grandparent = nodes.find((n) => n.id === parent.parent)
        if (grandparent) {
          payouts.push({
            recipient: `${grandparent.creator} (${grandparent.label})`,
            role: '2nd Parent',
            share: royaltyCascade.second_upstream.share,
            amount: Math.round(saleAmount * royaltyCascade.second_upstream.share),
            color: grandparent.color,
          })
        }
      }
    }
  }

  // Platform
  const remainingShare = 1 - payouts.reduce((sum, p) => sum + p.share, 0)
  payouts.push({
    recipient: 'VOXL Platform',
    role: 'Platform',
    share: remainingShare,
    amount: saleAmount - payouts.reduce((sum, p) => sum + p.amount, 0),
    color: '#666666',
  })

  return payouts
}

export function Slide07AssetGraph() {
  const [selectedNode, setSelectedNode] = useState<string | null>(null)
  const [saleNodeId, setSaleNodeId] = useState('mech_reef')
  const [saleAmount, setSaleAmount] = useState(10000)
  const [selectedLicense, setSelectedLicense] = useState<string | null>(null)

  // Build ForceGraph compatible data
  const graphNodes = useMemo(() =>
    nodes.map((n) => ({
      id: n.id,
      label: n.label,
      x: n.position.x,
      y: n.position.y,
      color: n.color === '#FFFFFF' ? '#F5F5F5' : n.color,
      size: n.generation === 0 ? 32 : 26,
    })),
    []
  )

  const graphEdges = useMemo(() =>
    edges.map((e) => ({
      source: e.from,
      target: e.to,
      label: e.label,
      royaltyPct: e.royalty_to_parent,
    })),
    []
  )

  const payouts = useMemo(() =>
    computePayouts(saleNodeId, saleAmount),
    [saleNodeId, saleAmount]
  )

  const selectedNodeData = nodes.find((n) => n.id === selectedNode)

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedNode(null)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  const handleNodeClick = useCallback((id: string) => {
    setSelectedNode(id)
  }, [])

  /* ---- Compound Chart SVG ---- */
  const chartW = 800
  const chartH = 300
  const chartPad = { top: 20, right: 80, bottom: 40, left: 60 }
  const innerW = chartW - chartPad.left - chartPad.right
  const innerH = chartH - chartPad.top - chartPad.bottom

  const voxlPoints = compoundData.data_points.map((p) => p.y)
  const tradPoints = compoundData.comparison_line.data_points.map((p) => p.y)
  const maxY = Math.max(...voxlPoints) * 1.1
  const scaleX = (i: number) => chartPad.left + (i / (voxlPoints.length - 1)) * innerW
  const scaleY = (v: number) => chartPad.top + innerH - (v / maxY) * innerH

  const voxlPath = voxlPoints.map((y, i) => `${i === 0 ? 'M' : 'L'}${scaleX(i)},${scaleY(y)}`).join(' ')
  const tradPath = tradPoints.map((y, i) => `${i === 0 ? 'M' : 'L'}${scaleX(i)},${scaleY(y)}`).join(' ')

  // Fill area between lines
  const fillPath = [
    ...voxlPoints.map((y, i) => `${i === 0 ? 'M' : 'L'}${scaleX(i)},${scaleY(y)}`),
    `L${scaleX(voxlPoints.length - 1)},${scaleY(tradPoints[tradPoints.length - 1])}`,
    ...tradPoints.map((y, i) => `L${scaleX(tradPoints.length - 1 - i)},${scaleY(y)}`).reverse(),
    'Z',
  ].join(' ')

  return (
    <SlideLayout className={styles.slide}>
      {/* Section 1: Hero */}
      <div className={styles.heroSection}>
        <FadeSlideIn>
          <h1 className={styles.heroHeadline}>{data.hero.headline}</h1>
        </FadeSlideIn>
        <p className={styles.heroSub}>{data.hero.sub}</p>

        <ModeGate show="investor">
          <ExpandableSection title="Why This Matters">
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.85rem',
              color: 'var(--text-secondary)',
              lineHeight: '1.5',
            }}>
              NFTs tried to solve creator ownership. They failed because they were financialized collectibles,
              not creative tools. VOXL embeds ownership INTO the creative medium itself. The asset graph is the product.
            </p>
          </ExpandableSection>
        </ModeGate>
      </div>

      {/* Section 2: Interactive Asset Graph */}
      <div className={styles.graphSection}>
        <div className={styles.graphCanvas}>
          <div className={styles.genLabels}>
            <span className={styles.genLabel} style={{ color: '#FFD700' }}>Gen 0 -- Original</span>
            <span className={styles.genLabel} style={{ color: '#00CC66' }}>Gen 1 -- Remix / Mutation</span>
            <span className={styles.genLabel} style={{ color: '#9966FF' }}>Gen 2 -- Derivative / World</span>
          </div>

          <ForceGraph
            nodes={graphNodes}
            edges={graphEdges}
            width={960}
            height={420}
            onNodeClick={handleNodeClick}
            selectedNode={selectedNode}
          />

          <p className={styles.graphHint}>Click any node to inspect. Each node represents a voxel creation in the remix chain.</p>
        </div>

        {/* Inspector Panel */}
        {selectedNodeData && (
          <div className={styles.inspectorOverlay} role="dialog" aria-label="Asset inspector">
            <button className={styles.inspectorClose} onClick={() => setSelectedNode(null)} aria-label="Close inspector">
              x
            </button>
            <h3 className={styles.inspectorTitle}>{selectedNodeData.label}</h3>

            <div className={styles.inspectorField}>
              <div className={styles.inspectorLabel}>Creator</div>
              <div className={styles.inspectorValue}>{selectedNodeData.creator_id}</div>
            </div>
            <div className={styles.inspectorField}>
              <div className={styles.inspectorLabel}>Type</div>
              <div className={styles.inspectorValue}>
                <span className={styles.inspectorBadge} style={{ background: selectedNodeData.color === '#FFFFFF' ? '#999' : selectedNodeData.color }}>
                  {NODE_TYPE_ICONS[selectedNodeData.type]} {data.asset_graph.node_types[selectedNodeData.type as keyof typeof data.asset_graph.node_types]?.label}
                </span>
              </div>
            </div>
            <div className={styles.inspectorField}>
              <div className={styles.inspectorLabel}>Generation</div>
              <div className={styles.inspectorValue}>Gen {selectedNodeData.generation}</div>
            </div>
            {selectedNodeData.parent && (
              <div className={styles.inspectorField}>
                <div className={styles.inspectorLabel}>Parent</div>
                <div className={styles.inspectorValue}>{nodes.find((n) => n.id === selectedNodeData.parent)?.label || selectedNodeData.parent}</div>
              </div>
            )}
            <div className={styles.inspectorField}>
              <div className={styles.inspectorLabel}>Sale Price</div>
              <div className={styles.inspectorValue}>{selectedNodeData.sale_price.toLocaleString()} Bytes</div>
            </div>
            <div className={styles.inspectorField}>
              <div className={styles.inspectorLabel}>Description</div>
              <div className={styles.inspectorValue}>{selectedNodeData.description}</div>
            </div>
            <div className={styles.inspectorField}>
              <div className={styles.inspectorLabel}>License</div>
              <div className={styles.inspectorValue}>{(selectedNodeData as unknown as Record<string, unknown>).license_preset as string}</div>
            </div>

            <ModeGate show="investor">
              <div className={styles.inspectorField} style={{ marginTop: 'var(--space-md)', borderTop: '1px solid var(--border)', paddingTop: 'var(--space-md)' }}>
                <div className={styles.inspectorLabel}>Attribution Trail</div>
                <div className={styles.inspectorValue} style={{ fontFamily: 'var(--font-micro)', fontSize: '0.75rem' }}>
                  {(() => {
                    const trail: string[] = []
                    let current: AssetNode | undefined = selectedNodeData
                    while (current) {
                      trail.unshift(current.creator_id)
                      current = current.parent ? nodes.find((n) => n.id === current!.parent) : undefined
                    }
                    return trail.join(' -> ')
                  })()}
                </div>
              </div>
            </ModeGate>
          </div>
        )}
      </div>

      {/* Section 3: Revenue Flow Simulator */}
      <div className={styles.simulatorSection}>
        <h2 className={styles.simulatorTitle}>Revenue Flow Simulator</h2>

        <div className={styles.simulatorControls}>
          <div>
            <label style={{ fontFamily: 'var(--font-micro)', fontSize: '0.7rem', color: 'var(--muted)', display: 'block', marginBottom: '4px' }}>
              Asset Sold
            </label>
            <select
              className={styles.simulatorSelect}
              value={saleNodeId}
              onChange={(e) => setSaleNodeId(e.target.value)}
            >
              {nodes.map((n) => (
                <option key={n.id} value={n.id}>{n.label} by {n.creator}</option>
              ))}
            </select>
          </div>

          <Slider
            label="Sale Amount (Bytes)"
            value={saleAmount}
            min={100}
            max={50000}
            step={100}
            onChange={setSaleAmount}
            format={(v) => `${v.toLocaleString()} F`}
          />
        </div>

        <div className={styles.payoutBars}>
          {payouts.map((p, i) => (
            <div key={i} className={styles.payoutRow}>
              <span className={styles.payoutLabel}>{p.recipient}</span>
              <div className={styles.payoutBarOuter}>
                <div
                  className={styles.payoutBarInner}
                  style={{
                    width: `${Math.max(p.share * 100, 3)}%`,
                    background: p.color === '#FFFFFF' ? '#999' : p.color,
                  }}
                >
                  <span className={styles.payoutPct}>{(p.share * 100).toFixed(1)}%</span>
                </div>
              </div>
              <span className={styles.payoutAmount}>{p.amount.toLocaleString()} F</span>
            </div>
          ))}
        </div>

        <div className={styles.payoutTotal}>
          Total Distributed: {saleAmount.toLocaleString()} F
        </div>

        <ModeGate show="investor">
          <ExpandableSection title="vs. Traditional Platforms">
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
              On Roblox: {nodes.find((n) => n.id === saleNodeId)?.creator || 'Creator'} earns {saleAmount.toLocaleString()} Robux.
              Upstream creators earn $0. On VOXL: {payouts.length > 1 ? payouts.length - 1 : 1} creators paid vs. 1. Zero-sum becomes positive-sum.
            </p>
          </ExpandableSection>
        </ModeGate>
      </div>

      {/* Section 4A: Compound Earnings Chart */}
      <div className={styles.chartSection}>
        <h2 className={styles.chartTitle}>Alice's Compound Earnings</h2>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 'var(--space-md)' }}>
          {compoundData.comparison_line.note}
        </p>

        <SVGContainer width="100%" height={chartH} viewBox={`0 0 ${chartW} ${chartH}`}>
          {/* Y-axis labels */}
          {[0, 1000, 2000, 3000, 4000, 5000].map((v) => (
            <g key={v}>
              <line x1={chartPad.left} y1={scaleY(v)} x2={chartPad.left + innerW} y2={scaleY(v)} stroke="var(--border)" strokeWidth="0.5" />
              <text x={chartPad.left - 8} y={scaleY(v) + 4} textAnchor="end" fontFamily="var(--font-micro)" fontSize="12" fill="var(--muted)">
                {v.toLocaleString()}
              </text>
            </g>
          ))}

          {/* X-axis labels */}
          {compoundData.data_points.map((p, i) => (
            <text key={i} x={scaleX(i)} y={chartH - 6} textAnchor="middle" fontFamily="var(--font-micro)" fontSize="11" fill="var(--muted)">
              {p.label}
            </text>
          ))}

          {/* Fill area */}
          <path d={fillPath} fill="#00CC66" opacity="0.1" />

          {/* Traditional line */}
          <path d={tradPath} fill="none" stroke="#FF3333" strokeWidth="2" strokeDasharray="8 4" />

          {/* VOXL line */}
          <path d={voxlPath} fill="none" stroke="#00CC66" strokeWidth="3" />

          {/* Data points */}
          {voxlPoints.map((y, i) => (
            <circle key={i} cx={scaleX(i)} cy={scaleY(y)} r="5" fill="#00CC66" stroke="#fff" strokeWidth="2" />
          ))}

          {/* Legend */}
          <line x1={chartPad.left + 10} y1={chartPad.top + 8} x2={chartPad.left + 30} y2={chartPad.top + 8} stroke="#00CC66" strokeWidth="3" />
          <text x={chartPad.left + 34} y={chartPad.top + 12} fontFamily="var(--font-micro)" fontSize="12" fill="var(--text)">
            VOXL (remix royalties)
          </text>
          <line x1={chartPad.left + 190} y1={chartPad.top + 8} x2={chartPad.left + 210} y2={chartPad.top + 8} stroke="#FF3333" strokeWidth="2" strokeDasharray="4 3" />
          <text x={chartPad.left + 214} y={chartPad.top + 12} fontFamily="var(--font-micro)" fontSize="12" fill="var(--text)">
            Traditional (no royalties)
          </text>

          {/* End annotation */}
          <rect x={scaleX(voxlPoints.length - 1) + 8} y={scaleY(voxlPoints[voxlPoints.length - 1]) - 14} width="72" height="20" rx="10" fill="#00CC66" />
          <text
            x={scaleX(voxlPoints.length - 1) + 44}
            y={scaleY(voxlPoints[voxlPoints.length - 1]) + 1}
            textAnchor="middle"
            fontFamily="var(--font-pixel)"
            fontSize="12"
            fill="#fff"
          >
            14.7x more
          </text>
        </SVGContainer>

        <div className={styles.chartAnnotation}>
          <span className={styles.chartBadge}>
            Alice earned 5,150 F from one mech. 4,800 F came from people she never met.
          </span>
        </div>

        <ModeGate show="investor">
          <FadeSlideIn delay={0.5}>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.85rem',
              color: 'var(--muted)',
              textAlign: 'center',
              marginTop: 'var(--space-md)',
            }}>
              If 100K creators x avg 20 downstream remixes x avg 400 F per sale = 800M Bytes/month in previously uncaptured remix royalties.
            </p>
          </FadeSlideIn>
        </ModeGate>
      </div>

      {/* Section 4B: License Presets */}
      <div className={styles.licensesSection}>
        <h2 className={styles.licensesTitle}>License Presets</h2>
        <div className={styles.licensesGrid}>
          {licensePresets.map((preset) => (
            <Card
              key={preset.id}
              className={selectedLicense === preset.id ? styles.licenseCardSelected : styles.licenseCard}
              accentColor={preset.color}
              onClick={() => setSelectedLicense(selectedLicense === preset.id ? null : preset.id)}
              hoverable
            >
              <div className={styles.licenseIcon}>
                {preset.id === 'open_remix' ? '\uD83D\uDD13' : preset.id === 'commercial' ? '\uD83D\uDCBC' : preset.id === 'non_commercial' ? '\u2764\uFE0F' : '\uD83D\uDD12'}
              </div>
              <div className={styles.licenseName}>{preset.label}</div>
              <p className={styles.licenseDesc}>{preset.description}</p>

              <ModeGate show={['investor', 'builder']}>
                <ul className={styles.licensePerms}>
                  <li>Remix: {preset.permissions.remix_allowed ? 'Yes' : 'No'}</li>
                  <li>Mutation: {preset.permissions.mutation_allowed ? 'Yes' : 'No'}</li>
                  <li>Commercial: {String(preset.permissions.commercial_use)}</li>
                </ul>
                <p className={styles.licenseDesc} style={{ fontStyle: 'italic', marginTop: '4px' }}>
                  {preset.analogy}
                </p>
              </ModeGate>
            </Card>
          ))}
        </div>
      </div>

      {/* Section 5: Competitive Comparison (Investor Only) */}
      <ModeGate show="investor">
        <div className={styles.competitiveSection}>
          <ExpandableSection title="Compare Platforms">
            <div style={{ overflowX: 'auto' }}>
              <table style={{
                width: '100%',
                borderCollapse: 'collapse',
                fontFamily: 'var(--font-body)',
                fontSize: '0.8rem',
              }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--border)' }}>
                    <th style={{ padding: '8px', textAlign: 'left', fontFamily: 'var(--font-pixel)', fontSize: '0.75rem' }}>Feature</th>
                    {competitiveData.map((p) => (
                      <th key={p.platform} style={{
                        padding: '8px',
                        textAlign: 'center',
                        fontFamily: 'var(--font-pixel)',
                        fontSize: '0.75rem',
                        color: p.platform === 'VOXL' ? 'var(--color-voxl-blue)' : 'var(--text)',
                      }}>
                        {p.platform}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {['remix_royalties', 'provenance', 'creator_share', 'discovery'].map((field) => (
                    <tr key={field} style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '8px', fontFamily: 'var(--font-pixel)', fontSize: '0.7rem', color: 'var(--muted)', textTransform: 'capitalize' }}>
                        {field.replace(/_/g, ' ')}
                      </td>
                      {competitiveData.map((p) => {
                        const value = p[field as keyof typeof p] as string
                        const isVoxl = p.platform === 'VOXL'
                        return (
                          <td key={p.platform} style={{
                            padding: '8px',
                            textAlign: 'center',
                            fontSize: '0.75rem',
                            color: isVoxl ? '#00CC66' : value.startsWith('None') ? 'var(--color-risk-high)' : 'var(--text-secondary)',
                            fontWeight: isVoxl ? 'bold' : 'normal',
                          }}>
                            {value}
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ExpandableSection>
        </div>
      </ModeGate>
    </SlideLayout>
  )
}
