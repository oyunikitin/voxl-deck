import { SlideLayout } from '@/components/layout/SlideLayout'
import { Card } from '@/components/ui/Card'
import { ExpandableSection } from '@/components/ui/ExpandableSection'
import { ModeGate } from '@/components/mode/ModeGate'
import { VennDiagram } from '@/components/viz/diagrams/VennDiagram'
import { FadeSlideIn } from '@/components/animation/FadeSlideIn'
import { StaggerChildren } from '@/components/animation/StaggerChildren'
import data from '@/data/slide_12_market_map_data.json'
import styles from './Slide12MarketMap.module.css'

const SEGMENT_COLORS: Record<string, string> = {
  ugc_worlds: '#FFD700',
  digital_goods: '#008CFF',
  creator_monetization: '#7FDFDF',
  modding_servers: '#FF6B35',
}

// Venn circle positions for the 4-circle layout (in a 560x560 SVG space)
const VENN_CIRCLES = [
  { id: 'ugc_worlds', label: 'UGC Worlds', color: SEGMENT_COLORS.ugc_worlds, cx: 230, cy: 170, r: 130 },
  { id: 'digital_goods', label: 'Digital Goods', color: SEGMENT_COLORS.digital_goods, cx: 360, cy: 260, r: 130 },
  { id: 'creator_monetization', label: 'Creator Econ', color: SEGMENT_COLORS.creator_monetization, cx: 200, cy: 310, r: 130 },
  { id: 'modding_servers', label: 'Modding', color: SEGMENT_COLORS.modding_servers, cx: 330, cy: 380, r: 120 },
]

// Player label positions relative to their segment circles
const PLAYER_POSITIONS: { name: string; color: string; top: string; left: string }[] = [
  // UGC Worlds (top-left)
  { name: 'Roblox', color: '#FF4444', top: '8%', left: '15%' },
  { name: 'Fortnite', color: '#FF6B35', top: '12%', left: '42%' },
  { name: 'Minecraft', color: '#7BC67E', top: '18%', left: '10%' },
  { name: 'Hytale', color: '#5DA8DC', top: '14%', left: '55%' },
  { name: 'TinyGlade', color: '#D4A574', top: '22%', left: '28%' },
  // Digital Goods (right)
  { name: 'Gorilla Tag', color: '#2ECC71', top: '35%', left: '78%' },
  { name: 'Animal Combats', color: '#E67E22', top: '42%', left: '75%' },
  { name: 'YEEPS', color: '#9B59B6', top: '48%', left: '82%' },
  { name: 'CS:GO', color: '#999999', top: '38%', left: '88%' },
  // Creator Econ (bottom-left)
  { name: 'Roblox DevEx', color: '#FF4444', top: '65%', left: '4%' },
  { name: 'YouTube', color: '#FF0000', top: '72%', left: '8%' },
  { name: 'NFT Markets', color: '#9B59B6', top: '58%', left: '6%' },
  // Modding (bottom-right)
  { name: 'Hypixel', color: '#FFB300', top: '78%', left: '55%' },
  { name: 'Steam Workshop', color: '#1B2838', top: '82%', left: '70%' },
  { name: 'Mod.io', color: '#44BB44', top: '86%', left: '58%' },
]

