import styles from './PixelImage.module.css'
import { cn } from '@/utils/format'

interface PixelImageProps {
  src: string
  alt: string
  className?: string
  width?: number | string
  height?: number | string
}

export function PixelImage({ src, alt, className, width, height }: PixelImageProps) {
  return (
    <img
      src={src}
      alt={alt}
      className={cn(styles.img, className)}
      style={{ width, height }}
      data-pixel
      loading="lazy"
    />
  )
}
