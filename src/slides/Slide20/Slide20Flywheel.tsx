import { useState, useCallback, useMemo } from 'react'
import { SlideLayout } from '@/components/layout/SlideLayout'
import { Card } from '@/components/ui/Card'
import { ModeGate } from '@/components/mode/ModeGate'
import { Slider } from '@/components/ui/Slider'
import { FlywheelDiagram } from '@/components/viz/diagrams/FlywheelDiagram'
import { MomentumGauge } from '@/components/viz/diagrams/MomentumGauge'
import data from '@/data/slide_20_flywheel_data.json'
import styles from './Slide20Flywheel.module.css'

const EDGE_KEYS = [
  'publish_to_reuse',
  'reuse_to_ship',
  'ship_to_spend',
  'spend_to_royalties',
  'royalties_to_earnings',
  'earnings_to_publish',
] as const

export function Slide20Flywheel() {
  const [activeNode, setActiveNode] = useState<string | null>(null)
  const [rates, setRates] = useState(() =>
    data.flywheel.edges.map((e) => e.conversion_rate_default)
  )

  const handleRateChange = useCallback((index: number, value: number) => {
    setRates((prev) => {
      const next = [...prev]
      next[index] = value
      return next
    })
  }, [])

  // Compute momentum
  const momentum = useMemo(() => {
    const rawProduct = rates.reduce((acc, r) => acc * r, 1)
    const amp = data.loop_gain_calculator.momentum_model.amplification_factors
    const effectiveMomentum =
      rawProduct *
      amp.publish_to_reuse_branching *
      amp.reuse_to_ship_branching *
      amp.ship_to_spend_volume *
      amp.cascade_multiplier *
      1000 // normalization
    return Math.min(Math.max(effectiveMomentum, 0), 3)
  }, [rates])

  // Determine bottleneck
  const bottleneckIndex = useMemo(() => {
    const benchmarks = data.bottleneck_detector.edge_benchmarks as Record<
      string,
      { floor: number; target: number; ceiling: number; unit: string }
    >
    const keys = EDGE_KEYS
    let worstRatio = Infinity
    let worstIdx = 2
    rates.forEach((rate, i) => {
      const bench = benchmarks[keys[i]]
      if (bench) {
        const ratio = rate / bench.target
        if (ratio < worstRatio) {
          worstRatio = ratio
          worstIdx = i
        }
      }
    })
    return worstIdx
  }, [rates])

  // Get status from momentum
  const getStatus = (m: number) => {
    const thresholds = data.loop_gain_calculator.momentum_model.status_thresholds
    for (const t of thresholds) {
      if (m >= t.min && m < t.max) return t
    }
    return thresholds[thresholds.length - 1]
  }

  const status = getStatus(momentum)
  const gaugeValue = Math.min(100, (momentum / 2.0) * 100)

  const flywheelNodes = data.flywheel.nodes.map((n) => ({
    id: n.id,
    label: n.short_label,
    metric: n.target_value ?? undefined,
    color: n.color,
  }))

  const activeNodeData = data.flywheel.nodes.find((n) => n.id === activeNode)

  const defaultBottleneck = data.bottleneck_detector.default_bottleneck
  const amp = data.loop_gain_calculator.momentum_model.amplification_factors

  const moatStrengthColor = (strength: string) => {
    if (strength === 'Strong') return 'var(--color-confirmed)'
    if (strength === 'Medium-Strong') return 'var(--color-voxl-blue)'
    if (strength === 'Medium') return 'var(--color-voxl-gold)'
    return 'var(--muted)'
  }

  return (
    <SlideLayout>
      <div className={styles.slide}>
        {/* Section 1: Hero */}
        <div className={styles.hero}>
          <h1 className={styles.headline}>{data.hero.headline}</h1>
          <p className={styles.sub}>{data.hero.sub}</p>
        </div>

        {/* Section 2: Flywheel Diagram */}
        <div className={styles.flywheelSection}>
          <div className={styles.flywheelWrapper}>
            <FlywheelDiagram
              nodes={flywheelNodes}
              size={520}
              activeNode={activeNode}
              onNodeClick={(id) => setActiveNode(activeNode === id ? null : id)}
            />
          </div>

          {activeNodeData && (
            <div className={styles.nodeDetail}>
              <Card className={styles.nodeDetailCard} accentColor={activeNodeData.color}>
                <h3 className={styles.nodeDetailTitle}>{activeNodeData.label}</h3>
                <p className={styles.nodeDetailDesc}>{activeNodeData.description}</p>
                <div className={styles.nodeMetricRow}>
                  <div className={styles.nodeMetricItem}>
                    <span className={styles.nodeMetricLabel}>Metric</span>
                    <span className={styles.nodeMetricValue}>
                      {activeNodeData.key_metric}
                    </span>
                  </div>
                  <div className={styles.nodeMetricItem}>
                    <span className={styles.nodeMetricLabel}>Target</span>
                    <span className={styles.nodeMetricValue}>
                      {activeNodeData.target_value}
                    </span>
                  </div>
                </div>
              </Card>
            </div>
          )}
        </div>

        {/* Section 3: Conversion Rate Sliders */}
        <ModeGate show={['investor', 'builder']}>
          <div>
            <h2 className={styles.sectionTitle}>Conversion Rates</h2>
            <div className={styles.slidersGrid}>
              {data.flywheel.edges.map((edge, i) => (
                <div key={edge.from + edge.to} className={styles.sliderRow}>
                  <Slider
                    label={edge.label}
                    value={rates[i]}
                    min={0}
                    max={1}
                    step={0.01}
                    onChange={(v) => handleRateChange(i, v)}
                    format={(v) => `${(v * 100).toFixed(1)}%`}
                  />
                  {i === bottleneckIndex && (
                    <span className={styles.bottleneckBadge}>BOTTLENECK</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </ModeGate>

        {/* Section 4 & 5: Momentum + Bottleneck */}
        <div className={styles.momentumRow}>
          {/* Momentum Gauge */}
          <Card className={styles.momentumCard}>
            <h3 className={styles.sectionTitle}>Flywheel Momentum</h3>
            <MomentumGauge value={gaugeValue} label={status.label} size={200} />
            <div className={styles.momentumScore}>{momentum.toFixed(2)}</div>
            <span
              className={styles.momentumStatus}
              style={{ background: status.color }}
            >
              {status.label}
            </span>

            <ModeGate show={['investor', 'builder']}>
              <div className={styles.amplificationList}>
                <div className={styles.amplificationItem}>
                  <span>Reuse branching</span>
                  <span className={styles.amplificationValue}>
                    {amp.publish_to_reuse_branching}x
                  </span>
                </div>
                <div className={styles.amplificationItem}>
                  <span>Ship branching</span>
                  <span className={styles.amplificationValue}>
                    {amp.reuse_to_ship_branching}x
                  </span>
                </div>
                <div className={styles.amplificationItem}>
                  <span>Player volume/world</span>
                  <span className={styles.amplificationValue}>
                    {amp.ship_to_spend_volume}x
                  </span>
                </div>
                <div className={styles.amplificationItem}>
                  <span>Cascade multiplier</span>
                  <span className={styles.amplificationValue}>
                    {amp.cascade_multiplier}x
                  </span>
                </div>
              </div>
            </ModeGate>
          </Card>

          {/* Bottleneck Detector */}
          <Card className={styles.bottleneckCard}>
            <h3 className={styles.bottleneckTitle}>Bottleneck Detected</h3>
            <p className={styles.bottleneckEdge}>
              Weakest Link: {data.flywheel.edges[bottleneckIndex].label}
            </p>
            <p className={styles.bottleneckReason}>{defaultBottleneck.reason}</p>

            <ModeGate show={['investor', 'builder']}>
              <h4 className={styles.experimentsTitle}>Top Experiments</h4>
              <div className={styles.experimentList}>
                {defaultBottleneck.top_experiments.map((exp, i) => (
                  <div key={i} className={styles.experimentItem}>
                    <div className={styles.experimentName}>{exp.experiment}</div>
                    <div className={styles.experimentDetail}>{exp.hypothesis}</div>
                    <div className={styles.experimentMeta}>
                      <span className={styles.experimentLift}>
                        Lift: {exp.expected_lift}
                      </span>
                      <span className={styles.experimentEffort}>
                        Effort: {exp.effort}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </ModeGate>
          </Card>
        </div>

        {/* Section 7: Moat Analysis */}
        <div className={styles.moatSection}>
          <h2 className={styles.sectionTitle}>{data.moat_analysis.title}</h2>
          <div className={styles.moatLayers}>
            {data.moat_analysis.layers.map((layer) => (
              <div
                key={layer.layer}
                className={styles.moatLayer}
                style={{
                  borderLeftColor: moatStrengthColor(layer.strength),
                  marginLeft: `${(5 - layer.layer) * 16}px`,
                  marginRight: `${(5 - layer.layer) * 16}px`,
                }}
              >
                <div className={styles.moatLayerHeader}>
                  <span className={styles.moatLayerName}>{layer.name}</span>
                  <span
                    className={styles.moatStrength}
                    style={{ background: moatStrengthColor(layer.strength) }}
                  >
                    {layer.strength}
                  </span>
                  <span className={styles.moatReplicate}>
                    {layer.time_to_replicate}
                  </span>
                </div>
                <p className={styles.moatDesc}>{layer.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideLayout>
  )
}
