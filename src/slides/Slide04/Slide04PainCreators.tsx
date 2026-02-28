import { useState } from 'react'
import { SlideLayout } from '@/components/layout/SlideLayout'
import { Card } from '@/components/ui/Card'
import { Slider } from '@/components/ui/Slider'
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'
import { ExpandableSection } from '@/components/ui/ExpandableSection'
import { CitationTooltip } from '@/components/ui/CitationTooltip'
import { ModeGate } from '@/components/mode/ModeGate'
import { StaggerChildren } from '@/components/animation/StaggerChildren'
import { FadeSlideIn } from '@/components/animation/FadeSlideIn'
import { useMode } from '@/context/ModeContext'
import painData from '../../data/slide_04_pain_creators_data.json'
import styles from './Slide04PainCreators.module.css'

const PAIN_CARDS = painData.pain_cards
const SIM = painData.earnings_simulation
const BUCKET = painData.leaky_bucket_chart

// SVG icons for the 3 pain cards
function BrokenCoinIcon() {
  return (
    <svg className={styles.painCardIconSvg} viewBox="0 0 40 40" fill="none">
      <circle cx="20" cy="20" r="16" stroke="#FF3333" strokeWidth="2" />
      <line x1="12" y1="12" x2="28" y2="28" stroke="#FF3333" strokeWidth="2" />
      <text x="16" y="24" fontSize="12" fill="#FF3333" fontFamily="var(--font-pixel)">$</text>
    </svg>
  )
}

function BrokenChainIcon() {
  return (
    <svg className={styles.painCardIconSvg} viewBox="0 0 40 40" fill="none">
      <ellipse cx="14" cy="20" rx="8" ry="12" stroke="#CC2222" strokeWidth="2" fill="none" />
      <ellipse cx="26" cy="20" rx="8" ry="12" stroke="#CC2222" strokeWidth="2" fill="none" strokeDasharray="4 3" />
      <line x1="18" y1="14" x2="22" y2="26" stroke="#CC2222" strokeWidth="2" />
    </svg>
  )
}

function LeakyBucketIcon() {
  return (
    <svg className={styles.painCardIconSvg} viewBox="0 0 40 40" fill="none">
      <path d="M10 12 L10 32 L30 32 L30 12" stroke="#991111" strokeWidth="2" fill="none" />
      <circle cx="16" cy="26" r="2" fill="#991111" opacity="0.6" />
      <circle cx="24" cy="28" r="1.5" fill="#991111" opacity="0.5" />
      <circle cx="20" cy="36" r="1.5" fill="#991111" opacity="0.4" />
      <circle cx="14" cy="38" r="1" fill="#991111" opacity="0.3" />
    </svg>
  )
}

const CARD_ICONS = [<BrokenCoinIcon />, <BrokenChainIcon />, <LeakyBucketIcon />]
const CARD_BORDERS = ['#FF3333', '#CC2222', '#991111']

