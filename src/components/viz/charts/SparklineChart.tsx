interface SparklineChartProps {
  values: number[]
  width?: number
  height?: number
  color?: string
  className?: string
}

export function SparklineChart({
  values,
  width = 120,
  height = 32,
  color = 'var(--color-voxl-blue)',
  className,
}: SparklineChartProps) {
  const maxVal = Math.max(...values)
  const minVal = Math.min(...values)
  const range = maxVal - minVal || 1
  const xStep = width / (values.length - 1 || 1)

  const points = values
    .map((v, i) => `${i * xStep},${height - ((v - minVal) / range) * (height - 4) - 2}`)
    .join(' ')

  return (
    <svg width={width} height={height} className={className}>
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
    </svg>
  )
}
