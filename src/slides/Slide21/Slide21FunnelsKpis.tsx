import { SlideLayout } from '@/components/layout/SlideLayout'
import { Card } from '@/components/ui/Card'
import { ModeGate } from '@/components/mode/ModeGate'
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'
import { SparklineChart } from '@/components/viz/charts/SparklineChart'
import data from '@/data/slide_21_funnels_kpis_data.json'
import styles from './Slide21FunnelsKpis.module.css'
import { formatNumber } from '@/utils/format'

interface FunnelStageData {
  id: string
  order: number
  label: string
  description: string
  absolute_default: number
  conversion_from_previous: number | null
  conversion_label: string | null
}

function renderFunnel(
  funnelData: {
    id: string
    label: string
    color: string
    stages: FunnelStageData[]
    funnel_summary: { overall_conversion: string; key_insight: string }
  },
  baseColor: string
) {
  const maxVal = funnelData.stages[0]?.absolute_default || 1

  return (
    <div className={styles.funnelColumn}>
      <h3 className={styles.funnelTitle}>
        <span className={styles.funnelColorDot} style={{ background: baseColor }} />
        {funnelData.label}
      </h3>

      <div className={styles.funnelStages}>
        {funnelData.stages.map((stage, i) => {
          const widthPct = Math.max(30, (stage.absolute_default / maxVal) * 100)
          return (
            <div key={stage.id} className={styles.funnelStage}>
              {i > 0 && stage.conversion_from_previous !== null && (
                <div className={styles.funnelRate}>
                  <span className={styles.funnelRateArrow}>&#9660;</span>
                  {(stage.conversion_from_previous * 100).toFixed(0)}%
                </div>
              )}
              <div
                className={styles.funnelBar}
                style={{
                  width: `${widthPct}%`,
                  background: baseColor,
                  opacity: 0.4 + (i / (funnelData.stages.length - 1)) * 0.6,
                }}
              >
                <span className={styles.funnelBarLabel}>{stage.label}</span>
                <span className={styles.funnelBarValue}>
                  {formatNumber(stage.absolute_default)}
                </span>
              </div>
            </div>
          )
        })}
      </div>

      <div className={styles.funnelSummary}>
        <div className={styles.funnelOverall}>
          Overall: {funnelData.funnel_summary.overall_conversion}
        </div>
        <div className={styles.funnelInsight}>{funnelData.funnel_summary.key_insight}</div>
      </div>
    </div>
  )
}

