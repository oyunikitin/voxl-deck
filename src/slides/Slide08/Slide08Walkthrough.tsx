import { useState } from 'react'
import { SlideLayout } from '@/components/layout/SlideLayout'
import { Card } from '@/components/ui/Card'
import { ModeGate } from '@/components/mode/ModeGate'
import { TabBar } from '@/components/ui/TabBar'
import { VideoCard } from '@/components/media/VideoCard'
import { VoxelMicroEmbed } from '@/components/media/VoxelMicroEmbed'
import { ExpandableSection } from '@/components/ui/ExpandableSection'
import { FadeSlideIn } from '@/components/animation/FadeSlideIn'
import { VoxelEditorMockup } from '@/components/media/mockups/VoxelEditorMockup'
import { MarketplaceMockup } from '@/components/media/mockups/MarketplaceMockup'
import { CreatorDashboardMockup } from '@/components/media/mockups/CreatorDashboardMockup'
import data from '../../data/slide_08_walkthrough_data.json'
import styles from './Slide08Walkthrough.module.css'

const PANEL_COLORS = ['#FFD700', '#00CC66', '#9966FF']

const TABS = data.panels.map((p) => ({
  id: p.id,
  label: `${p.number}. ${p.label}`,
}))

/* ---- Video configs per panel ---- */
const PANEL_VIDEOS: Record<string, { src: string; title: string }[]> = {
  create: [
    { src: '/assets/videos/mech_white_720p.mp4', title: 'Original Mech' },
    { src: '/assets/videos/mech_mint_720p.mp4', title: 'Remix Mech' },
  ],
  build: [
    { src: '/assets/videos/vr_racer_720p.mp4', title: 'VR Racing World' },
    { src: '/assets/videos/hero_loop_720p.mp4', title: 'Welcome to VOXL' },
  ],
  earn: [
    { src: '/assets/videos/mech_orange_720p.mp4', title: 'Earnable Asset' },
  ],
}

