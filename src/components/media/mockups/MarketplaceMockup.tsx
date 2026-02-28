import { useState } from 'react'
import styles from './MarketplaceMockup.module.css'
import { cn } from '@/utils/format'

interface MarketplaceMockupProps {
  className?: string
}

const FILTER_OPTIONS = ['All', 'Worlds', 'Characters', 'Items', 'Blueprints'] as const

const ASSETS = [
  { name: 'Cyber Mech',    creator: 'neon.voxl',   price: '250 V$',  free: false, remixes: 34, color: '#008CFF',  type: 'Characters' },
  { name: 'Desert Island',  creator: 'sandy.voxl',  price: '500 V$',  free: false, remixes: 12, color: '#F39C12',  type: 'Worlds' },
  { name: 'Pixel Sword',    creator: 'forge.voxl',  price: 'Free',    free: true,  remixes: 89, color: '#E74C3C',  type: 'Items' },
  { name: 'Neon Cityscape', creator: 'alice.voxl',  price: '1,200 V$', free: false, remixes: 7,  color: '#9966FF', type: 'Worlds' },
  { name: 'Forest Shrine',  creator: 'moss.voxl',   price: 'Free',    free: true,  remixes: 45, color: '#00CC66',  type: 'Blueprints' },
  { name: 'Space Cruiser',  creator: 'astro.voxl',  price: '800 V$',  free: false, remixes: 21, color: '#7FDFDF',  type: 'Items' },
]

const TRENDING = [
  { name: 'alice.voxl',  earnings: '$2,450', color: '#9966FF' },
  { name: 'neon.voxl',   earnings: '$1,820', color: '#008CFF' },
  { name: 'forge.voxl',  earnings: '$1,340', color: '#E74C3C' },
  { name: 'sandy.voxl',  earnings: '$980',   color: '#F39C12' },
  { name: 'moss.voxl',   earnings: '$670',   color: '#00CC66' },
]

export function MarketplaceMockup({ className }: MarketplaceMockupProps) {
  const [activeFilter, setActiveFilter] = useState<string>('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedAsset, setSelectedAsset] = useState<string | null>(null)

  const filteredAssets = ASSETS.filter((a) => {
    const matchesFilter = activeFilter === 'All' || a.type === activeFilter
    const matchesSearch = !searchQuery || a.name.toLowerCase().includes(searchQuery.toLowerCase()) || a.creator.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesFilter && matchesSearch
  })

  return (
    <div className={cn(styles.wrapper, className)}>
      {/* ── Top nav ── */}
      <div className={styles.topNav}>
        <span className={styles.logo}>VOXL Marketplace</span>
        <input
          className={styles.searchBar}
          placeholder="Search assets, creators, worlds..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <div className={styles.filters}>
          {FILTER_OPTIONS.map((f) => (
            <button
              key={f}
              className={cn(styles.chip, activeFilter === f && styles.chipActive)}
              onClick={() => setActiveFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* ── Body ── */}
      <div className={styles.body}>
        {/* Card grid */}
        <div className={styles.cardGrid}>
          {filteredAssets.map((a) => (
            <div
              key={a.name}
              className={cn(styles.card, selectedAsset === a.name && styles.cardSelected)}
              onClick={() => setSelectedAsset(selectedAsset === a.name ? null : a.name)}
            >
              <div className={styles.cardThumb} style={{ background: a.color }}>
                <div className={styles.cardThumbInner} />
              </div>
              <div className={styles.cardBody}>
                <span className={styles.cardName}>{a.name}</span>
                <span className={styles.cardCreator}>by {a.creator}</span>
                <div className={styles.cardMeta}>
                  <span className={cn(styles.priceBadge, a.free && styles.priceFree)}>
                    {a.price}
                  </span>
                  <span className={styles.remixCount}>{a.remixes} remixes</span>
                </div>
                {selectedAsset === a.name && (
                  <div className={styles.cardActions}>
                    <button className={styles.buyBtn}>{a.free ? 'Get Free' : 'Buy Now'}</button>
                    <button className={styles.remixBtn}>Remix</button>
                  </div>
                )}
              </div>
            </div>
          ))}
          {filteredAssets.length === 0 && (
            <div className={styles.emptyState}>No assets match your search</div>
          )}
        </div>

        {/* Right sidebar */}
        <div className={styles.rightSidebar}>
          <div className={styles.sidebarTitle}>Trending Creators</div>
          {TRENDING.map((c, i) => (
            <div key={c.name} className={styles.creatorRow}>
              <span className={styles.rank}>#{i + 1}</span>
              <div className={styles.avatar} style={{ background: c.color }} />
              <div className={styles.creatorInfo}>
                <span className={styles.creatorName}>{c.name}</span>
                <span className={styles.creatorEarnings}>{c.earnings}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
