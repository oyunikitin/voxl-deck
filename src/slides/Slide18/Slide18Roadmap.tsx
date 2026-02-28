import { SlideLayout } from '@/components/layout/SlideLayout'
import { Card } from '@/components/ui/Card'
import { ModeGate } from '@/components/mode/ModeGate'
import { GanttTimeline } from '@/components/viz/diagrams/GanttTimeline'
import { cn } from '@/utils/format'
import data from '@/data/slide_18_roadmap_data.json'
import styles from './Slide18Roadmap.module.css'

function statusClass(status: string): string {
  switch (status) {
    case 'READY_TO_SHIP':
    case 'READY':
    case 'CONFIRMED':
    case 'BUILT':
      return styles.statusReady
    case 'PLANNED':
      return styles.statusPlanned
    default:
      return styles.statusPlanned
  }
}

function riskClass(likelihood: string): string {
  switch (likelihood) {
    case 'HIGH':
      return styles.riskHigh
    case 'MEDIUM':
      return styles.riskMedium
    case 'LOW':
      return styles.riskLow
    default:
      return styles.riskMedium
  }
}

export function Slide18Roadmap() {
  const {
    hero,
    timeline_config,
    already_built,
    phases,
    investor_takeaways,
  } = data

  // Build GanttTimeline phases
  const ganttPhases = phases.map((phase) => ({
    label: phase.label,
    startMonth: phase.month_start + 1,
    endMonth: phase.month_end,
    color: phase.color,
    milestones: [
      {
        month: phase.kpi_gate.gate_month,
        label: phase.kpi_gate.gate_name,
      },
    ],
  }))

  return (
    <SlideLayout>
      {/* Hero */}
      <header className={styles.hero}>
        <h1 className={styles.headline}>{hero.headline}</h1>
        <p className={styles.sub}>{hero.sub}</p>
      </header>

      {/* You Are Here */}
      <div className={styles.youAreHere}>
        <div className={styles.pulseMarker} />
        <span className={styles.youAreHereLabel}>{timeline_config.current_position_label}</span>
        <span className={styles.youAreHereNote}>{timeline_config.current_position_note}</span>
      </div>

      {/* Already Built Section */}
      <section className={styles.builtSection}>
        <h2 className={styles.sectionTitle}>{already_built.title}</h2>
        <p className={styles.sectionSub}>{already_built.description}</p>
        <div className={styles.builtGrid}>
          {already_built.items.map((item) => (
            <Card key={item.id}>
              <div className={styles.builtItem}>
                <span className={styles.builtCheck}>&#10003;</span>
                <div>
                  <p className={styles.builtLabel}>{item.label}</p>
                  <p className={styles.builtStatus}>{item.status.replace(/_/g, ' ')}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Gantt Timeline */}
      <section className={styles.ganttSection}>
        <h2 className={styles.sectionTitle}>18-Month Timeline</h2>
        <GanttTimeline
          phases={ganttPhases}
          totalMonths={timeline_config.total_months}
          currentMonth={undefined}
        />
      </section>

      {/* Phase Details */}
      {phases.map((phase) => (
        <section key={phase.id} className={styles.phaseSection}>
          <div className={styles.phaseHeader}>
            <span className={styles.phaseNumber} style={{ color: phase.color }}>
              {phase.number}
            </span>
            <div className={styles.phaseInfo}>
              <h2 className={styles.phaseLabel}>{phase.label}</h2>
              <p className={styles.phaseSubtitle}>{phase.subtitle}</p>
            </div>
            <span className={styles.phaseDateRange}>
              {phase.date_start} - {phase.date_end}
            </span>
          </div>

          <p className={styles.phaseThesis}>{phase.thesis}</p>

          {/* Deliverables */}
          <div className={styles.deliverableGrid}>
            {phase.deliverables.map((d) => {
              const monthLabel = 'month' in d && d.month != null
                ? `M${d.month}`
                : 'month_range' in d
                  ? `M${(d as { month_range: number[] }).month_range[0]}-${(d as { month_range: number[] }).month_range[1]}`
                  : ''
              return (
              <Card key={d.id}>
                <div className={styles.deliverable}>
                  <span className={styles.deliverableMonth}>{monthLabel}</span>
                  <div>
                    <p className={styles.deliverableLabel}>
                      {d.label}
                      <span className={cn(styles.deliverableStatus, statusClass(d.status))}>
                        {d.status.replace(/_/g, ' ')}
                      </span>
                    </p>
                    <p className={styles.deliverableDesc}>{d.description}</p>
                  </div>
                </div>
              </Card>
              )
            })}
          </div>

          {/* KPI Gate */}
          <Card className={styles.gateCard}>
            <h3 className={styles.gateName}>{phase.kpi_gate.gate_name}</h3>
            <p className={styles.gateDesc}>{phase.kpi_gate.description}</p>
            <div className={styles.gateMetrics}>
              {phase.kpi_gate.metrics.map((metric) => (
                <div key={metric.id} className={styles.metricItem}>
                  <p className={styles.metricLabel}>{metric.label}</p>
                  <p className={styles.metricTarget}>
                    {typeof metric.target === 'boolean'
                      ? metric.target ? 'Yes' : 'No'
                      : typeof metric.target === 'number'
                        ? metric.target.toLocaleString()
                        : metric.target}
                  </p>
                  <span className={styles.metricUnit}>{metric.unit}</span>
                </div>
              ))}
            </div>
            <p className={styles.passCriteria}>{phase.kpi_gate.pass_criteria}</p>
            <p className={styles.failAction}>{phase.kpi_gate.fail_action}</p>
          </Card>

          {/* Team (investor/builder) */}
          <ModeGate show={['investor', 'builder']}>
            <div className={styles.teamRow}>
              <div className={styles.teamStat}>
                <p className={styles.teamVal}>{phase.team.size}</p>
                <p className={styles.teamLabel}>Team Size</p>
              </div>
              <div className={styles.teamStat}>
                <p className={styles.teamVal}>{phase.team.quarterly_burn}</p>
                <p className={styles.teamLabel}>Quarterly Burn</p>
              </div>
              <div className={styles.teamStat}>
                <p className={styles.teamVal}>{phase.team.total_burn}</p>
                <p className={styles.teamLabel}>Total Phase Burn</p>
              </div>
            </div>
          </ModeGate>

          {/* Risks (investor/builder) */}
          <ModeGate show={['investor', 'builder']}>
            <div className={styles.riskGrid}>
              {phase.risks.map((risk, ri) => (
                <div key={ri} className={styles.riskItem}>
                  <span className={cn(styles.riskBadge, riskClass(risk.likelihood))}>
                    {risk.likelihood}
                  </span>
                  <div>
                    <p className={styles.riskText}>
                      <strong>{risk.risk}</strong> -- {risk.mitigation}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </ModeGate>
        </section>
      ))}

      {/* Investor Takeaways */}
      <section>
        <h2 className={styles.sectionTitle}>Investor Takeaways</h2>
        <div className={styles.takeaways}>
          {investor_takeaways.map((t, i) => (
            <div key={i} className={styles.takeaway}>
              <span className={styles.takeawayBullet}>&#9654;</span>
              <span className={styles.takeawayText}>{t}</span>
            </div>
          ))}
        </div>
      </section>
    </SlideLayout>
  )
}