export function Slide04PainCreators() {
  const { isInvestor } = useMode()

  // Simulator state
  const [assetPrice, setAssetPrice] = useState(SIM.parameters.asset_base_price.default)
  const [remixCount, setRemixCount] = useState(SIM.parameters.remix_count.default)
  const [remixPrice, setRemixPrice] = useState(SIM.parameters.avg_remix_sale_price.default)
  const [secondGenCount, setSecondGenCount] = useState(SIM.parameters.second_gen_remixes_per_remix.default)

  // Calculations -- Today
  const todayDirect = assetPrice
  const todayRemixes = 0
  const todayTotal = todayDirect

  // Calculations -- VOXL
  const cascade = SIM.calculation_voxl.royalty_cascade
  const voxlDirect = assetPrice * cascade.original_creator_share_of_direct_sale
  const voxlFirstGen = remixCount * remixPrice * cascade.original_creator_share_of_remix_sale
  const voxlSecondGen = remixCount * secondGenCount * remixPrice * cascade.original_creator_share_of_2nd_gen_remix
  const voxlTotal = voxlDirect + voxlFirstGen + voxlSecondGen
  const multiplier = todayTotal > 0 ? voxlTotal / todayTotal : 0

  const fmt = (n: number) => `$${n.toFixed(2)}`

  // Leaky bucket data
  const todayLeaks = BUCKET.today_flow.leaks
  const voxlRetained = BUCKET.voxl_flow.retained

  return (
    <SlideLayout>
      <div className={styles.wrapper}>
        {/* Section 1: Three Pain Cards */}
        <StaggerChildren staggerMs={150} className={styles.painCards}>
          {PAIN_CARDS.map((card, i) => (
            <Card
              key={card.id}
              accentColor={CARD_BORDERS[i]}
              className={styles.painCard}
              hoverable
            >
              <div className={styles.painCardIcon} role="img" aria-label={card.headline}>
                {CARD_ICONS[i]}
              </div>
              <h3 className={styles.painCardHeadline}>{card.headline}</h3>
              <p className={styles.painCardBody}>{card.description}</p>

              <ModeGate show={['investor', 'builder']}>
                <hr className={styles.divider} />
                <ExpandableSection title="Evidence" defaultOpen={isInvestor}>
                  {card.proof_points.map((pp, j) => (
                    <p key={j} className={styles.proofPoint}>
                      <CitationTooltip
                        source={pp.source}
                        confidence={pp.confidence === 'HIGH' ? 'confirmed' : 'assumption'}
                      >
                        {pp.stat}
                      </CitationTooltip>
                    </p>
                  ))}
                </ExpandableSection>
              </ModeGate>

              <p className={styles.emotionalKicker}>{card.emotional_hook}</p>
            </Card>
          ))}
        </StaggerChildren>

        {/* Section 2: Creator Earnings Simulator */}
        <FadeSlideIn delay={0.2}>
          <div className={styles.simulator}>
            <h3 className={styles.simulatorTitle}>What Would You Earn?</h3>

            {/* Sliders */}
            <div className={styles.sliderGrid}>
              <Slider
                label="Your asset price"
                value={assetPrice}
                min={SIM.parameters.asset_base_price.min}
                max={SIM.parameters.asset_base_price.max}
                step={SIM.parameters.asset_base_price.step}
                onChange={setAssetPrice}
                format={(v) => `$${v.toFixed(2)}`}
              />
              <Slider
                label="Times remixed"
                value={remixCount}
                min={SIM.parameters.remix_count.min}
                max={SIM.parameters.remix_count.max}
                step={SIM.parameters.remix_count.step}
                onChange={setRemixCount}
              />
              <Slider
                label="Avg remix price"
                value={remixPrice}
                min={SIM.parameters.avg_remix_sale_price.min}
                max={SIM.parameters.avg_remix_sale_price.max}
                step={SIM.parameters.avg_remix_sale_price.step}
                onChange={setRemixPrice}
                format={(v) => `$${v.toFixed(2)}`}
              />
              <Slider
                label="2nd-gen remixes per remix"
                value={secondGenCount}
                min={SIM.parameters.second_gen_remixes_per_remix.min}
                max={SIM.parameters.second_gen_remixes_per_remix.max}
                step={SIM.parameters.second_gen_remixes_per_remix.step}
                onChange={setSecondGenCount}
              />
            </div>

            {/* Output panels */}
            <div className={styles.outputPanels}>
              {/* TODAY panel */}
              <div className={styles.panelToday}>
                <p className={styles.panelLabel}>Today (Roblox / Fortnite / Minecraft)</p>
                <div className={styles.panelRow}>
                  <span>Direct sale</span>
                  <span className={styles.panelRowValue}>{fmt(todayDirect)}</span>
                </div>
                <div className={styles.panelRow}>
                  <span>Remix royalties</span>
                  <span className={styles.panelRowValue}>{fmt(todayRemixes)}</span>
                </div>
                <hr className={styles.panelDivider} />
                <div className={styles.panelTotalRed}>
                  <span>TOTAL</span>
                  <span>{fmt(todayTotal)}</span>
                </div>
              </div>

              {/* VOXL panel */}
              <div className={styles.panelVoxl}>
                <p className={styles.panelLabel}>On VOXL (with remix royalties)</p>
                <div className={styles.panelRow}>
                  <span>Direct (70%)</span>
                  <span className={styles.panelRowValue}>{fmt(voxlDirect)}</span>
                </div>
                <div className={styles.panelRow}>
                  <span>1st gen (10%)</span>
                  <span className={styles.panelRowValue}>{fmt(voxlFirstGen)}</span>
                </div>
                <div className={styles.panelRow}>
                  <span>2nd gen (5%)</span>
                  <span className={styles.panelRowValue}>{fmt(voxlSecondGen)}</span>
                </div>
                <hr className={styles.panelDivider} />
                <div className={styles.panelTotalGreen}>
                  <span>TOTAL</span>
                  <span>{fmt(voxlTotal)}</span>
                </div>
                <div className={styles.multiplierBadge}>
                  <AnimatedCounter value={Math.round(multiplier * 10) / 10} suffix="x" duration={800} />
                  <span>more than today</span>
                </div>
              </div>
            </div>

            {/* Investor note */}
            <ModeGate show="investor">
              <p className={styles.investorNote}>
                Market Opportunity: If 500K assets x avg 20 remixes x $3 avg price = $30M in remix royalties that don't exist today.
                <br />
                Source: voxl_pitch.pdf p20 -- P2P Sales remix royalties: 70% / 10% / 5% / 2.5%
              </p>
            </ModeGate>
          </div>
        </FadeSlideIn>

        {/* Section 3: Leaky Bucket Chart */}
        <FadeSlideIn delay={0.3}>
          <div className={styles.leakyBucket}>
            <h3 className={styles.sectionTitle}>Where Does Creator Value Go?</h3>

            {/* TODAY bar */}
            <div className={styles.barSection}>
              <span className={styles.barLabel}>Today</span>
              <div className={styles.bar}>
                {todayLeaks.map((leak) => (
                  <div
                    key={leak.destination}
                    className={styles.barSegment}
                    style={{
                      flexBasis: `${leak.percentage}%`,
                      background: leak.color,
                    }}
                    data-tooltip={`${leak.destination}: ${leak.percentage}%`}
                    title={`${leak.destination}: ${leak.percentage}%`}
                  >
                    {leak.percentage >= 10 ? `${leak.percentage}%` : ''}
                  </div>
                ))}
                <div
                  className={styles.barSegment}
                  style={{
                    flexBasis: `${BUCKET.today_flow.creator_keeps.percentage}%`,
                    background: BUCKET.today_flow.creator_keeps.color,
                  }}
                  data-tooltip={`Creator keeps: ${BUCKET.today_flow.creator_keeps.percentage}%`}
                  title={`Creator keeps: ${BUCKET.today_flow.creator_keeps.percentage}%`}
                >
                  {BUCKET.today_flow.creator_keeps.percentage}%
                </div>
              </div>
              <span className={styles.youArrow}>
                &uarr; This is you ({BUCKET.today_flow.creator_keeps.percentage}%)
              </span>
            </div>

            {/* VOXL bar */}
            <div className={styles.barSection}>
              <span className={styles.barLabel}>VOXL</span>
              <div className={styles.bar}>
                {voxlRetained.map((segment) => (
                  <div
                    key={segment.destination}
                    className={styles.barSegment}
                    style={{
                      flexBasis: `${segment.percentage}%`,
                      background: segment.color,
                    }}
                    data-tooltip={`${segment.destination}: ${segment.percentage}%`}
                    title={`${segment.destination}: ${segment.percentage}%`}
                  >
                    {segment.percentage >= 5 ? `${segment.percentage}%` : ''}
                  </div>
                ))}
                <div
                  className={styles.barSegment}
                  style={{
                    flexBasis: `${BUCKET.voxl_flow.platform_take.percentage}%`,
                    background: BUCKET.voxl_flow.platform_take.color,
                  }}
                  data-tooltip={`Platform: ${BUCKET.voxl_flow.platform_take.percentage}%`}
                  title={`Platform: ${BUCKET.voxl_flow.platform_take.percentage}%`}
                >
                  {BUCKET.voxl_flow.platform_take.percentage}%
                </div>
              </div>
            </div>

            <p className={styles.footnote}>
              * Illustrative. Actual creator take varies by platform -- Roblox DevEx pays ~25% to the &lt;1% who qualify.
            </p>
          </div>
        </FadeSlideIn>
      </div>
    </SlideLayout>
  )
}
