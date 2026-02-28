import { SVGContainer } from '../shared/SVGContainer'
import styles from './FlowDiagram.module.css'

interface FlowNode {
  id: string
  label: string
  sublabel?: string
  x: number
  y: number
  color?: string
  icon?: string
}

interface FlowEdge {
  from: string
  to: string
  label?: string
  color?: string
  broken?: boolean
}

interface FlowDiagramProps {
  nodes: FlowNode[]
  edges: FlowEdge[]
  width?: number
  height?: number
  className?: string
}

export function FlowDiagram({ nodes, edges, width = 800, height = 200, className }: FlowDiagramProps) {
  const nodeMap = new Map(nodes.map((n) => [n.id, n]))
  const nodeW = 120
  const nodeH = 70

  return (
    <div className={className}>
      <SVGContainer width="100%" height={height} viewBox={`0 0 ${width} ${height}`}>
        <defs>
          <marker id="arrowHead" viewBox="0 0 10 7" refX="10" refY="3.5" markerWidth="8" markerHeight="6" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="var(--muted)" />
          </marker>
          <marker id="arrowHeadGreen" viewBox="0 0 10 7" refX="10" refY="3.5" markerWidth="8" markerHeight="6" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="var(--color-heal)" />
          </marker>
        </defs>

        {/* Edges */}
        {edges.map((edge, i) => {
          const from = nodeMap.get(edge.from)
          const to = nodeMap.get(edge.to)
          if (!from || !to) return null

          const x1 = from.x + nodeW / 2
          const y1 = from.y + nodeH / 2
          const x2 = to.x + nodeW / 2
          const y2 = to.y + nodeH / 2

          // Adjust for node boundaries
          const dx = x2 - x1
          const dy = y2 - y1
          const dist = Math.sqrt(dx * dx + dy * dy)
          const sx = x1 + (dx / dist) * (nodeW / 2 + 5)
          const sy = y1 + (dy / dist) * (nodeH / 2 + 5)
          const ex = x2 - (dx / dist) * (nodeW / 2 + 10)
          const ey = y2 - (dy / dist) * (nodeH / 2 + 10)

          if (edge.broken) {
            const mx = (sx + ex) / 2
            const my = (sy + ey) / 2
            return (
              <g key={i}>
                <line x1={sx} y1={sy} x2={mx - 10} y2={my} stroke="var(--color-break)" strokeWidth={2} strokeDasharray="6 4" />
                <text x={mx} y={my - 4} textAnchor="middle" fill="var(--color-break)" fontSize={16}>✗</text>
                <line x1={mx + 10} y1={my} x2={ex} y2={ey} stroke="var(--color-break)" strokeWidth={2} strokeDasharray="6 4" opacity={0.4} />
              </g>
            )
          }

          return (
            <line
              key={i}
              x1={sx}
              y1={sy}
              x2={ex}
              y2={ey}
              stroke={edge.color || 'var(--muted)'}
              strokeWidth={2}
              markerEnd={`url(#${edge.color ? 'arrowHeadGreen' : 'arrowHead'})`}
            />
          )
        })}

        {/* Nodes */}
        {nodes.map((node) => (
          <g key={node.id}>
            <rect
              x={node.x}
              y={node.y}
              width={nodeW}
              height={nodeH}
              rx={12}
              fill={node.color || 'var(--surface)'}
              stroke="var(--border)"
              strokeWidth={1.5}
            />
            {node.icon && (
              <text
                x={node.x + nodeW / 2}
                y={node.y + 22}
                textAnchor="middle"
                fontSize={16}
              >
                {node.icon}
              </text>
            )}
            <text
              x={node.x + nodeW / 2}
              y={node.y + (node.icon ? 42 : 35)}
              textAnchor="middle"
              className={styles.nodeLabel}
            >
              {node.label}
            </text>
            {node.sublabel && (
              <text
                x={node.x + nodeW / 2}
                y={node.y + 56}
                textAnchor="middle"
                className={styles.nodeSub}
              >
                {node.sublabel}
              </text>
            )}
          </g>
        ))}
      </SVGContainer>
    </div>
  )
}
