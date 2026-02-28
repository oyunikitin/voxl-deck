import { type ReactNode, type CSSProperties } from 'react'

interface SVGContainerProps {
  width?: number | string
  height?: number | string
  viewBox?: string
  children: ReactNode
  className?: string
  style?: CSSProperties
  preserveAspectRatio?: string
}

export function SVGContainer({
  width = '100%',
  height = 300,
  viewBox,
  children,
  className,
  style,
  preserveAspectRatio = 'xMidYMid meet',
}: SVGContainerProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox={viewBox}
      className={className}
      style={{ overflow: 'visible', ...style }}
      preserveAspectRatio={preserveAspectRatio}
    >
      {children}
    </svg>
  )
}