export function Slide12MarketMap() {
  const { market_segments, intersection_thesis, megatrends, market_sizing_summary, vr_market_context } = data

  return (
    <SlideLayout>
      <div className={styles.slide}>
        {/* Hero */}
        <FadeSlideIn>
          <div className={styles.hero}>
            <h1 className={styles.headline}>{data.hero.headline}</h1>
            <p className={styles.sub}>{data.hero.sub}</p>
          </div>
        </FadeSlideIn>

        {/* Venn Diagram */}
        <FadeSlideIn delay={0.1}>
          <div className={styles.vennSection}>
            <div className={styles.vennWrapper}>
              <VennDiagram circles={VENN_CIRCLES} centerLabel="" size={560} />
              {/* VOXL at center */}
              <div className={styles.voxlCenter}>
                VOXL
                <span className={styles.voxlCenterSub}>All 4 segments</span>
              </div>
              {/* Player labels */}
              <div className={styles.playerLabels}>
                {PLAYER_POSITIONS.map((p) => (
                  <div
                    key={p.name}
                    className={styles.playerLabel}
                    style={{ top: p.top, left: p.left }}
                  >
                    <span className={styles.playerDot} style={{ backgroundColor: p.color }} />
                    {p.name}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FadeSlideIn>

        {/* Convergence Callout */}
        <FadeSlideIn>
          <Card accentColor="var(--color-voxl-gold)" className={styles.convergenceCallout}>
            <div className={styles.convergenceTitle}>The Convergence Is Happening</div>
            <ul className={styles.convergenceList}>
              {intersection_thesis.convergence_evidence.map((c, i) => (
                <li key={i} className={styles.convergenceItem}>
                  <strong>{c.signal}</strong> -- {c.detail}
                </li>
              ))}
            </ul>
            <div className={styles.convergenceBottom}>
              Every major platform is converging toward VOXL's thesis. But bolt-on convergence cannot match built-in.
            </div>
          </Card>
        </FadeSlideIn>

        {/* Segment Detail Cards */}
        <StaggerChildren className={styles.segmentGrid} staggerMs={100}>
          {market_segments.map((seg) => (
            <Card key={seg.id} accentColor={SEGMENT_COLORS[seg.id]} hoverable>
              <div className={styles.segmentHeader}>
                <div>
                  <div className={styles.segmentLabel} style={{ color: SEGMENT_COLORS[seg.id] }}>
                    {seg.short_label}
                  </div>
                  <div className={styles.segmentSize}>
                    {seg.market_size.current} &rarr; {seg.market_size.projected}
                  </div>
                  <div className={styles.segmentGrowth}>{seg.market_size.growth_rate} growth</div>
                </div>
              </div>

              <div className={styles.segmentPlayers}>
                {seg.players.map((p) => (
                  <span key={p.name} className={styles.segmentPlayerTag} style={{ borderLeft: `2px solid ${p.logo_color}` }}>
                    {p.name}
                  </span>
                ))}
              </div>

              <div className={styles.segmentAdvantage}>VOXL: {seg.voxl_advantage}</div>

              <ModeGate show={['investor', 'builder']}>
                <ExpandableSection title="Key signals">
                  {seg.key_signals.map((s, i) => (
                    <div key={i} className={styles.signalItem}>
                      <div className={styles.signalTitle}>{s.signal}</div>
                      <div>{s.detail}</div>
                    </div>
                  ))}
                </ExpandableSection>
              </ModeGate>
            </Card>
          ))}
        </StaggerChildren>

        {/* Megatrends */}
        <FadeSlideIn>
          <div className={styles.megatrendsSection}>
            <h2 className={styles.megatrendsTitle}>{megatrends.headline}</h2>
            <div className={styles.megatrendsRow}>
              {megatrends.trends.map((trend) => (
                <Card key={trend.id} accentColor="var(--color-voxl-gold)" hoverable>
                  <div className={styles.trendLabel}>{trend.trend}</div>
                  <ModeGate show={['investor', 'builder']}>
                    <div className={styles.trendDetail}>{trend.detail}</div>
                  </ModeGate>
                </Card>
              ))}
            </div>
          </div>
        </FadeSlideIn>

        {/* Market Sizing Bars */}
        <FadeSlideIn>
          <div className={styles.sizingSection}>
            <h2 className={styles.sizingTitle}>Market Sizes</h2>
            {market_sizing_summary.segments.map((seg) => {
              // Normalize to max width (Creator Economy is the largest)
              const maxVal = 480 // $480B projected
              const currentNum = parseFloat(seg.sam.replace(/[^0-9.]/g, ''))
              const barWidth = Math.max(5, (currentNum / maxVal) * 100)
              return (
                <div key={seg.segment} className={styles.sizingBar}>
                  <div className={styles.sizingLabel}>{seg.segment}</div>
                  <div
                    className={styles.sizingFill}
                    style={{ width: `${barWidth}%`, backgroundColor: seg.color }}
                  />
                  <div className={styles.sizingValue}>
                    {seg.sam} &rarr; {seg.tam}
                  </div>
                </div>
              )
            })}
            <div className={styles.sizingBar}>
              <div className={styles.sizingLabel} style={{ fontWeight: 600 }}>VOXL Wedge</div>
              <div
                className={styles.sizingFill}
                style={{ width: '3%', backgroundColor: 'var(--color-voxl-gold)' }}
              />
              <div className={styles.sizingValue}>{market_sizing_summary.voxl_initial_wedge.initial_target}</div>
            </div>
          </div>
        </FadeSlideIn>

        {/* VR Beachhead (investor/builder) */}
        <ModeGate show={['investor', 'builder']}>
          <FadeSlideIn>
            <Card accentColor="var(--color-voxl-blue)">
              <div className={styles.segmentLabel}>VR Beachhead -- Why Start Here</div>
              <div className={styles.vrBeachhead}>
                <div>
                  {vr_market_context.data_points.map((dp, i) => (
                    <div key={i} className={styles.vrMetric}>
                      <span className={styles.vrMetricLabel}>{dp.metric}</span>
                      <span className={styles.vrMetricValue}>{dp.value}</span>
                    </div>
                  ))}
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '0.75rem', marginBottom: 'var(--space-sm)' }}>
                    Current-Gen VR Benchmarks
                  </div>
                  <div className={styles.benchmarkMiniGrid}>
                    {vr_market_context.benchmarks.map((b) => (
                      <div key={b.game} className={styles.benchmarkMini}>
                        <div className={styles.benchmarkMiniName}>{b.game}</div>
                        <div className={styles.benchmarkMiniDau}>{b.dau} DAU</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </FadeSlideIn>
        </ModeGate>
      </div>
    </SlideLayout>
  )
}
