import { SlideLayout } from '@/components/layout/SlideLayout'
import { Card } from '@/components/ui/Card'
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { ExpandableSection } from '@/components/ui/ExpandableSection'
import { ModeGate } from '@/components/mode/ModeGate'
import { FadeSlideIn } from '@/components/animation/FadeSlideIn'
import { StaggerChildren } from '@/components/animation/StaggerChildren'
import { PixelImage } from '@/components/ui/PixelImage'
import data from '@/data/slide_11_traction_data.json'
import styles from './Slide11Traction.module.css'

const CATEGORY_COLORS: Record<string, string> = {
  product: '#FFD700',
  builders: '#7FDFDF',
  players: '#008CFF',
  economics: '#9B59B6',
}

const CATEGORY_HEADLINES: Record<string, { value: number; suffix: string; label: string; subs: string[] }> = {
  product: {
    value: 3,
    suffix: '',
    label: 'Shipped Products',
    subs: ['3 platforms', '4+ mech variants', '5+ game modes'],
  },
  builders: {
    value: 21,
    suffix: '',
    label: 'Team by Seed',
    subs: ['1 mode/month', '5 min to publish', '100K+ reach target'],
  },
  players: {
    value: 5,
    suffix: 'K',
    label: 'DAU Target (2026)',
    subs: ['25% D30 target', '40K Wedge target', '100K Expand'],
  },
  economics: {
    value: 10,
    suffix: 'M',
    label: 'Seed Round Target',
    subs: ['3 revenue streams', '30% take rate', '$550K quarterly burn'],
  },
}

const GALLERY_COLORS: Record<string, string> = {
  mech_assets: '#FFD700',
  ar_demos: '#00D4AA',
  vr_gameplay: '#4A90D9',
  web_experience: '#FF6B35',
  hero_video: '#FFD700',
  physical_merch: '#9B59B6',
}

