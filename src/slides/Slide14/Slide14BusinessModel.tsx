import { SlideLayout } from '@/components/layout/SlideLayout'
import { Card } from '@/components/ui/Card'
import { ModeGate } from '@/components/mode/ModeGate'
import { SankeyDiagram } from '@/components/viz/diagrams/SankeyDiagram'
import { useFinancialModel } from '@/context/FinancialModelContext'
import data from '@/data/slide_14_business_model_data.json'
import styles from './Slide14BusinessModel.module.css'

const STREAM_ICONS: Record<string, string> = {
  shopping_bag: '\u{1F6CD}',
  exchange: '\u{1F4B1}',
  globe: '\u{1F310}',
  tools: '\u{1F6E0}',
  megaphone: '\u{1F4E3}',
  handshake: '\u{1F91D}',
}

export function Slide14BusinessModel() {
  const { outputs } = useFinancialModel()
  const { hero, revenue_streams, revenue_flow_diagram, royalty_cascade, revenue_milestones } = data

  // Build Sankey nodes + links from the P2P example transaction
  const exTx = revenue_flow_diagram.example_transaction
  const sankeyNodes = exTx.flows.map((f, i) => ({
    id: f.recipient.replace(/\s+/g, '_'),
    label: f.recipient,
    value: parseFloat(String(f.amount)) || 0,
    color: f.color,
    x: 150 + i * 110,
    y: 40 + (i % 2 === 0 ? 0 : 60),
  }))
  // Add source node
  sankeyNodes.unshift({
    id: 'buyer',
    label: `Buyer (${exTx.input})`,
    value: 1000,
    color: '#FFFFFF',
    x: 20,
    y: 80,
  })
  const sankeyLinks = exTx.flows.map((f) => ({
    source: 'buyer',
    target: f.recipient.replace(/\s+/g, '_'),
    value: parseFloat(String(f.amount)) || 0,
  }))

  return (
    <SlideLayout>
      {/* Hero */}
      <header className={styles.hero}>
        <h1 className={styles.headline}>{hero.headline}</h1>
        <p className={styles.sub}>{hero.sub}</p>
      </header>

      {/* Core Revenue Streams */}
      <div className={styles.streamGrid}>
        {revenue_streams.core.map((stream) => (
          <Card key={stream.id} accentColor={stream.color} className={styles.streamCard}>
            <div className={styles.streamHeader}>
              <div className={styles.streamIcon} style={{ background: stream.color }}>
                {STREAM_ICONS[stream.icon] || stream.icon}
              </div>
              <div>
                <h3 className={styles.streamLabel}>{stream.short_label}</h3>
                <p className={styles.streamPhase}>{stream.activation}</p>
              </div>
              <span className={styles.statusConfirmed}>{stream.status}</span>
            </div>
            <p className={styles.streamDesc}>{stream.description}</p>
            <span className={styles.takeRateBadge}>
              Take Rate: {stream.economics.take_rate}
            </span>
            <ModeGate show={['investor', 'builder']}>
              <div className={styles.arpdauRow}>
                <span>Launch</span>
                <span className={styles.arpdauVal}>{stream.arpdau_progression.launch.arpdau}</span>
              </div>
              <div className={styles.arpdauRow}>
                <span>Checkpoint</span>
                <span className={styles.arpdauVal}>{stream.arpdau_progression.checkpoint.arpdau}</span>
              </div>
              <div className={styles.arpdauRow}>
                <span>Target</span>
                <span className={styles.arpdauVal}>{stream.arpdau_progression.target.arpdau}</span>
              </div>
            </ModeGate>
          </Card>
        ))}
      </div>

      {/* Sankey Revenue Flow */}
      <section className={styles.sankeySection}>
        <h2 className={styles.sectionTitle}>{revenue_flow_diagram.headline}</h2>
        <p className={styles.sectionSub}>
          {exTx.title} -- {exTx.input} ({exTx.input_usd_equivalent})
        </p>
        <SankeyDiagram
          nodes={sankeyNodes}
          links={sankeyLinks}
          width={750}
          height={260}
        />
      </section>

      {/* Royalty Cascade */}
      <section className={styles.cascadeSection}>
        <h2 className={styles.sectionTitle}>{royalty_cascade.headline}</h2>
        <p className={styles.sectionSub}>{royalty_cascade.description}</p>
        <div className={styles.cascadeLevels}>
          {royalty_cascade.levels.map((level) => (
            <div
              key={level.depth}
              className={styles.cascadeLevel}
              style={{ borderLeftColor: level.color, borderLeftWidth: 3, borderLeftStyle: 'solid' }}
            >
              <p className={styles.cascadeDepth}>{level.label}</p>
              <p className={styles.cascadePct}>
                {level.upstream_royalty
                  ? `${level.upstream_royalty} upstream royalty`
                  : `${level.creator_share} creator / ${level.platform_share} platform`}
              </p>
            </div>
          ))}
        </div>
        <div className={styles.multiplierCallout}>
          <span className={styles.multiplierBig}>{royalty_cascade.compound_multiplier}</span>
          <p className={styles.multiplierLabel}>{royalty_cascade.compound_explanation}</p>
        </div>
      </section>

      {/* Revenue Milestones */}
      <section>
        <h2 className={styles.sectionTitle}>{revenue_milestones.headline}</h2>
        <div className={styles.milestoneGrid}>
          {revenue_milestones.milestones.map((ms) => (
            <Card key={ms.stage} accentColor="var(--color-voxl-gold)">
              <p className={styles.milestoneStat}>{ms.annual_revenue}</p>
              <p className={styles.milestoneLabel}>{ms.stage} -- {ms.dau} DAU, {ms.arpdau} ARPDAU</p>
              <p className={styles.milestoneContext}>{ms.context}</p>
              <ModeGate show={['investor', 'builder']}>
                <div className={styles.arpdauRow}>
                  <span>D2P: {ms.revenue_mix.d2p.share}</span>
                  <span>P2P: {ms.revenue_mix.p2p.share}</span>
                  <span>Eco: {ms.revenue_mix.ecosystem.share}</span>
                </div>
              </ModeGate>
            </Card>
          ))}
        </div>
      </section>

      {/* Later Revenue Streams (investor/builder only) */}
      <ModeGate show={['investor', 'builder']}>
        <section>
          <h2 className={styles.sectionTitle}>Future Revenue Streams</h2>
          <div className={styles.laterGrid}>
            {revenue_streams.later.map((stream) => (
              <Card key={stream.id} className={styles.streamCard}>
                <h3 className={styles.laterLabel}>{stream.short_label}</h3>
                <p className={styles.laterPhase}>{stream.activation} -- {stream.status}</p>
                <p className={styles.streamDesc}>{stream.description}</p>
              </Card>
            ))}
          </div>
        </section>
      </ModeGate>

      {/* Live Model Output */}
      <ModeGate show={['investor', 'builder']}>
        <section>
          <h2 className={styles.sectionTitle}>Live Model Output</h2>
          <div className={styles.milestoneGrid}>
            <Card>
              <p className={styles.milestoneStat}>${outputs.gmv.toLocaleString()}</p>
              <p className={styles.milestoneLabel}>Current GMV</p>
            </Card>
            <Card>
              <p className={styles.milestoneStat}>${outputs.netRevenue.toLocaleString()}</p>
              <p className={styles.milestoneLabel}>Net Revenue</p>
            </Card>
            <Card>
              <p className={styles.milestoneStat}>${outputs.grossProfit.toLocaleString()}</p>
              <p className={styles.milestoneLabel}>Gross Profit</p>
            </Card>
          </div>
        </section>
      </ModeGate>

      {/* Investor Notes */}
      <ModeGate show={['investor', 'builder']}>
        <section>
          <h2 className={styles.sectionTitle}>Investor Notes</h2>
          <div className={styles.investorNotes}>
            {data.investor_notes.map((note) => (
              <div key={note.id} className={styles.noteCard}>
                <span className={styles.noteIdx}>{note.id}.</span>
                <span className={styles.noteText}>{note.note}</span>
              </div>
            ))}
          </div>
        </section>
      </ModeGate>
    </SlideLayout>
  )
}
