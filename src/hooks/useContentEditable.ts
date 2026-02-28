import { useState, useCallback, useRef, type RefObject } from 'react'

interface UseContentEditableReturn {
  ref: RefObject<HTMLElement | null>
  value: string
  handlers: {
    onBlur: () => void
    onInput: () => void
    contentEditable: boolean
    suppressContentEditableWarning: boolean
  }
}

export function useContentEditable(
  initialValue: string,
  editable: boolean = true
): UseContentEditableReturn {
  const ref = useRef<HTMLElement | null>(null)
  const [value, setValue] = useState(initialValue)

  const onInput = useCallback(() => {
    if (ref.current) {
      setValue(ref.current.textContent || '')
    }
  }, [])

  const onBlur = useCallback(() => {
    if (ref.current) {
      setValue(ref.current.textContent || '')
    }
  }, [])

  return {
    ref,
    value,
    handlers: {
      onBlur,
      onInput,
      contentEditable: editable,
      suppressContentEditableWarning: true,
    },
  }
}
