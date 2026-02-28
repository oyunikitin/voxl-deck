import { useState, useRef, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { SlideLayout } from '@/components/layout/SlideLayout'
import { Card } from '@/components/ui/Card'
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'
import { ExpandableSection } from '@/components/ui/ExpandableSection'
import { ModeGate } from '@/components/mode/ModeGate'
import { StaggerChildren } from '@/components/animation/StaggerChildren'
import { useMode } from '@/context/ModeContext'
import data from '../../data/slide_02_assets.json'
import styles from './Slide02Summary.module.css'
import { cn } from '@/utils/format'

const QUADRANT_COLORS = [
  'var(--color-voxl-blue)',
  '#00CC66',
  'var(--color-voxl-gold)',
  'var(--color-robot-teal)',
]

const QUADRANT_ICONS = ['🎮', '👥', '🏆', '📊']
const QUADRANT_LABELS = ['WHAT', 'WHO', 'WHY WE WIN', 'STATUS']
const TOTAL_SECONDS = 30
const SECONDS_PER_QUAD = 7.5
const CIRCUMFERENCE = 2 * Math.PI * 34

interface PhaseData {
  label: string
  color: string
  dau_target: string
  tam: string
  q_burn: string
  headcount: number
}

export function Slide02Summary() {
  const { isPresenter, isInvestor } = useMode()
  const navigate = useNavigate()

  const [seconds, setSeconds] = useState(TOTAL_SECONDS)
  const [running, setRunning] = useState(false)
  const [done, setDone] = useState(false)
  const [activeQuadrant, setActiveQuadrant] = useState<number | null>(null)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const q = data.quadrants

  // Timer logic
  const startTimer = useCallback(() => {
    if (running) return
    setRunning(true)
    setDone(false)
    setSeconds(TOTAL_SECONDS)
    setActiveQuadrant(0)
  }, [running])

  useEffect(() => {
    if (!running) return
    intervalRef.current = setInterval(() => {
      setSeconds((prev) => {
        const next = prev - 0.1
        if (next <= 0) {
          clearInterval(intervalRef.current!)
          setRunning(false)
          setDone(true)
          setActiveQuadrant(null)
          return 0
        }
        const elapsed = TOTAL_SECONDS - next
        const newQuad = Math.min(3, Math.floor(elapsed / SECONDS_PER_QUAD))
        setActiveQuadrant(newQuad)
        return next
      })
    }, 100)
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [running])

  // Keyboard handler
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault()
        startTimer()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [startTimer])

  const progress = 1 - seconds / TOTAL_SECONDS
  const dashOffset = CIRCUMFERENCE * (1 - progress)

  // Phase data from STATUS
  const phases: PhaseData[] = [
    {
      label: 'Seed',
      color: '#87CEEB',
      dau_target: q.STATUS.phased_growth.seed_2026.dau_target,
      tam: q.STATUS.phased_growth.seed_2026.tam,
      q_burn: q.STATUS.phased_growth.seed_2026.q_burn,
      headcount: q.STATUS.phased_growth.seed_2026.headcount,
    },
    {
      label: 'Wedge',
      color: '#00FF66',
      dau_target: q.STATUS.phased_growth.wedge_2026_2027.dau_target,
      tam: q.STATUS.phased_growth.wedge_2026_2027.tam,
      q_burn: q.STATUS.phased_growth.wedge_2026_2027.q_burn,
      headcount: q.STATUS.phased_growth.wedge_2026_2027.headcount,
    },
    {
      label: 'Expand',
      color: '#FFD700',
      dau_target: q.STATUS.phased_growth.expand_2028_plus.dau_target,
      tam: q.STATUS.phased_growth.expand_2028_plus.tam,
      q_burn: q.STATUS.phased_growth.expand_2028_plus.q_burn,
      headcount: q.STATUS.phased_growth.expand_2028_plus.headcount,
    },
  ]

  return (
    <SlideLayout>
      <div className={styles.wrapper}>
        {/* Timer section */}
        <div className={styles.timerSection}>
          <div className={styles.timerRing}>
            <svg className={styles.timerRingSvg} viewBox="0 0 72 72">
              <circle className={styles.timerTrack} cx="36" cy="36" r="34" />
              <circle
                className={styles.timerProgress}
                cx="36"
                cy="36"
                r="34"
                strokeDasharray={CIRCUMFERENCE}
                strokeDashoffset={dashOffset}
              />
            </svg>
            <span
              className={isPresenter ? styles.timerLabelLarge : styles.timerLabel}
              aria-live="polite"
            >
              {Math.ceil(seconds)}
            </span>
          </div>
          {!running && !done && (
            <div>
              <span className={styles.timerPrompt}>VOXL in 30 seconds</span>
              <button className={styles.startBtn} onClick={startTimer}>
                Start
              </button>
            </div>
          )}
        </div>

        {/* Four quadrant layout */}
        <StaggerChildren staggerMs={150} className={styles.quadrants}>
          {/* Q1: WHAT */}
          <Card
            accentColor={QUADRANT_COLORS[0]}
            className={cn(
              styles.quadrant,
              activeQuadrant !== null && activeQuadrant !== 0 && styles.quadrantDimmed,
              activeQuadrant === 0 && styles.quadrantActive
            )}
            hoverable
          >
            <div className={styles.quadrantHeader} role="region" aria-label="WHAT quadrant">
              <span className={styles.quadrantIcon}>{QUADRANT_ICONS[0]}</span>
              <span className={styles.quadrantLabel}>{QUADRANT_LABELS[0]}</span>
            </div>
            <p className={styles.quadrantOneLiner}>{q.WHAT.pitch_deck_line}</p>
            <ModeGate show={['investor', 'builder']}>
              <ExpandableSection title="Key pillars" defaultOpen={isInvestor}>
                <ul className={styles.bulletList}>
                  <li className={styles.bulletItem}>UGC game creation from composable "Vox Box" primitives</li>
                  <li className={styles.bulletItem}>Asset graph marketplace (Sui) -- every object tradeable</li>
                  <li className={styles.bulletItem}>AI companion "Boxy" generates voxel blueprints</li>
                  <li className={styles.bulletItem}>Live: Boxy Builder Mobile, voxl.online, VR Demo APK</li>
                </ul>
              </ExpandableSection>
              <ExpandableSection title="Technical details">
                <ul className={styles.bulletList}>
                  {q.WHAT.core_components.map((item, i) => (
                    <li key={i} className={styles.bulletItem}>{item}</li>
                  ))}
                </ul>
                <p style={{ fontSize: '0.8rem', color: 'var(--muted)', marginTop: 'var(--space-sm)' }}>
                  Differentiator: {q.WHAT.key_differentiator}
                </p>
              </ExpandableSection>
            </ModeGate>
          </Card>

          {/* Q2: WHO */}
          <Card
            accentColor={QUADRANT_COLORS[1]}
            className={cn(
              styles.quadrant,
              activeQuadrant !== null && activeQuadrant !== 1 && styles.quadrantDimmed,
              activeQuadrant === 1 && styles.quadrantActive
            )}
            hoverable
          >
            <div className={styles.quadrantHeader} role="region" aria-label="WHO quadrant">
              <span className={styles.quadrantIcon}>{QUADRANT_ICONS[1]}</span>
              <span className={styles.quadrantLabel}>{QUADRANT_LABELS[1]}</span>
            </div>
            <ul className={styles.bulletList}>
              {q.WHO.primary_audiences.slice(0, 2).map((aud) => (
                <li key={aud.segment} className={styles.bulletItem}>
                  <strong>{aud.segment}</strong>
                </li>
              ))}
            </ul>
            <ModeGate show={['investor', 'builder']}>
              <ExpandableSection title="Audience details" defaultOpen={isInvestor}>
                <ul className={styles.bulletList}>
                  {q.WHO.primary_audiences.map((aud) => (
                    <li key={aud.segment} className={styles.bulletItem}>
                      <strong>{aud.segment}</strong> -- {aud.value_prop}
                    </li>
                  ))}
                  <li className={styles.bulletItem}>
                    Mascots: {q.WHO.mascot.split(' — ')[0]} &amp; {q.WHO.ai_companion.split(' — ')[0]}
                  </li>
                </ul>
              </ExpandableSection>
              <ExpandableSection title="Competitive note">
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  {q.WHO.competitive_positioning}
                </p>
              </ExpandableSection>
            </ModeGate>
          </Card>

          {/* Q3: WHY WE WIN */}
          <Card
            accentColor={QUADRANT_COLORS[2]}
            className={cn(
              styles.quadrant,
              activeQuadrant !== null && activeQuadrant !== 2 && styles.quadrantDimmed,
              activeQuadrant === 2 && styles.quadrantActive
            )}
            hoverable
          >
            <div className={styles.quadrantHeader} role="region" aria-label="WHY WE WIN quadrant">
              <span className={styles.quadrantIcon}>{QUADRANT_ICONS[2]}</span>
              <span className={styles.quadrantLabel}>{QUADRANT_LABELS[2]}</span>
            </div>
            <p className={styles.quadrantOneLiner}>{q.WHY_WE_WIN.thesis}</p>
            <ul className={styles.bulletList}>
              {q.WHY_WE_WIN.moats.slice(0, 2).map((moat, i) => (
                <li key={i} className={styles.bulletItem}>{moat}</li>
              ))}
            </ul>
            <ModeGate show={['investor', 'builder']}>
              <ExpandableSection title="All moats & strategy" defaultOpen={isInvestor}>
                <ul className={styles.bulletList}>
                  {q.WHY_WE_WIN.moats.slice(2).map((moat, i) => (
                    <li key={i} className={styles.bulletItem}>{moat}</li>
                  ))}
                </ul>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  {q.WHY_WE_WIN.creator_density_insight}
                </p>
                <p style={{ fontSize: '0.8rem', color: 'var(--muted)', marginTop: 'var(--space-xs)' }}>
                  Wedge: {q.WHY_WE_WIN.wedge_strategy}
                </p>
                <p style={{ fontSize: '0.8rem', color: 'var(--muted)', marginTop: 'var(--space-xs)' }}>
                  Exploring: {q.WHY_WE_WIN.partnerships_exploring.join(', ')}
                </p>
              </ExpandableSection>
            </ModeGate>
          </Card>

          {/* Q4: STATUS */}
          <Card
            accentColor={QUADRANT_COLORS[3]}
            className={cn(
              styles.quadrant,
              activeQuadrant !== null && activeQuadrant !== 3 && styles.quadrantDimmed,
              activeQuadrant === 3 && styles.quadrantActive
            )}
            hoverable
          >
            <div className={styles.quadrantHeader} role="region" aria-label="STATUS quadrant">
              <span className={styles.quadrantIcon}>{QUADRANT_ICONS[3]}</span>
              <span className={styles.quadrantLabel}>{QUADRANT_LABELS[3]}</span>
            </div>

            <div className={styles.raiseBadge}>
              Raising {q.STATUS.raise}
            </div>

            <p className={styles.quadrantOneLiner}>
              Seed &rarr; Wedge &rarr; Expand &bull; 3 revenue streams
            </p>

            <ModeGate show={['investor', 'builder']}>
              <ExpandableSection title="Phased growth plan" defaultOpen={isInvestor}>
                <div className={styles.phases}>
                  <div className={styles.phaseRow}>
                    <span className={styles.phaseMetricHeader}>Phase</span>
                    <span className={styles.phaseMetricHeader}>DAU</span>
                    <span className={styles.phaseMetricHeader}>TAM</span>
                    <span className={styles.phaseMetricHeader}>Burn/Q</span>
                    <span className={styles.phaseMetricHeader}>Team</span>
                  </div>
                  {phases.map((phase) => (
                    <div
                      key={phase.label}
                      className={styles.phaseRow}
                      style={{ borderLeft: `3px solid ${phase.color}` }}
                    >
                      <span className={styles.phaseLabel}>{phase.label}</span>
                      <span className={styles.phaseMetric}>{phase.dau_target}</span>
                      <span className={styles.phaseMetric}>{phase.tam}</span>
                      <span className={styles.phaseMetric}>{phase.q_burn}</span>
                      <span className={styles.phaseMetric}>
                        <AnimatedCounter value={phase.headcount} duration={1200} />
                      </span>
                    </div>
                  ))}
                </div>
              </ExpandableSection>
              <ExpandableSection title="Revenue model">
                <ul className={styles.bulletList}>
                  <li className={styles.bulletItem}>30% P2P take rate + D2P cosmetics + AI Gen ($4.99/mo)</li>
                  <li className={styles.bulletItem}>UGC market: ~$6B &rarr; ~$44B by 2032 (30% CAGR)</li>
                  <li className={styles.bulletItem}>VR cosmetics ~$400M addressable</li>
                </ul>
              </ExpandableSection>
            </ModeGate>
          </Card>
        </StaggerChildren>

        {/* Next button */}
        <button
          className={done ? styles.nextBtnPulse : styles.nextBtn}
          onClick={() => navigate('/hook')}
        >
          Next &rarr;
        </button>
      </div>
    </SlideLayout>
  )
}
