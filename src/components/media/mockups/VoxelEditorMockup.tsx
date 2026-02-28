import { useState, useCallback } from 'react'
import styles from './VoxelEditorMockup.module.css'
import { cn } from '@/utils/format'

interface VoxelEditorMockupProps {
  className?: string
}

const PALETTE_COLORS = [
  '#008CFF', '#FFD700', '#7FDFDF', '#FF6B35',
  '#00CC66', '#9966FF', '#E74C3C', '#F39C12',
  '#1a1a2e', '#FF69B4', '#4DA6FF', '#FFFFFF',
]

const TOOLS = ['Brush', 'Eraser', 'Fill', 'Export'] as const
type Tool = typeof TOOLS[number]

const LAYERS = [
  { name: 'Ground', color: '#00CC66' },
  { name: 'Character', color: '#008CFF' },
  { name: 'Props', color: '#FFD700' },
]

/* Default filled cells — a robot/character shape */
const DEFAULT_CELLS: Record<number, string> = {
  13: '#008CFF', 14: '#008CFF', 15: '#008CFF', 16: '#008CFF',
  23: '#008CFF', 24: '#FFD700', 25: '#FFD700', 26: '#008CFF',
  33: '#008CFF', 34: '#008CFF', 35: '#008CFF', 36: '#008CFF',
  43: '#7FDFDF', 44: '#7FDFDF', 45: '#7FDFDF', 46: '#7FDFDF',
  53: '#7FDFDF', 54: '#7FDFDF', 55: '#7FDFDF', 56: '#7FDFDF',
  63: '#7FDFDF', 64: '#7FDFDF', 65: '#7FDFDF', 66: '#7FDFDF',
  42: '#008CFF', 47: '#008CFF',
  52: '#008CFF', 57: '#008CFF',
  73: '#9966FF', 74: '#9966FF', 75: '#9966FF', 76: '#9966FF',
  84: '#9966FF', 85: '#9966FF',
  92: '#00CC66', 93: '#00CC66', 94: '#00CC66', 95: '#00CC66',
  96: '#00CC66', 97: '#00CC66',
}

export function VoxelEditorMockup({ className }: VoxelEditorMockupProps) {
  const [activeColor, setActiveColor] = useState(0)
  const [activeTool, setActiveTool] = useState<Tool>('Brush')
  const [activeLayer, setActiveLayer] = useState(1)
  const [cells, setCells] = useState<Record<number, string>>({ ...DEFAULT_CELLS })
  const [isDrawing, setIsDrawing] = useState(false)

  const filledCount = Object.keys(cells).length

  const handleCellInteraction = useCallback((i: number) => {
    setCells((prev) => {
      const next = { ...prev }
      if (activeTool === 'Eraser') {
        delete next[i]
      } else if (activeTool === 'Brush' || activeTool === 'Fill') {
        next[i] = PALETTE_COLORS[activeColor]
      }
      return next
    })
  }, [activeTool, activeColor])

  const handleClear = () => setCells({})
  const handleReset = () => setCells({ ...DEFAULT_CELLS })

  return (
    <div className={cn(styles.wrapper, className)}>
      {/* ── Toolbar ── */}
      <div className={styles.toolbar}>
        <span className={styles.logo}>VOXL Editor</span>
        {TOOLS.map((t) => (
          <button
            key={t}
            className={cn(styles.toolBtn, activeTool === t && styles.toolBtnActive)}
            onClick={() => setActiveTool(t)}
          >
            {t}
          </button>
        ))}
      </div>

      {/* ── Body ── */}
      <div className={styles.body}>
        {/* Left sidebar */}
        <div className={styles.leftSidebar}>
          <div>
            <div className={styles.panelTitle}>Palette</div>
            <div className={styles.colorGrid}>
              {PALETTE_COLORS.map((c, i) => (
                <button
                  key={i}
                  className={cn(styles.colorSwatch, activeColor === i && styles.colorSwatchActive)}
                  style={{ background: c }}
                  onClick={() => {
                    setActiveColor(i)
                    if (activeTool === 'Eraser') setActiveTool('Brush')
                  }}
                  aria-label={`Select color ${c}`}
                />
              ))}
            </div>
          </div>
          <div>
            <div className={styles.panelTitle}>Layers</div>
            <div className={styles.layerList}>
              {LAYERS.map((l, i) => (
                <button
                  key={l.name}
                  className={cn(styles.layerItem, activeLayer === i && styles.layerItemActive)}
                  onClick={() => setActiveLayer(i)}
                >
                  <span className={styles.layerDot} style={{ background: l.color }} />
                  {l.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Center canvas */}
        <div className={styles.canvasArea}>
          <div
            className={cn(styles.voxelGrid, activeTool === 'Eraser' && styles.voxelGridEraser)}
            onMouseLeave={() => setIsDrawing(false)}
          >
            {Array.from({ length: 100 }, (_, i) => {
              const color = cells[i]
              return (
                <div
                  key={i}
                  className={cn(styles.cell, color && styles.cellFilled)}
                  style={color ? { background: color } : undefined}
                  onMouseDown={(e) => {
                    e.preventDefault()
                    setIsDrawing(true)
                    handleCellInteraction(i)
                  }}
                  onMouseEnter={() => {
                    if (isDrawing) handleCellInteraction(i)
                  }}
                  onMouseUp={() => setIsDrawing(false)}
                />
              )
            })}
          </div>
        </div>

        {/* Right sidebar */}
        <div className={styles.rightSidebar}>
          <div className={styles.panelTitle}>Properties</div>
          <div className={styles.propField}>
            <span className={styles.propLabel}>Name</span>
            <div className={styles.propInput}>Pixel Robot</div>
          </div>
          <div className={styles.propField}>
            <span className={styles.propLabel}>Size</span>
            <div className={styles.propInput}>10 x 10 x 10</div>
          </div>
          <div className={styles.propField}>
            <span className={styles.propLabel}>Voxels</span>
            <div className={styles.propInput}>{filledCount} filled</div>
          </div>
          <div className={styles.propField}>
            <span className={styles.propLabel}>Color</span>
            <div className={styles.propInput} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className={styles.activeColorPreview} style={{ background: PALETTE_COLORS[activeColor] }} />
              {PALETTE_COLORS[activeColor]}
            </div>
          </div>
          <div className={styles.actionButtons}>
            <button className={styles.actionBtn} onClick={handleClear}>Clear All</button>
            <button className={styles.actionBtn} onClick={handleReset}>Reset</button>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className={styles.bottomBar}>
        <span className={styles.statusText}>
          {activeTool === 'Eraser' ? 'Click cells to erase' : 'Click & drag to paint'}
        </span>
        <button className={styles.publishBtn}>Publish to Marketplace</button>
      </div>
    </div>
  )
}
