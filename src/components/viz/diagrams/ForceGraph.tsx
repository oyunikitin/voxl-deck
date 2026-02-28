import { useState } from 'react'
import { SVGContainer } from '../shared/SVGContainer'
import styles from './ForceGraph.module.css'

interface GraphNode {
  id: string
  label: string
  x: number
  y: number
  color: string
  size?: number
  image?: string
}

interface GraphEdge {
  source: string
  target: string
  label?: string
  royaltyPct?: number
}

interface ForceGraphProps {
  nodes: GraphNode[]
  edges: GraphEdge[]
  width?: number
  height?: number
  className?: string
  onNodeClick?: (id: string) => void
  selectedNode?: string | null
}

export function ForceGraph({
  nodes,
  edges,
  width = 600,
  height = 400,
  className,
  onNodeClick,
  selectedNode,
}: ForceGraphProps) {
  const [hovered, setHovered] = useState<string | null>(null)
  const nodeMap = new Map(nodes.map((n) => [n.id, n]))

  return (
    <div className={className}>
      <SVGContainer width="100%" height={height} viewBox={`0 0 ${width} ${height}`}>
        <defs>
          <marker id="fg-arrow" viewBox="0 0 10 7" refX="10" refY="3.5" markerWidth="6" markerHeight="5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="var(--muted)" />
          </marker>
        </defs>

        {/* Edges */}
        {edges.map((edge, i) => {
          const source = nodeMap.get(edge.source)
          const target = nodeMap.get(edge.target)
          if (!source || !target) return null

          const sr = (source.size || 24) + 6
          const dx = target.x - source.x
          const dy = target.y - source.y
          const dist = Math.sqrt(dx * dx + dy * dy)

          return (
            <g key={i}>
              <line
                x1={source.x + (dx / dist) * sr}
                y1={source.y + (dy / dist) * sr}
                x2={target.x - (dx / dist) * sr}
                y2={target.y - (dy / dist) * sr}
                stroke="var(--border)"
                strokeWidth={1.5}
                markerEnd="url(#fg-arrow)"
              />
              {edge.label && (
                <text
                  x={(source.x + target.x) / 2}
                  y={(source.y + target.y) / 2 - 6}
                  textAnchor="middle"
                  className={styles.edgeLabel}
                >
                  {edge.label}
                </text>
              )}
            </g>
          )
        })}

        {/* Nodes */}
        {nodes.map((node) => {
          const r = node.size || 24
          const isActive = selectedNode === node.id || hovered === node.id

          return (
            <g
              key={node.id}
              onMouseEnter={() => setHovered(node.id)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => onNodeClick?.(node.id)}
              style={{ cursor: onNodeClick ? 'pointer' : 'default' }}
            >
              <circle
                cx={node.x}
                cy={node.y}
                r={r}
                fill={node.color}
                stroke={isActive ? 'var(--text)' : 'var(--border)'}
                strokeWidth={isActive ? 2 : 1}
                opacity={0.85}
              />
              <text
                x={node.x}
                y={node.y + r + 16}
                textAnchor="middle"
                className={styles.nodeLabel}
              >
                {node.label}
              </text>
            </g>
          )
        })}
      </SVGContainer>
    </div>
  )
}
