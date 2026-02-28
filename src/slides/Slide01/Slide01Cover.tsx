import { useMemo, useRef, useCallback, useState } from 'react'
import { SlideLayout } from '@/components/layout/SlideLayout'
import { ScanlineOverlay } from '@/components/layout/ScanlineOverlay'
import { VoxlLogo } from '@/components/ui/VoxlLogo'
import { PixelImage } from '@/components/ui/PixelImage'
import { LazyVideo } from '@/components/media/LazyVideo'
import { VideoLightbox } from '@/components/media/VideoLightbox'
import { ModeGate } from '@/components/mode/ModeGate'
import { useMode } from '@/context/ModeContext'
import data from '../../data/slide_01_assets.json'
import styles from './Slide01Cover.module.css'

function generateStars(count: number) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 60}%`,
    delay: `${(Math.random() * 4).toFixed(1)}s`,
    duration: `${(2 + Math.random() * 3).toFixed(1)}s`,
    size: Math.random() > 0.7 ? 4 : Math.random() > 0.4 ? 3 : 2,
  }))
}

export function Slide01Cover() {
  const { isPresenter } = useMode()
  const stars = useMemo(() => generateStars(40), [])
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [muted, setMuted] = useState(true)

  const tagline = data.pdf_extracted.tagline
  const footer = data.pdf_extracted.footer_text
  const stage = `${data.stage}`
  const thesis = data.thesis

  const toggleMute = useCallback(() => {
    setMuted((prev) => !prev)
  }, [])

  return (
    <SlideLayout variant="hero">
      <div className={styles.hero}>
        {/* Background image */}
        <PixelImage
          src="/assets/images/cover_bg.webp"
          alt="VOXL cover — voxel mech scene with starry night sky"
          className={styles.heroBg}
        />

        {/* Scanline overlay */}
        <div className={styles.scanline}>
          <ScanlineOverlay opacity={0.1} />
        </div>

        {/* Stars layer */}
        <div className={styles.starsLayer} aria-hidden="true">
          {stars.map((s) => (
            <div
              key={s.id}
              className={styles.star}
              style={{
                left: s.left,
                top: s.top,
                width: s.size,
                height: s.size,
                animationDelay: s.delay,
                animationDuration: s.duration,
              }}
            />
          ))}
        </div>

        {/* Logo + tagline */}
        <div className={styles.heroCenter}>
          <VoxlLogo variant="white" size={160} />
          <p className={styles.tagline}>{tagline}</p>
          <p className={styles.stage}>{stage}</p>
        </div>

        {/* Hero video card */}
        <ModeGate hide="presenter">
          <div className={styles.videoSection}>
            <VideoLightbox src="/assets/videos/hero_loop_720p.mp4">
              <div className={styles.videoCard}>
                <LazyVideo
                  src="/assets/videos/hero_loop_720p.mp4"
                  autoPlay
                  loop
                  muted={muted}
                />
                <button
                  className={styles.muteBtn}
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleMute()
                  }}
                  aria-label={muted ? 'Unmute video' : 'Mute video'}
                >
                  {muted ? '🔇' : '🔊'}
                </button>
              </div>
            </VideoLightbox>
          </div>
        </ModeGate>

        {/* Presenter mode: large CTA + video prominent */}
        <ModeGate show="presenter">
          <div className={styles.videoSection}>
            <div className={styles.videoCard}>
              <LazyVideo
                src="/assets/videos/hero_loop_720p.mp4"
                autoPlay
                loop
                muted
              />
            </div>
          </div>
          <button className={styles.presenterCta}>Start Presentation</button>
        </ModeGate>

        {/* Investor mode floating card */}
        <ModeGate show="investor">
          <div className={styles.modeCard}>
            <p className={styles.modeCardTitle}>{stage}</p>
            <p className={styles.modeCardBody}>{thesis}</p>
            <a href="#/summary" className={styles.ctaButton}>
              View Deck &rarr;
            </a>
          </div>
        </ModeGate>

        {/* Builder mode floating card */}
        <ModeGate show="builder">
          <div className={styles.modeCard}>
            <p className={styles.modeCardTitle}>For Builders</p>
            <p className={styles.modeCardBody}>
              Build voxel assets. Ship across games. Earn royalties.
            </p>
            <a
              href="https://voxl.gg/build"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ctaButton}
            >
              Start Building &rarr;
            </a>
          </div>
        </ModeGate>

        {/* Decorative voxel render */}
        <div className={styles.renderDecoration}>
          <PixelImage
            src="/assets/renders/mech_yellow_scaffold.webp"
            alt="VOXL mech"
            className={styles.renderImg}
          />
        </div>

        {/* Confidential footer */}
        <p className={styles.confidential}>{footer}</p>
      </div>
    </SlideLayout>
  )
}
