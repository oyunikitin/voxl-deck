import { useState } from 'react'
import { SVGContainer } from '../shared/SVGContainer'
import styles from './FlywheelDiagram.module.css'

interface FlywheelNode {
  id: string
  label: string
  metric?: string
  color: string
}

interface FlywheelDiagramProps {
  nodes: FlywheelNode[]
  size?: number
  className?: string
  activeNode?: string | null
  onNodeClick?: (id: string) => void
}

export function FlywheelDiagram({
  nodes,
  size = 520,
  className,
  activeNode,
  onNodeClick,
}: FlywheelDiagramProps) {
  const [hovered, setHovered] = useState<string | null>(null)
  const cx = size / 2
  const cy = size / 2
  const r = size / 2 - 70
  const nodeR = 52

  const positions = nodes.map((_, i) => {
    const angle = (i / nodes.length) * Math.PI * 2 - Math.PI / 2
    return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) }
  })

  return (
    <div className={className}>
      <SVGContainer width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {/* Arrows between nodes */}
        {nodes.map((_, i) => {
          const next = (i + 1) % nodes.length
          const p1 = positions[i]
          const p2 = positions[next]
          const dx = p2.x - p1.x
          const dy = p2.y - p1.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          const sx = p1.x + (dx / dist) * (nodeR + 10)
          const sy = p1.y + (dy / dist) * (nodeR + 10)
          const ex = p2.x - (dx / dist) * (nodeR + 10)
          const ey = p2.y - (dy / dist) * (nodeR + 10)

          const mx = (sx + ex) / 2
          const my = (sy + ey) / 2
          const perpX = -(ey - sy) * 0.15
          const perpY = (ex - sx) * 0.15
          const ctrl = { x: mx + perpX, y: my + perpY }

          return (
            <g key={`arrow-${i}`}>
              <path
                d={`M ${sx} ${sy} Q ${ctrl.x} ${ctrl.y} ${ex} ${ey}`}
                fill="none"
                stroke="var(--border)"
                strokeWidth={2.5}
                strokeDasharray="8 5"
                style={{ animation: 'dashFlow 1.5s linear infinite' }}
              />
              {/* Arrow tip */}
              <circle cx={ex} cy={ey} r={4} fill="var(--border)" />
            </g>
          )
        })}

        {/* Nodes */}
        {nodes.map((node, i) => {
          const pos = positions[i]
          const isActive = activeNode === node.id || hovered === node.id

          return (
            <g
              key={node.id}
              onMouseEnter={() => setHovered(node.id)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => onNodeClick?.(node.id)}
              style={{ cursor: onNodeClick ? 'pointer' : 'default' }}
            >
              {isActive && (
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={nodeR + 4}
                  fill="none"
                  stroke={node.color}
                  strokeWidth={2}
                  opacity={0.3}
                />
              )}
              <circle
                cx={pos.x}
                cy={pos.y}
                r={nodeR}
                fill={isActive ? node.color : 'var(--surface)'}
                stroke={node.color}
                strokeWidth={isActive ? 3 : 2}
              />
              <text
                x={pos.x}
                y={node.metric ? pos.y - 4 : pos.y + 2}
                textAnchor="middle"
                className={styles.nodeLabel}
                fill={isActive ? 'white' : 'var(--text)'}
              >
                {node.label}
              </text>
              {node.metric && (
                <text
                  x={pos.x}
                  y={pos.y + 16}
                  textAnchor="middle"
                  className={styles.nodeMetric}
                  fill={isActive ? 'rgba(255,255,255,0.8)' : 'var(--muted)'}
                >
                  {node.metric}
                </text>
              )}
            </g>
          )
        })}

        {/* Center label */}
        <text x={cx} y={cy + 4} textAnchor="middle" className={styles.centerLabel}>
          FLYWHEEL
        </text>
      </SVGContainer>
    </div>
  )
}