export function Slide08Walkthrough() {
  const [activeTab, setActiveTab] = useState('create')

  const panels = data.panels

  const activePanel = panels.find((p) => p.id === activeTab) || panels[0]
  const activeIndex = panels.findIndex((p) => p.id === activeTab)
  const videos = PANEL_VIDEOS[activeTab] || []

  return (
    <SlideLayout className={styles.slide}>
      {/* Section 1: Hero */}
      <div className={styles.heroSection}>
        <h1 className={styles.heroHeadline}>{data.hero.headline}</h1>
        <p className={styles.heroSub}>{data.hero.sub}</p>
      </div>

      {/* Tab Bar */}
      <div className={styles.tabSection}>
        <TabBar
          tabs={TABS}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
      </div>

      {/* Section 2: Single Active Panel */}
      <FadeSlideIn key={activeTab}>
        <Card
          className={styles.activePanel}
          accentColor={PANEL_COLORS[activeIndex]}
        >
          <div className={styles.panelHeader}>
            <div>
              <span className={styles.panelNumber}>{activePanel.number}.</span>
              <span className={styles.panelLabel}>{activePanel.label}</span>
              <span className={styles.panelSubtitle}> — {activePanel.subtitle}</span>
            </div>
            <span className={styles.timeBadge}>
              {activeTab === 'create' ? '5 min' : activeTab === 'build' ? 'Minutes to Hours' : 'Passive, forever'}
            </span>
          </div>

          <p className={styles.panelTagline}>{activePanel.tagline}</p>

          {/* Full Mockup Component */}
          <div className={styles.mockupArea}>
            {activeTab === 'create' && <VoxelEditorMockup />}
            {activeTab === 'build' && (
              <div className={styles.buildMockups}>
                <div className={styles.liveDemoWrap}>
                  <div className={styles.liveDemoBadge}>
                    <span className={styles.liveIndicator} />
                    Live Demo — Try it now
                  </div>
                  <VoxelMicroEmbed height={500} />
                </div>
                <MarketplaceMockup />
              </div>
            )}
            {activeTab === 'earn' && <CreatorDashboardMockup />}
          </div>

          {/* Steps */}
          <div className={styles.stepsAndVideos}>
            <div className={styles.stepsColumn}>
              <ol className={styles.stepsList}>
                {activePanel.steps.map((step) => (
                  <li key={step.step_number} className={styles.stepItem}>
                    <div className={styles.stepLabel}>{step.label}</div>
                    <p className={styles.stepDesc}>{step.description}</p>
                    <span className={styles.stepTime}>{step.time}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Video Cards */}
            {videos.length > 0 && (
              <div className={styles.videosColumn}>
                {videos.map((v) => (
                  <VideoCard key={v.src} src={v.src} title={v.title} />
                ))}
              </div>
            )}
          </div>

          {/* Investor Deep Dive */}
          <ModeGate show="investor">
            <ExpandableSection title="Deep Dive">
              {(() => {
                const dd = (activePanel as Record<string, unknown>).investor_deep_dive as
                  | { key_metric?: string; moat?: string; revenue_milestones?: Array<{ stage: string; dau: string; monthly: string; mix: string }> }
                  | undefined
                if (!dd) return null
                return (
                  <div style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.85rem',
                    color: 'var(--text-secondary)',
                    lineHeight: '1.5',
                  }}>
                    {dd.key_metric && <p><strong>Key Metric:</strong> {dd.key_metric}</p>}
                    {dd.moat && <p><strong>Moat:</strong> {dd.moat}</p>}
                    {dd.revenue_milestones && (
                      <div style={{ marginTop: '8px' }}>
                        <strong>Revenue Milestones:</strong>
                        <ul style={{ paddingLeft: '16px', marginTop: '4px' }}>
                          {dd.revenue_milestones.map((m) => (
                            <li key={m.stage} style={{ fontSize: '0.8rem' }}>
                              {m.stage}: {m.dau} DAU, {m.monthly}/mo ({m.mix})
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )
              })()}
            </ExpandableSection>
          </ModeGate>
        </Card>
      </FadeSlideIn>

      {/* Section 3: Journey Flow Bar */}
      <div className={styles.journeySection}>
        <FadeSlideIn>
          <h3 className={styles.journeyTitle}>The Complete Journey</h3>
          <div className={styles.journeyBar}>
            <div className={styles.journeyNode} style={{ background: '#888' }}>
              Player
            </div>
            <span className={styles.journeyArrow}>&rarr;</span>
            <div className={styles.journeyNode} style={{ background: PANEL_COLORS[0] }}>
              CREATE
              <span className={styles.journeyTime}>5 min</span>
            </div>
            <span className={styles.journeyArrow}>&rarr;</span>
            <div className={styles.journeyNode} style={{ background: PANEL_COLORS[1] }}>
              BUILD
              <span className={styles.journeyTime}>minutes</span>
            </div>
            <span className={styles.journeyArrow}>&rarr;</span>
            <div className={styles.journeyNode} style={{ background: PANEL_COLORS[2] }}>
              EARN
              <span className={styles.journeyTime}>forever</span>
            </div>
            <span className={styles.journeyArrow}>&rarr;</span>
            <div className={styles.journeyNode} style={{ background: '#888' }}>
              Reinvest
            </div>
          </div>
          <p className={styles.journeyLoop}>
            The Flywheel: earnings fund more creation
          </p>
        </FadeSlideIn>
      </div>

      {/* Investor Competitive Context */}
      <ModeGate show="investor">
        <div className={styles.deepDiveSection}>
          <ExpandableSection title="Competitive Context">
            <div className={styles.competitiveNote}>
              On Roblox: weeks to create, separate Studio app, less than 1% earn.
              On VOXL: minutes, in-game, everyone earns.
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)', marginTop: 'var(--space-md)' }}>
              <Card accentColor="#FF3333">
                <h4 style={{ fontFamily: 'var(--font-pixel)', fontSize: '0.85rem', margin: '0 0 8px' }}>Roblox Journey</h4>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
                  {data.competitive_context.roblox_journey.create}
                </p>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '4px 0 0' }}>
                  {data.competitive_context.roblox_journey.build}
                </p>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '4px 0 0' }}>
                  {data.competitive_context.roblox_journey.earn}
                </p>
              </Card>
              <Card accentColor="#00CC66">
                <h4 style={{ fontFamily: 'var(--font-pixel)', fontSize: '0.85rem', margin: '0 0 8px', color: '#00CC66' }}>VOXL Journey</h4>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
                  {data.competitive_context.voxl_journey.create}
                </p>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '4px 0 0' }}>
                  {data.competitive_context.voxl_journey.build}
                </p>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '4px 0 0' }}>
                  {data.competitive_context.voxl_journey.earn}
                </p>
              </Card>
            </div>
          </ExpandableSection>
        </div>
      </ModeGate>
    </SlideLayout>
  )
}
