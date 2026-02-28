import { useState } from 'react'
import { SlideLayout } from '@/components/layout/SlideLayout'
import { Card } from '@/components/ui/Card'
import { ModeGate } from '@/components/mode/ModeGate'
import { DominoCascade } from '@/components/viz/diagrams/DominoCascade'
import data from '@/data/slide_19_gtm_data.json'
import styles from './Slide19Gtm.module.css'
import { cn } from '@/utils/format'

export function Slide19Gtm() {
  const [selectedWedge, setSelectedWedge] = useState(
    data.beachhead_selector.wedges.findIndex((w) => w.chosen) ?? 0
  )
  const [openQa, setOpenQa] = useState<number | null>(0)

  const activeWedge = data.beachhead_selector.wedges[selectedWedge]
  const strategy = activeWedge.strategy_card

  const dominoItems = data.gtm_sequence.stages.map((stage) => ({
    label: stage.label,
    description: stage.what_happens,
    color: stage.color,
    metric: `${stage.key_metric}: ${stage.target}`,
  }))

  const densityBenchmarks = data.gtm_sequence.flywheel_close.current_industry_benchmarks

  const probColor = (prob: string) => {
    if (prob === 'Low') return 'var(--color-confirmed)'
    if (prob === 'Medium') return 'var(--color-risk-medium)'
    return 'var(--color-voxl-gold)'
  }

  const typeColor = (type: string) => {
    if (type === 'Owned') return 'var(--color-confirmed)'
    if (type === 'Partner') return 'var(--color-voxl-blue)'
    return 'var(--color-voxl-gold)'
  }

  return (
    <SlideLayout>
      <div className={styles.slide}>
        {/* Section 1: Hero */}
        <div className={styles.hero}>
          <h1 className={styles.headline}>{data.hero.headline}</h1>
          <p className={styles.sub}>{data.hero.sub}</p>
        </div>

        {/* Section 2: Beachhead Selector */}
        <div>
          <h2 className={styles.sectionTitle}>{data.beachhead_selector.title}</h2>
          <div className={styles.wedgeGrid}>
            {data.beachhead_selector.wedges.map((wedge, i) => (
              <Card
                key={wedge.id}
                accentColor={wedge.color}
                className={cn(
                  styles.wedgeCard,
                  wedge.chosen ? styles.wedgeCardChosen : styles.wedgeCardUnchosen
                )}
                onClick={() => setSelectedWedge(i)}
                hoverable
              >
                <h3 className={styles.wedgeLabel}>{wedge.label}</h3>
                <p className={styles.wedgeTagline}>{wedge.tagline}</p>
                {wedge.chosen && <span className={styles.chosenBadge}>CHOSEN</span>}
                {!wedge.chosen && 'why_not_chosen' in wedge && (
                  <p className={styles.whyNot}>
                    {(wedge as any).why_not_chosen}
                  </p>
                )}
              </Card>
            ))}
          </div>
        </div>

        {/* Section 3: Domino Sequence */}
        <div className={styles.dominoSection}>
          <h2 className={styles.sectionTitle}>{data.gtm_sequence.title}</h2>
          <p className={styles.sub} style={{ textAlign: 'left', maxWidth: 'none' }}>
            {data.gtm_sequence.description}
          </p>
          <DominoCascade items={dominoItems} />

          <div className={styles.flywheelClose}>
            <p className={styles.flywheelCloseLabel}>
              {data.gtm_sequence.flywheel_close.description}
            </p>
            <div className={styles.densityGrid}>
              <div className={styles.densityItem}>
                <span className={styles.densityValue} style={{ color: 'var(--muted)' }}>
                  {densityBenchmarks.fortnite}
                </span>
                <span className={styles.densityLabel}>Fortnite</span>
              </div>
              <div className={styles.densityItem}>
                <span className={styles.densityValue} style={{ color: 'var(--muted)' }}>
                  {densityBenchmarks.roblox}
                </span>
                <span className={styles.densityLabel}>Roblox</span>
              </div>
              <div className={styles.densityItem}>
                <span className={styles.densityValue} style={{ color: 'var(--color-voxl-gold)' }}>
                  {densityBenchmarks.voxl_target}
                </span>
                <span className={styles.densityLabel}>VOXL Target</span>
              </div>
            </div>
          </div>
        </div>

        {/* Section 4: Strategy Card */}
        {strategy && (
          <div className={styles.strategySection}>
            <h2 className={styles.strategyTitle}>Strategy: {activeWedge.label}</h2>

            <div className={styles.strategyGrid}>
              {/* Target Persona */}
              <Card className={cn(styles.personaCard)} accentColor={activeWedge.color}>
                <h4 className={styles.subCardTitle}>Target Persona</h4>
                <p className={styles.personaTitle}>{strategy.target_persona.label}</p>
                <p className={styles.personaDesc}>{strategy.target_persona.description}</p>
                <p className={styles.personaDesc}>
                  Addressable: {strategy.target_persona.size_estimate}
                </p>
                {strategy.target_persona.key_insight && (
                  <p className={styles.personaInsight}>{strategy.target_persona.key_insight}</p>
                )}
              </Card>

              {/* Acquisition Channels */}
              <Card>
                <h4 className={styles.subCardTitle}>Acquisition Channels</h4>
                <ul className={styles.channelList}>
                  {strategy.acquisition_channels.map((ch, i) => (
                    <li key={i} className={styles.channelItem}>
                      <div className={styles.channelName}>{ch.channel}</div>
                      <div className={styles.channelTactic}>{ch.tactic}</div>
                      <div className={styles.channelCost}>Cost: {ch.cost}</div>
                    </li>
                  ))}
                </ul>
              </Card>

              {/* Activation */}
              <Card>
                <h4 className={styles.subCardTitle}>Activation</h4>
                <p className={styles.activationMetric}>
                  {strategy.activation_metric.primary}
                </p>
                <p className={styles.activationTime}>
                  {strategy.activation_metric.time_to_activate}
                </p>
                {strategy.activation_metric.why_this_metric && (
                  <p className={styles.personaDesc} style={{ marginTop: 'var(--space-sm)' }}>
                    {strategy.activation_metric.why_this_metric}
                  </p>
                )}
              </Card>

              {/* Retention */}
              <Card>
                <h4 className={styles.subCardTitle}>Retention Hooks</h4>
                <ul className={styles.retentionList}>
                  {strategy.retention_hooks.map((hook, i) => (
                    <li key={i} className={styles.retentionItem}>
                      <strong>{hook.hook}</strong> &mdash; {hook.mechanism}
                    </li>
                  ))}
                </ul>
              </Card>

              {/* Monetization */}
              {strategy.monetization_path && (
                <Card style={{ gridColumn: '1 / -1' }}>
                  <h4 className={styles.subCardTitle}>Monetization</h4>
                  <div className={styles.monetizationGrid}>
                    <div className={styles.monColumn}>
                      <h5>Creator Earns</h5>
                      {strategy.monetization_path.creator_revenue.map((r, i) => (
                        <p key={i} className={styles.monItem}>
                          {r.stream}
                          {'share' in r ? ` (${r.share})` : ''}: {r.description}
                        </p>
                      ))}
                    </div>
                    {'voxl_revenue' in strategy.monetization_path &&
                      strategy.monetization_path.voxl_revenue && (
                        <div className={styles.monColumn}>
                          <h5>VOXL Earns</h5>
                          {(strategy.monetization_path as any).voxl_revenue.map(
                            (r: any, i: number) => (
                              <p key={i} className={styles.monItem}>
                                {r.stream}: {r.amount}
                              </p>
                            )
                          )}
                        </div>
                      )}
                  </div>
                </Card>
              )}
            </div>
          </div>
        )}

        {/* Section 5: Why This Order */}
        <ModeGate hide="presenter">
          <div className={styles.whySection}>
            <h2 className={styles.sectionTitle}>{data.why_this_order.title}</h2>
            <div className={styles.qaList}>
              {data.why_this_order.sections.map((section, i) => (
                <div key={i} className={styles.qaItem}>
                  <button
                    className={styles.qaQuestion}
                    onClick={() => setOpenQa(openQa === i ? null : i)}
                  >
                    <span
                      className={cn(styles.qaArrow, openQa === i && styles.qaArrowOpen)}
                    >
                      &#9654;
                    </span>
                    {section.question}
                  </button>
                  {openQa === i && (
                    <div className={styles.qaAnswer}>{section.answer}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </ModeGate>

        {/* Section 6: Channel Mix Table */}
        <ModeGate hide="presenter">
          <div className={styles.channelTable}>
            <h2 className={styles.sectionTitle}>{data.channel_mix.title}</h2>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Channel</th>
                  <th>Type</th>
                  <th>Cost</th>
                  <th>Role</th>
                  <th>Phase</th>
                </tr>
              </thead>
              <tbody>
                {data.channel_mix.channels.map((ch, i) => (
                  <tr key={i}>
                    <td>{ch.channel}</td>
                    <td>
                      <span
                        className={styles.typeBadge}
                        style={{ background: typeColor(ch.type) }}
                      >
                        {ch.type}
                      </span>
                    </td>
                    <td>{ch.cost}</td>
                    <td>{ch.role}</td>
                    <td>{ch.phase}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ModeGate>

        {/* Section 7: Cold Start Risks */}
        <div className={styles.risksSection}>
          <h2 className={styles.sectionTitle}>{data.cold_start_risks.title}</h2>
          <div className={styles.risksGrid}>
            {data.cold_start_risks.risks.map((risk, i) => (
              <Card key={i} className={styles.riskCard}>
                <span
                  className={styles.riskProbability}
                  style={{ background: probColor(risk.probability) }}
                >
                  {risk.probability}
                </span>
                <h4 className={styles.riskTitle}>{risk.risk}</h4>
                <div className={styles.riskLabel}>Mitigation</div>
                <p className={styles.riskText}>{risk.mitigation}</p>
                <div className={styles.riskLabel}>Fallback</div>
                <p className={styles.riskText}>{risk.fallback}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </SlideLayout>
  )
}
