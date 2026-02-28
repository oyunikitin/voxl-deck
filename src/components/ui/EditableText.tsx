import { useMode } from '@/context/ModeContext'
import { useContentEditable } from '@/hooks/useContentEditable'
import { cn } from '@/utils/format'
import styles from './EditableText.module.css'

interface EditableTextProps {
  text: string
  tag?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span'
  className?: string
  onEdit?: (newText: string) => void
}

export function EditableText({ text, tag: Tag = 'span', className, onEdit }: EditableTextProps) {
  const { isBuilder } = useMode()
  const { ref, value, handlers } = useContentEditable(text, isBuilder)

  if (onEdit && value !== text) {
    onEdit(value)
  }

  return (
    <Tag
      ref={ref as React.RefObject<never>}
      className={cn(isBuilder && styles.editable, className)}
      {...(isBuilder ? handlers : {})}
    >
      {text}
    </Tag>
  )
}
