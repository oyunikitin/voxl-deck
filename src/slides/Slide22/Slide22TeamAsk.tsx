import { useState } from 'react'
import { SlideLayout } from '@/components/layout/SlideLayout'
import { Card } from '@/components/ui/Card'
import { ModeGate } from '@/components/mode/ModeGate'
import { ExpandableSection } from '@/components/ui/ExpandableSection'
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'
import { BoxyAvatar } from '@/components/ui/BoxyAvatar'
import { DonutChart } from '@/components/viz/charts/DonutChart'
import data from '@/data/slide_22_team_ask_data.json'
import styles from './Slide22TeamAsk.module.css'

export function Slide22TeamAsk() {
  const [expandedArea, setExpandedArea] = useState<string | null>(null)

  const team = data.team
  const ask = data.the_ask
  const funds = data.use_of_funds
  const cta = data.cta
  const milestones = ask.milestones_to_series_a
  const phases = team.team_scaling_timeline.phases

  const totalHeadcount = team.expand_headcount
  const seedPct = (phases[0].headcount / totalHeadcount) * 100
  const wedgePct = ((phases[1].headcount - phases[0].headcount) / totalHeadcount) * 100
  const expandPct =
    ((phases[2].headcount - phases[1].headcount) / totalHeadcount) * 100

  const donutSegments = funds.donut_chart_data.segments.map((s) => ({
    label: s.label,
    value: s.value,
    color: s.color,
  }))

  const phaseColors = ['var(--color-voxl-blue)', 'var(--color-confirmed)', 'var(--color-voxl-gold)']

  const phaseColor = (phase: string) => {
    if (phase.includes('Seed')) return 'var(--color-voxl-blue)'
    if (phase.includes('Wedge')) return 'var(--color-confirmed)'
    return 'var(--color-voxl-gold)'
  }

  return (
    <SlideLayout>
      <div className={styles.slide}>
        {/* Section 1: Hero Banner */}
        <div className={styles.heroBanner}>
          <h1 className={styles.heroHeadline}>{data.hero.headline}</h1>
          <p className={styles.heroSub}>{data.hero.sub}</p>
        </div>

        {/* Section 2: Team Overview + Functional Areas */}
        <div>
          <h2 className={styles.sectionTitle}>Team Scaling</h2>

          {/* Headcount Bar */}
          <div className={styles.headcountBar}>
            <div
              className={styles.headcountSegment}
              style={{ width: `${seedPct}%`, background: 'var(--color-voxl-blue)' }}
            >
              {phases[0].headcount}
            </div>
            <div
              className={styles.headcountSegment}
              style={{ width: `${wedgePct}%`, background: 'var(--color-confirmed)' }}
            >
              +{phases[1].headcount - phases[0].headcount}
            </div>
            <div
              className={styles.headcountSegment}
              style={{ width: `${expandPct}%`, background: 'var(--color-voxl-gold)' }}
            >
              +{phases[2].headcount - phases[1].headcount}
            </div>
          </div>

          <div className={styles.headcountLabels}>
            {phases.map((p, i) => (
              <div key={i} className={styles.headcountPhase}>
                <span className={styles.headcountPhaseName}>{p.phase}</span>
                <span className={styles.headcountPhaseCount}>{p.headcount}</span>
              </div>
            ))}
          </div>

          {/* Functional Area Cards */}
          <ModeGate show={['investor', 'builder']}>
            <ExpandableSection title={`Team areas (${team.functional_areas.length} functions)`}>
              <div className={styles.areaGrid}>
                {team.functional_areas.map((area) => (
                  <Card
                    key={area.id}
                    className={styles.areaCard}
                    accentColor={area.color}
                    hoverable
                    onClick={() =>
                      setExpandedArea(expandedArea === area.id ? null : area.id)
                    }
                  >
                    <div className={styles.areaHeader}>
                      <span className={styles.areaLabel}>{area.label}</span>
                      <span
                        className={styles.areaHeadcount}
                        style={{ background: area.color }}
                      >
                        {area.seed_headcount} &rarr; {area.total_by_expand}
                      </span>
                    </div>
                    <p className={styles.areaDesc}>{area.description}</p>

                    {/* Expanded Team Members */}
                    {expandedArea === area.id && (
                      <div className={styles.teamMemberGrid}>
                        {area.roles.map((role, i) => (
                          <Card key={i} className={styles.memberCard}>
                            <BoxyAvatar size={36} name={role.title} />
                            <div className={styles.memberInfo}>
                              <p className={styles.memberTitle}>{role.title}</p>
                              <span
                                className={styles.memberPhase}
                                style={{ background: phaseColor(role.phase) }}
                              >
                                {role.phase}
                              </span>
                              <span className={styles.memberSalary}>
                                {role.salary_range}
                              </span>
                            </div>
                          </Card>
                        ))}
                      </div>
                    )}
                  </Card>
                ))}
              </div>
            </ExpandableSection>
          </ModeGate>
        </div>

        {/* Section 4: The Ask */}
        <div className={styles.askSection}>
          <h2 className={styles.askAmount}>
            <AnimatedCounter value={10} prefix="$" suffix="M" />
          </h2>
          <p className={styles.askLabel}>Seed Round</p>
          <ModeGate show={['investor', 'builder']}>
            <ExpandableSection title="Runway breakdown">
              <p className={styles.askSub}>{ask.sub}</p>
              <div className={styles.runwayBar}>
                <div className={styles.runwayTrack}>
                  <div
                    className={styles.runwaySegment}
                    style={{
                      width: `${(ask.runway_calculation.seed_phase_burn / ask.amount) * 100}%`,
                      background: 'var(--color-voxl-blue)',
                    }}
                  >
                    $550K
                  </div>
                  <div
                    className={styles.runwaySegment}
                    style={{
                      width: `${(ask.runway_calculation.wedge_phase_burn / ask.amount) * 100}%`,
                      background: 'var(--color-confirmed)',
                    }}
                  >
                    $2.6M
                  </div>
                  <div
                    className={styles.runwaySegment}
                    style={{
                      width: `${(ask.runway_calculation.expand_entry_burn / ask.amount) * 100}%`,
                      background: 'var(--color-voxl-gold)',
                    }}
                  >
                    $5.4M
                  </div>
                  <div
                    className={`${styles.runwaySegment} ${styles.runwayBuffer}`}
                    style={{
                      width: `${(ask.runway_calculation.remaining_buffer / ask.amount) * 100}%`,
                    }}
                  >
                    Buffer
                  </div>
                </div>
                <div className={styles.runwayLabels}>
                  <div className={styles.runwayPhaseLabel}>
                    <span className={styles.runwayPhaseName}>Seed</span>
                    <span className={styles.runwayPhaseBurn}>$550K</span>
                  </div>
                  <div className={styles.runwayPhaseLabel}>
                    <span className={styles.runwayPhaseName}>Wedge</span>
                    <span className={styles.runwayPhaseBurn}>$2.6M</span>
                  </div>
                  <div className={styles.runwayPhaseLabel}>
                    <span className={styles.runwayPhaseName}>Expand</span>
                    <span className={styles.runwayPhaseBurn}>$5.4M</span>
                  </div>
                  <div className={styles.runwayPhaseLabel}>
                    <span className={styles.runwayPhaseName}>Buffer</span>
                    <span className={styles.runwayPhaseBurn}>$1.45M</span>
                  </div>
                </div>
              </div>
            </ExpandableSection>
          </ModeGate>
        </div>

        {/* Section 5: Use of Funds */}
        <div>
          <h2 className={styles.sectionTitle}>Use of Funds</h2>
          <div className={styles.fundsSection}>
            <div className={styles.donutWrapper}>
              <DonutChart segments={donutSegments} size={280} innerRadius={70} />
              <div className={styles.donutCenter}>
                <span className={styles.donutCenterAmount}>
                  {funds.donut_chart_data.center_label}
                </span>
                <span className={styles.donutCenterLabel}>
                  {funds.donut_chart_data.center_sub}
                </span>
              </div>
            </div>

            <ModeGate show={['investor', 'builder']}>
              <div className={styles.bucketCards}>
                {funds.buckets.map((bucket) => (
                  <Card
                    key={bucket.id}
                    className={styles.bucketCard}
                    accentColor={bucket.color}
                  >
                    <div className={styles.bucketHeader}>
                      <span className={styles.bucketLabel}>{bucket.label}</span>
                      <span
                        className={styles.bucketPill}
                        style={{ background: bucket.color }}
                      >
                        {bucket.percentage}%
                      </span>
                    </div>
                    <div className={styles.bucketAmount}>
                      ${(bucket.amount / 1_000_000).toFixed(1)}M
                    </div>
                    <ExpandableSection title="Deliverables">
                      <ul className={styles.bucketDeliverables}>
                        {bucket.key_deliverables.map((d, i) => (
                          <li key={i} className={styles.bucketDeliverable}>
                            {d}
                          </li>
                        ))}
                      </ul>
                    </ExpandableSection>
                  </Card>
                ))}
              </div>
            </ModeGate>
          </div>
        </div>

        {/* Section 6: Milestones to Series A */}
        <ModeGate show={['investor', 'builder']}>
          <div className={styles.milestonesSection}>
            <ExpandableSection title="Milestones to Series A">
              <div className={styles.milestoneLine}>
                {milestones.map((ms, i) => (
                  <div key={i} className={styles.milestoneNode}>
                    <div
                      className={styles.milestoneCircle}
                      style={{ borderColor: phaseColors[i] }}
                    />
                    <span
                      className={styles.milestonePhaseBadge}
                      style={{ background: phaseColors[i] }}
                    >
                      {ms.phase}
                    </span>
                    <h4 className={styles.milestoneTitle}>{ms.milestone}</h4>
                    <span className={styles.milestoneTimeline}>{ms.timeline}</span>
                    <p style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.75rem',
                      color: 'var(--text-secondary)',
                      margin: 'var(--space-xs) 0 0',
                      lineHeight: 1.4,
                    }}>
                      {ms.description}
                    </p>
                  </div>
                ))}
              </div>
            </ExpandableSection>
          </div>
        </ModeGate>

        {/* Section 7: CTA */}
        <div className={styles.ctaSection}>
          <h2 className={styles.ctaHeadline}>{cta.headline}</h2>
          <p className={styles.ctaSub}>{cta.sub}</p>

          <ModeGate show={['investor', 'builder']}>
            <div className={styles.closingStats}>
              {cta.closing_stats.map((stat, i) => (
                <Card key={i} className={styles.statPill}>
                  <span className={styles.statValue}>{stat.stat}</span>
                  <span className={styles.statLabel}>{stat.label}</span>
                </Card>
              ))}
            </div>
          </ModeGate>
        </div>
      </div>
    </SlideLayout>
  )
}