export function Slide11Traction() {
  const { evidence_gallery, partnerships, milestones_timeline, growth_chart_placeholder, market_benchmarks } = data

  return (
    <SlideLayout>
      <div className={styles.slide}>
        {/* Hero */}
        <FadeSlideIn>
          <div className={styles.hero}>
            <div className={styles.heroContent}>
              <div>
                <h1 className={styles.headline}>{data.hero.headline}</h1>
                <p className={styles.sub}>{data.hero.sub}</p>
              </div>
              <PixelImage
                src="/assets/renders/station_voxel.webp"
                alt="Voxel space station"
                className={styles.heroRender}
              />
            </div>
          </div>
        </FadeSlideIn>

        {/* Metric Category Cards */}
        <StaggerChildren className={styles.metricsRow} staggerMs={120}>
          {data.metric_categories.map((cat) => {
            const headline = CATEGORY_HEADLINES[cat.id]
            if (!headline) return null
            return (
              <Card key={cat.id} accentColor={CATEGORY_COLORS[cat.id]} className={styles.metricCard}>
                <div className={styles.metricLabel}>{cat.label}</div>
                <AnimatedCounter
                  value={headline.value}
                  prefix={cat.id === 'economics' ? '$' : ''}
                  suffix={headline.suffix}
                  label={headline.label}
                />
                <div className={styles.metricSubs}>
                  {headline.subs.slice(0, 2).map((s, i) => (
                    <span key={i} className={styles.metricSubItem}>{s}</span>
                  ))}
                </div>
                <ModeGate show={['investor', 'builder']}>
                  <ExpandableSection title="All metrics">
                    {cat.metrics.map((m) => (
                      <div key={m.label} style={{ padding: 'var(--space-xs) 0', borderBottom: '1px solid var(--border)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem' }}>{m.label}</span>
                          <span style={{ fontFamily: 'var(--font-pixel)', fontSize: '0.75rem' }}>{m.value}</span>
                        </div>
                        <div style={{ fontFamily: 'var(--font-micro)', fontSize: '0.65rem', color: 'var(--muted)' }}>
                          {m.detail}
                        </div>
                        <StatusBadge status={m.status === 'confirmed' ? 'confirmed' : m.status === 'target' ? 'target' : 'assumption'} />
                      </div>
                    ))}
                  </ExpandableSection>
                </ModeGate>
              </Card>
            )
          })}
        </StaggerChildren>

        {/* Evidence Gallery */}
        <FadeSlideIn>
          <div className={styles.gallerySection}>
            <h2 className={styles.gallerySectionTitle}>{evidence_gallery.title}</h2>

            <div className={styles.galleryTotals}>
              {evidence_gallery.totals.total_evidence_files} evidence files &bull;{' '}
              {evidence_gallery.totals.videos} videos &bull;{' '}
              {evidence_gallery.totals.images} images &bull;{' '}
              {evidence_gallery.totals.total_video_duration_readable}
            </div>

            <ModeGate show={['investor', 'builder']}>
              <ExpandableSection title="Browse evidence gallery">
                {evidence_gallery.categories.map((category) => (
                  <div key={category.id} className={styles.galleryCategory}>
                    <div className={styles.galleryCategoryLabel}>
                      <span className={styles.categoryDot} style={{ backgroundColor: GALLERY_COLORS[category.id] }} />
                      {category.label}
                    </div>
                    <div className={styles.galleryGrid}>
                      {category.items.map((item) => (
                        <div key={item.file} className={styles.galleryThumbnail} style={{ borderLeftColor: GALLERY_COLORS[category.id] }}>
                          <div className={styles.thumbnailVisual}>
                            {item.type === 'video' ? (
                              <div className={styles.thumbnailPlayIcon}>&#9654;</div>
                            ) : (
                              <span>&#128247;</span>
                            )}
                          </div>
                          <div className={styles.thumbnailInfo}>
                            <div className={styles.thumbnailTitle}>{item.label}</div>
                            {'duration_sec' in item && (
                              <div className={styles.thumbnailDuration}>
                                {(item as { duration_sec: number }).duration_sec}s
                              </div>
                            )}
                            <div className={styles.thumbnailProves}>{item.proves}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </ExpandableSection>
            </ModeGate>
          </div>
        </FadeSlideIn>

        {/* Partnerships */}
        <FadeSlideIn>
          <div>
            <h2 className={styles.sectionTitle}>{partnerships.title}</h2>
            <StaggerChildren className={styles.partnershipsGrid}>
              {partnerships.items.slice(0, 3).map((p) => (
                <Card
                  key={p.partner}
                  accentColor={p.status === 'confirmed' ? 'var(--color-confirmed)' : 'var(--color-voxl-gold)'}
                  hoverable
                >
                  <div className={styles.partnerName}>{p.partner}</div>
                  <div className={styles.partnerType}>{p.type}</div>
                  <StatusBadge status={p.status === 'confirmed' ? 'confirmed' : 'target'} label={p.status === 'confirmed' ? 'Confirmed' : 'Exploring'} />
                </Card>
              ))}
            </StaggerChildren>
            <ModeGate show={['investor', 'builder']}>
              <ExpandableSection title={`All partnerships (${partnerships.items.length})`}>
                <StaggerChildren className={styles.partnershipsGrid}>
                  {partnerships.items.slice(3).map((p) => (
                    <Card
                      key={p.partner}
                      accentColor={p.status === 'confirmed' ? 'var(--color-confirmed)' : 'var(--color-voxl-gold)'}
                      hoverable
                    >
                      <div className={styles.partnerName}>{p.partner}</div>
                      <div className={styles.partnerType}>{p.type}</div>
                      <StatusBadge status={p.status === 'confirmed' ? 'confirmed' : 'target'} label={p.status === 'confirmed' ? 'Confirmed' : 'Exploring'} />
                      <div className={styles.partnerDetail}>{p.detail}</div>
                    </Card>
                  ))}
                </StaggerChildren>
              </ExpandableSection>
            </ModeGate>
          </div>
        </FadeSlideIn>

        {/* Milestone Timeline & Growth Chart (investor/builder only) */}
        <ModeGate show={['investor', 'builder']}>
          <FadeSlideIn>
            <div className={styles.timelineSection}>
              <h2 className={styles.sectionTitle}>Milestone Timeline</h2>
              <div className={styles.timeline}>
                <div className={styles.timelineLine} />
                {milestones_timeline.milestones.map((m, i) => {
                  const dotClass =
                    m.status === 'completed' ? styles.dotCompleted :
                    m.status === 'upcoming' ? styles.dotUpcoming : styles.dotTarget
                  return (
                    <div key={i} className={styles.timelineItem}>
                      <div className={`${styles.timelineDot} ${dotClass}`} />
                      <div className={styles.timelineDate}>{m.date}</div>
                      <div className={styles.timelineLabel}>{m.label}</div>
                    </div>
                  )
                })}
              </div>
            </div>
          </FadeSlideIn>

          <FadeSlideIn>
            <ExpandableSection title={growth_chart_placeholder.title}>
              <div className={styles.growthChart}>
                {growth_chart_placeholder.data_points.map((dp) => {
                  const maxDau = 100000
                  const height = dp.dau > 0 ? Math.max(10, (dp.dau / maxDau) * 140) : 4
                  return (
                    <div key={dp.phase} className={styles.growthBar}>
                      <div className={styles.growthBarValue}>{dp.label}</div>
                      <div
                        className={styles.growthBarFill}
                        style={{
                          height: `${height}px`,
                          background: 'var(--color-voxl-gold)',
                        }}
                      />
                      <div className={styles.growthBarLabel}>
                        {dp.phase}
                        <br />
                        {dp.revenue}
                      </div>
                    </div>
                  )
                })}
              </div>
            </ExpandableSection>
          </FadeSlideIn>
        </ModeGate>

        {/* Market Benchmarks (investor/builder) */}
        <ModeGate show={['investor', 'builder']}>
          <FadeSlideIn>
            <div>
              <h2 className={styles.sectionTitle}>{market_benchmarks.title}</h2>
              <div className={styles.benchmarksGrid}>
                {market_benchmarks.data.map((b) => (
                  <Card key={b.title} accentColor="var(--color-voxl-blue)" className={styles.benchmarkCard}>
                    <div className={styles.benchmarkTitle}>{b.title}</div>
                    <div className={styles.benchmarkValue}>{b.value}</div>
                    <div className={styles.benchmarkDetail}>{b.detail}</div>
                  </Card>
                ))}
              </div>
            </div>
          </FadeSlideIn>
        </ModeGate>
      </div>
    </SlideLayout>
  )
}