export function Slide21FunnelsKpis() {
  const funnels = data.funnels
  const bridge = funnels.cross_funnel_bridge
  const kpis = data.kpi_dashboard.metrics
  const northStars = data.north_star_metrics.phases

  const kpiTargetLabel = (metric: any) => {
    const targets = metric.targets
    if (targets.green) {
      if ('max' in targets.green && targets.green.max) return `Target: ${targets.green.label}`
      if ('min' in targets.green && targets.green.min !== undefined)
        return `Target: ${targets.green.label}`
    }
    return 'Pre-launch'
  }

  return (
    <SlideLayout>
      <div className={styles.slide}>
        {/* Section 1: Hero */}
        <div className={styles.hero}>
          <h1 className={styles.headline}>{data.hero.headline}</h1>
          <p className={styles.sub}>{data.hero.sub}</p>
        </div>

        {/* Section 2: 3-Column Funnels */}
        <div>
          <h2 className={styles.sectionTitle}>Conversion Funnels</h2>
          <div className={styles.funnelsGrid}>
            {renderFunnel(
              funnels.creator_funnel as any,
              funnels.creator_funnel.color
            )}
            {renderFunnel(
              funnels.builder_funnel as any,
              funnels.builder_funnel.color
            )}
            {renderFunnel(
              funnels.player_funnel as any,
              funnels.player_funnel.color
            )}
          </div>
        </div>

        {/* Section 3: Cross-Funnel Bridge */}
        <div className={styles.bridgeSection}>
          <h3 className={styles.bridgeTitle}>The Flywheel Close</h3>
          <div className={styles.bridgeFlow}>
            <span
              className={styles.bridgeFlowLabel}
              style={{ color: funnels.player_funnel.color }}
            >
              PLAYERS
            </span>
            <span className={styles.bridgeFlowArrow}>
              &mdash;[{' '}
              <AnimatedCounter
                value={bridge.conversion_rate_default * 100}
                format="number"
                suffix="%"
              />{' '}
              ]&rarr;
            </span>
            <span
              className={styles.bridgeFlowLabel}
              style={{ color: funnels.creator_funnel.color }}
            >
              CREATORS
            </span>
          </div>

          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--text-secondary)', margin: '0 0 var(--space-md)' }}>
            {bridge.conversion_label}
          </p>

          <div className={styles.bridgeBenchmarks}>
            <div className={styles.benchmarkItem}>
              <span className={styles.benchmarkValue} style={{ color: 'var(--muted)' }}>
                {bridge.industry_benchmark.fortnite}
              </span>
              <span className={styles.benchmarkLabel}>Fortnite</span>
            </div>
            <div className={styles.benchmarkItem}>
              <span className={styles.benchmarkValue} style={{ color: 'var(--muted)' }}>
                {bridge.industry_benchmark.roblox}
              </span>
              <span className={styles.benchmarkLabel}>Roblox</span>
            </div>
            <div className={styles.benchmarkItem}>
              <span
                className={styles.benchmarkValue}
                style={{ color: 'var(--color-voxl-gold)' }}
              >
                {bridge.industry_benchmark.voxl_target}
              </span>
              <span className={styles.benchmarkLabel}>VOXL Target</span>
            </div>
          </div>

          <span className={styles.bridgeHighlight}>40-60x improvement</span>

          <ModeGate show={['investor', 'builder']}>
            <p className={styles.bridgeExplanation}>{bridge.why_higher}</p>
          </ModeGate>
        </div>

        {/* Section 4: KPI Dashboard */}
        <div>
          <h2 className={styles.sectionTitle}>{data.kpi_dashboard.title}</h2>
          <div className={styles.kpiGrid}>
            {kpis.map((metric) => (
              <Card key={metric.id} className={styles.kpiCard} accentColor={metric.color}>
                <div className={styles.kpiHeader}>
                  <span
                    className={styles.kpiIcon}
                    style={{ background: metric.color }}
                  >
                    &#9679;
                  </span>
                  <span className={styles.kpiLabel}>{metric.label}</span>
                </div>

                <div className={styles.kpiValue}>
                  {metric.current_label || '--'}
                </div>

                <div className={styles.sparklineRow}>
                  <SparklineChart
                    values={[1, 1, 1, 1, 1, 1]}
                    width={80}
                    height={20}
                    color={metric.color}
                  />
                </div>

                <div className={styles.kpiTarget}>{kpiTargetLabel(metric)}</div>

                <div className={styles.kpiStatus}>
                  <span className={styles.kpiStatusBadge}>PRE-LAUNCH</span>
                </div>

                <ModeGate show={['investor', 'builder']}>
                  <div className={styles.kpiPhaseTargets}>
                    {metric.target_by_phase &&
                      Object.entries(metric.target_by_phase).map(([phase, info]: [string, any]) => (
                        <div key={phase} className={styles.kpiPhaseItem}>
                          <span>{phase.replace('_', ' ')}</span>
                          <span>
                            {typeof info.target === 'number'
                              ? info.unit === 'hours'
                                ? `< ${info.target}h`
                                : info.unit === 'minutes'
                                  ? `< ${info.target}min`
                                  : `${(info.target * 100).toFixed(0)}%`
                              : info.target}
                          </span>
                        </div>
                      ))}
                  </div>
                </ModeGate>
              </Card>
            ))}
          </div>
        </div>

        {/* Section 5: North Star by Phase */}
        <div>
          <h2 className={styles.sectionTitle}>{data.north_star_metrics.title}</h2>
          <div className={styles.northStarGrid}>
            {northStars.map((ns, i) => {
              const colors = ['var(--color-voxl-blue)', 'var(--color-confirmed)', '#9B59B6']
              return (
                <Card
                  key={i}
                  className={styles.northStarCard}
                  accentColor={colors[i]}
                >
                  <span className={styles.northStarPhase}>{ns.phase}</span>
                  <span className={styles.northStarMetric}>{ns.north_star}</span>
                  <span
                    className={styles.northStarTarget}
                    style={{ color: colors[i] }}
                  >
                    {ns.target}
                  </span>
                  <span className={styles.northStarRationale}>
                    &ldquo;{ns.rationale}&rdquo;
                  </span>
                  {i === 0 && <span className={styles.currentBadge}>CURRENT</span>}
                </Card>
              )
            })}
          </div>
        </div>

        {/* Section 7: Funnel Summary Table */}
        <div>
          <h2 className={styles.sectionTitle}>Funnel Summary</h2>
          <table className={styles.summaryTable}>
            <thead>
              <tr>
                <th>Persona</th>
                <th>Top of Funnel</th>
                <th>Retained</th>
                <th>Overall CVR</th>
                <th>Key Bottleneck</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <span
                    className={styles.personaDot}
                    style={{ background: funnels.creator_funnel.color }}
                  />
                  Creators
                </td>
                <td>{formatNumber(funnels.creator_funnel.stages[0].absolute_default)}/mo</td>
                <td>
                  {formatNumber(
                    funnels.creator_funnel.stages[funnels.creator_funnel.stages.length - 1]
                      .absolute_default
                  )}
                  /mo
                </td>
                <td>{funnels.creator_funnel.funnel_summary.overall_conversion}</td>
                <td style={{ color: 'var(--color-risk-medium)' }}>
                  Publish &rarr; Reuse (30%)
                </td>
              </tr>
              <tr>
                <td>
                  <span
                    className={styles.personaDot}
                    style={{ background: funnels.builder_funnel.color }}
                  />
                  Builders
                </td>
                <td>{formatNumber(funnels.builder_funnel.stages[0].absolute_default)}/mo</td>
                <td>
                  {formatNumber(
                    funnels.builder_funnel.stages[funnels.builder_funnel.stages.length - 1]
                      .absolute_default
                  )}
                  /mo
                </td>
                <td>{funnels.builder_funnel.funnel_summary.overall_conversion}</td>
                <td style={{ color: 'var(--color-risk-medium)' }}>
                  Fork &rarr; Publish (40%)
                </td>
              </tr>
              <tr>
                <td>
                  <span
                    className={styles.personaDot}
                    style={{ background: funnels.player_funnel.color }}
                  />
                  Players
                </td>
                <td>{formatNumber(funnels.player_funnel.stages[0].absolute_default)}/mo</td>
                <td>
                  {formatNumber(
                    funnels.player_funnel.stages[funnels.player_funnel.stages.length - 1]
                      .absolute_default
                  )}
                  /mo
                </td>
                <td>{funnels.player_funnel.funnel_summary.overall_conversion}</td>
                <td style={{ color: 'var(--color-risk-medium)' }}>
                  Join &rarr; D1 (29%)
                </td>
              </tr>
            </tbody>
          </table>

          <div className={styles.crossFunnelRow}>
            Cross-Funnel: {bridge.conversion_label} ({bridge.industry_benchmark.voxl_target})
          </div>
        </div>
      </div>
    </SlideLayout>
  )
}
