import { useState } from 'react'
import { SlideLayout } from '@/components/layout/SlideLayout'
import { Card } from '@/components/ui/Card'
import { ModeGate } from '@/components/mode/ModeGate'
import { ExpandableSection } from '@/components/ui/ExpandableSection'
import { VideoCard } from '@/components/media/VideoCard'
import { StaggerChildren } from '@/components/animation/StaggerChildren'
import { FadeSlideIn } from '@/components/animation/FadeSlideIn'
import { SVGContainer } from '@/components/viz/shared/SVGContainer'
import { CitationTooltip } from '@/components/ui/CitationTooltip'
import { PixelImage } from '@/components/ui/PixelImage'
import { VoxelEditorMockup } from '@/components/media/mockups/VoxelEditorMockup'
import { MarketplaceMockup } from '@/components/media/mockups/MarketplaceMockup'
import data from '../../data/slide_06_solution_data.json'
import styles from './Slide06Solution.module.css'

const LAYER_COLORS = ['#FFD700', '#00CC66', '#9966FF']

/* ---- Inline SVG Icons for formula ---- */
function CubeIcon() {
  return (
    <svg viewBox="0 0 40 40" width="32" height="32">
      <polygon points="20,4 36,14 36,28 20,38 4,28 4,14" fill="none" stroke="var(--color-voxl-gold)" strokeWidth="2" />
      <line x1="20" y1="4" x2="20" y2="38" stroke="var(--color-voxl-gold)" strokeWidth="1" opacity="0.4" />
      <line x1="4" y1="14" x2="36" y2="14" stroke="var(--color-voxl-gold)" strokeWidth="1" opacity="0.4" />
    </svg>
  )
}

function GlyphIcon() {
  return (
    <svg viewBox="0 0 40 40" width="32" height="32">
      <circle cx="20" cy="20" r="14" fill="none" stroke="#00CC66" strokeWidth="2" />
      <line x1="20" y1="6" x2="20" y2="34" stroke="#00CC66" strokeWidth="1.5" />
      <line x1="6" y1="20" x2="34" y2="20" stroke="#00CC66" strokeWidth="1.5" />
      <circle cx="20" cy="20" r="4" fill="#00CC66" opacity="0.3" />
    </svg>
  )
}

function MarketplaceIcon() {
  return (
    <svg viewBox="0 0 40 40" width="32" height="32">
      <rect x="6" y="12" width="28" height="22" rx="3" fill="none" stroke="#9966FF" strokeWidth="2" />
      <rect x="10" y="16" width="8" height="6" rx="1" fill="#9966FF" opacity="0.2" />
      <rect x="22" y="16" width="8" height="6" rx="1" fill="#9966FF" opacity="0.2" />
      <rect x="10" y="26" width="8" height="4" rx="1" fill="#9966FF" opacity="0.2" />
      <rect x="22" y="26" width="8" height="4" rx="1" fill="#9966FF" opacity="0.2" />
      <path d="M14 6 L20 2 L26 6" fill="none" stroke="#9966FF" strokeWidth="2" />
    </svg>
  )
}

function WorldIcon() {
  return (
    <svg viewBox="0 0 48 48" width="40" height="40">
      <circle cx="24" cy="24" r="18" fill="none" stroke="var(--color-voxl-gold)" strokeWidth="2" />
      <ellipse cx="24" cy="24" rx="10" ry="18" fill="none" stroke="var(--color-voxl-gold)" strokeWidth="1" opacity="0.5" />
      <line x1="6" y1="24" x2="42" y2="24" stroke="var(--color-voxl-gold)" strokeWidth="1" opacity="0.5" />
      <line x1="10" y1="14" x2="38" y2="14" stroke="var(--color-voxl-gold)" strokeWidth="0.8" opacity="0.3" />
      <line x1="10" y1="34" x2="38" y2="34" stroke="var(--color-voxl-gold)" strokeWidth="0.8" opacity="0.3" />
    </svg>
  )
}

