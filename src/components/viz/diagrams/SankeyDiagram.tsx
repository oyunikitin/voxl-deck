import { SVGContainer } from '../shared/SVGContainer'
import styles from './SankeyDiagram.module.css'

interface SankeyNode {
  id: string
  label: string
  value: number
  color: string
  x: number
  y: number
}

interface SankeyLink {
  source: string
  target: string
  value: number
}

interface SankeyDiagramProps {
  nodes: SankeyNode[]
  links: SankeyLink[]
  width?: number
  height?: number
  className?: string
}

export function SankeyDiagram({ nodes, links, width = 700, height = 300, className }: SankeyDiagramProps) {
  const nodeMap = new Map(nodes.map((n) => [n.id, n]))
  const maxVal = Math.max(...nodes.map((n) => n.value))
  const nodeWidth = 20
  const scaleH = (v: number) => Math.max(8, (v / maxVal) * 120)

  return (
    <div className={className}>
      <SVGContainer width="100%" height={height} viewBox={`0 0 ${width} ${height}`}>
        {/* Links */}
        {links.map((link, i) => {
          const src = nodeMap.get(link.source)
          const tgt = nodeMap.get(link.target)
          if (!src || !tgt) return null

          const srcH = scaleH(src.value)
          const tgtH = scaleH(tgt.value)
          const linkH = scaleH(link.value)

          const x1 = src.x + nodeWidth
          const y1 = src.y + srcH / 2 - linkH / 2
          const x2 = tgt.x
          const y2 = tgt.y + tgtH / 2 - linkH / 2

          const cpx = (x1 + x2) / 2

          const d = [
            `M ${x1} ${y1}`,
            `C ${cpx} ${y1}, ${cpx} ${y2}, ${x2} ${y2}`,
            `L ${x2} ${y2 + linkH}`,
            `C ${cpx} ${y2 + linkH}, ${cpx} ${y1 + linkH}, ${x1} ${y1 + linkH}`,
            'Z',
          ].join(' ')

          return (
            <path
              key={i}
              d={d}
              fill={src.color}
              opacity={0.2}
            />
          )
        })}

        {/* Nodes */}
        {nodes.map((node) => {
          const h = scaleH(node.value)
          return (
            <g key={node.id}>
              <rect
                x={node.x}
                y={node.y}
                width={nodeWidth}
                height={h}
                fill={node.color}
                rx={3}
              />
              <text
                x={node.x + nodeWidth / 2}
                y={node.y + h + 14}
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
