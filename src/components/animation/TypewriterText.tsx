import { useState, useEffect } from 'react'
import { useInView } from '@/hooks/useInView'
import { useAnimation } from '@/context/AnimationContext'
import styles from './TypewriterText.module.css'
import { cn } from '@/utils/format'

interface TypewriterTextProps {
  text: string
  speed?: number
  tag?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
  className?: string
  onComplete?: () => void
}

export function TypewriterText({
  text,
  speed = 50,
  tag: Tag = 'span',
  className,
  onComplete,
}: TypewriterTextProps) {
  const [ref, inView] = useInView<HTMLDivElement>()
  const { animationsEnabled } = useAnimation()
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!inView) return
    if (!animationsEnabled) {
      setDisplayed(text)
      setDone(true)
      onComplete?.()
      return
    }

    setDisplayed('')
    setDone(false)
    let i = 0
    const interval = setInterval(() => {
      i++
      setDisplayed(text.slice(0, i))
      if (i >= text.length) {
        clearInterval(interval)
        setDone(true)
        onComplete?.()
      }
    }, speed)

    return () => clearInterval(interval)
  }, [text, speed, inView, animationsEnabled, onComplete])

  return (
    <div ref={ref}>
      <Tag className={className}>
        {displayed}
        {!done && <span className={cn(styles.cursor)}>|</span>}
      </Tag>
    </div>
  )
}