/* ---- Video path mappings ---- */
const VIDEO_PATHS: Record<string, { videos: { src: string; title: string }[]; color: string; label: string }> = {
  voxl_studio: {
    label: 'Creation Layer',
    color: '#FFD700',
    videos: [
      { src: '/assets/videos/web_exp_1_720p.mp4', title: 'Web Builder Experience' },
      { src: '/assets/videos/ar_street_720p.mp4', title: 'Boxy AR Demo' },
    ],
  },
  voxl_runtime: {
    label: 'Experience Layer',
    color: '#00CC66',
    videos: [
      { src: '/assets/videos/hero_loop_720p.mp4', title: 'Welcome to VOXL' },
      { src: '/assets/videos/vr_racer_720p.mp4', title: 'VR Racing World' },
    ],
  },
  asset_graph: {
    label: 'Economy Layer',
    color: '#9966FF',
    videos: [
      { src: '/assets/videos/mech_mint_720p.mp4', title: 'Mech Showcase - Mint' },
      { src: '/assets/videos/mech_orange_720p.mp4', title: 'Mech Showcase - Orange' },
    ],
  },
}

export function Slide06Solution() {
  const [activeLayer, setActiveLayer] = useState<string | null>(null)

  const layers = data.stack_layers
  const flywheel = data.economic_flywheel

  const toggleLayer = (id: string) => {
    setActiveLayer(activeLayer === id ? null : id)
  }

  return (
    <SlideLayout className={styles.slide}>
      {/* Section 1: Hero Formula */}
      <div className={styles.heroSection}>
        <FadeSlideIn>
          <h1 className={styles.heroHeadline}>{data.hero_formula.tagline}</h1>
        </FadeSlideIn>

        <StaggerChildren staggerMs={300} className={styles.formulaBar}>
          <div className={styles.formulaNode}>
            <div className={styles.formulaNodeIcon}><CubeIcon /></div>
            <span className={styles.formulaNodeLabel}>Simple Objects</span>
          </div>
          <span className={styles.formulaOperator}>+</span>
          <div className={styles.formulaNode}>
            <div className={styles.formulaNodeIcon}><GlyphIcon /></div>
            <span className={styles.formulaNodeLabel}>Simple Rules</span>
          </div>
          <span className={styles.formulaOperator}>+</span>
          <div className={styles.formulaNode}>
            <div className={styles.formulaNodeIcon}><MarketplaceIcon /></div>
            <span className={styles.formulaNodeLabel}>Social Marketplace</span>
          </div>
          <span className={styles.formulaOperator}>=</span>
          <div className={styles.formulaNode}>
            <div className={styles.formulaNodeIconResult}><WorldIcon /></div>
            <span className={styles.formulaNodeLabel}>Infinite Games</span>
          </div>
        </StaggerChildren>

        <ModeGate show="investor">
          <FadeSlideIn delay={1}>
            <div style={{ marginTop: 'var(--space-md)' }}>
              <CitationTooltip source="voxl_pitch.pdf p10">
                Source: p10 -- "One Formula"
              </CitationTooltip>
            </div>
          </FadeSlideIn>
        </ModeGate>
      </div>

      {/* Section 1.5: What Are Voxels? */}
      <div className={styles.voxelExplainSection}>
        <div className={styles.voxelExplainGrid}>
          <div className={styles.voxelExplainImage}>
            <PixelImage
              src="/assets/renders/robot_yellow.webp"
              alt="Voxel robot character"
              className={styles.voxelRenderImg}
            />
          </div>
          <div className={styles.voxelExplainText}>
            <h2 className={styles.voxelExplainTitle}>What is a Voxel?</h2>
            <p className={styles.voxelExplainBody}>
              A voxel is a 3D pixel — a small cube that, when stacked and colored, can represent anything from characters to entire worlds. Just as pixels form 2D images, voxels form 3D objects that are simple to create, easy to remix, and endlessly composable.
            </p>
            <p className={styles.voxelExplainBody}>
              VOXL makes voxel creation accessible to everyone. Build a character in 5 minutes, attach behaviors with glyphs, and publish to a marketplace where others can buy, remix, and earn royalties.
            </p>
          </div>
        </div>
        <div className={styles.voxelMockupArea}>
          <VoxelEditorMockup />
        </div>
      </div>

      {/* Section 2: 3-Layer Interactive Stack */}
      <div className={styles.stackSection}>
        <h2 className={styles.stackSectionTitle}>The VOXL Stack</h2>

        <div className={styles.stackLayers}>
          {layers.map((layer, i) => {
            const isOpen = activeLayer === layer.id
            return (
              <div
                key={layer.id}
                className={isOpen ? styles.layerBarActive : styles.layerBar}
                style={{
                  borderLeftColor: LAYER_COLORS[i],
                  boxShadow: isOpen ? `inset 4px 0 12px ${LAYER_COLORS[i]}40` : undefined,
                }}
                onClick={() => toggleLayer(layer.id)}
              >
                <div className={styles.layerHeader}>
                  <div>
                    <div className={styles.layerHeaderLeft}>
                      <span className={styles.layerNumber}>{layer.layer_number}</span>
                      <span className={styles.layerName}>{layer.label}</span>
                      <span className={styles.layerSubtitle}>{layer.subtitle}</span>
                    </div>
                    <div className={styles.layerOneLiner}>{layer.one_liner}</div>
                  </div>
                  <span className={isOpen ? styles.layerChevronOpen : styles.layerChevron}>
                    ▸
                  </span>
                </div>

                {isOpen && (
                  <div className={styles.layerContent} onClick={(e) => e.stopPropagation()}>
                    <p className={styles.layerDescription}>{layer.description}</p>

                    <div className={styles.subComponentsGrid}>
                      {layer.sub_components.map((sub) => (
                        <Card key={sub.name} className={styles.subCard} accentColor={LAYER_COLORS[i]}>
                          <h4 className={styles.subCardName}>{sub.name}</h4>
                          <p className={styles.subCardDesc}>{sub.description}</p>
                          {'properties' in sub && Array.isArray((sub as Record<string, unknown>).properties) && (
                            <ul className={styles.subCardProps}>
                              {((sub as Record<string, unknown>).properties as Array<{ label: string; detail: string }>).map((p, j) => (
                                <li key={j} className={styles.subCardProp}>
                                  <span className={styles.subCardPropLabel}>{p.label}: </span>
                                  {p.detail}
                                </li>
                              ))}
                            </ul>
                          )}
                          {'key_concepts' in sub && Array.isArray((sub as Record<string, unknown>).key_concepts) && (
                            <ul className={styles.subCardProps}>
                              {((sub as Record<string, unknown>).key_concepts as Array<{ label: string; detail: string }>).map((k, j) => (
                                <li key={j} className={styles.subCardProp}>
                                  <span className={styles.subCardPropLabel}>{k.label}: </span>
                                  {k.detail}
                                </li>
                              ))}
                            </ul>
                          )}
                          {'key_features' in sub && Array.isArray((sub as Record<string, unknown>).key_features) && (
                            <ul className={styles.subCardProps}>
                              {((sub as Record<string, unknown>).key_features as Array<string>).map((f, j) => (
                                <li key={j} className={styles.subCardProp}>{f}</li>
                              ))}
                            </ul>
                          )}
                          {'capabilities' in sub && Array.isArray((sub as Record<string, unknown>).capabilities) && (
                            <ul className={styles.subCardProps}>
                              {((sub as Record<string, unknown>).capabilities as Array<string>).map((c, j) => (
                                <li key={j} className={styles.subCardProp}>{c}</li>
                              ))}
                            </ul>
                          )}
                        </Card>
                      ))}
                    </div>

                    <span className={styles.solvesBadge}>{layer.solves_pain}</span>

                    {i === 2 && (
                      <div className={styles.layerMockup}>
                        <MarketplaceMockup />
                      </div>
                    )}

                    <ModeGate show="investor">
                      <ExpandableSection title="Key Quote">
                        {data.key_quotes_for_investor_mode
                          .filter((_, qi) => qi === i)
                          .map((q, qi) => (
                            <div key={qi} style={{
                              fontFamily: 'var(--font-body)',
                              fontStyle: 'italic',
                              fontSize: '0.85rem',
                              color: 'var(--text-secondary)',
                              padding: 'var(--space-sm)',
                              borderLeft: '3px solid var(--color-voxl-blue)',
                              background: 'var(--surface)',
                              borderRadius: 'var(--radius)',
                            }}>
                              "{q.quote}"
                              <span style={{
                                display: 'block',
                                fontStyle: 'normal',
                                fontFamily: 'var(--font-micro)',
                                fontSize: '0.7rem',
                                color: 'var(--muted)',
                                marginTop: 'var(--space-xs)',
                              }}>
                                {q.source}
                              </span>
                            </div>
                          ))}
                      </ExpandableSection>
                    </ModeGate>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Section 3: Video Demo Cards */}
      <div className={styles.videosSection}>
        <h2 className={styles.videosSectionTitle}>See It In Action</h2>

        {Object.entries(VIDEO_PATHS).map(([key, group]) => (
          <div key={key} className={styles.videoGroup}>
            <span
              className={styles.videoGroupLabel}
              style={{ background: group.color }}
            >
              {group.label}
            </span>
            <div className={styles.videoGrid}>
              {group.videos.map((v) => (
                <VideoCard key={v.src} src={v.src} title={v.title} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Section 4: Economic Flywheel */}
      <div className={styles.flywheelSection}>
        <h2 className={styles.flywheelTitle}>The Economic Flywheel</h2>

        <SVGContainer width="100%" height={380} viewBox="0 0 600 380">
          {/* Triangle: 3 nodes */}
          {flywheel.three_pillars.map((pillar, i) => {
            const positions = [
              { x: 300, y: 70 },   // top: Voxels
              { x: 500, y: 300 },  // bottom-right: Marketplace
              { x: 100, y: 300 },  // bottom-left: Blueprints
            ]
            const colors = ['#FFD700', '#9966FF', '#00CC66']
            const pos = positions[i]

            return (
              <g key={pillar.number}>
                <circle cx={pos.x} cy={pos.y} r="58" fill="var(--surface)" stroke={colors[i]} strokeWidth="3" />
                <text x={pos.x} y={pos.y - 8} textAnchor="middle" fontFamily="var(--font-pixel)" fontSize="16" fill="var(--text)">
                  {pillar.name}
                </text>
                <text x={pos.x} y={pos.y + 12} textAnchor="middle" fontFamily="var(--font-body)" fontSize="12" fill="var(--muted)">
                  {i === 0 ? '5 min to create' : i === 1 ? 'Knowledge + Motivation' : 'Content Compounds'}
                </text>
              </g>
            )
          })}

          {/* Connecting arrows */}
          <defs>
            <marker id="fly-arrow" viewBox="0 0 10 7" refX="10" refY="3.5" markerWidth="8" markerHeight="6" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="var(--color-voxl-blue)" />
            </marker>
          </defs>
          {/* Top -> Bottom-Right */}
          <line x1="340" y1="112" x2="460" y2="258" stroke="var(--color-voxl-blue)" strokeWidth="2.5" markerEnd="url(#fly-arrow)" strokeDasharray="8 5" />
          {/* Bottom-Right -> Bottom-Left */}
          <line x1="440" y1="305" x2="160" y2="305" stroke="var(--color-voxl-blue)" strokeWidth="2.5" markerEnd="url(#fly-arrow)" strokeDasharray="8 5" />
          {/* Bottom-Left -> Top */}
          <line x1="140" y1="258" x2="260" y2="112" stroke="var(--color-voxl-blue)" strokeWidth="2.5" markerEnd="url(#fly-arrow)" strokeDasharray="8 5" />

          {/* Center text */}
          <text x="300" y="210" textAnchor="middle" fontFamily="var(--font-pixel)" fontSize="16" fill="var(--color-voxl-blue)">
            Economic Flywheel
          </text>
        </SVGContainer>

        <p className={styles.flywheelTagline}>{flywheel.tagline}</p>
      </div>
    </SlideLayout>
  )
}
