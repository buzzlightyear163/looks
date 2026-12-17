import { useEffect, useRef, type ReactNode } from 'react'

interface Props {
  open: boolean
  onClose: () => void
  id?: string
  className?: string
  labelledBy?: string
  /** Prevent closing (Escape / backdrop) while something must finish */
  locked?: boolean
  children: ReactNode
}

/** A native <dialog> driven by React state. Clicking the backdrop or a [data-close] element closes it. */
export function Modal({ open, onClose, id, className, labelledBy, locked = false, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])
  return (
    <dialog
      ref={ref}
      id={id}
      className={className}
      aria-labelledby={labelledBy}
      onClose={() => open && onClose()}
      onCancel={(e) => {
        if (locked) e.preventDefault()
      }}
      onClick={(e) => {
        if (locked) return
        const target = e.target as HTMLElement
        if (target === ref.current || target.closest('[data-close]')) onClose()
      }}
    >
      {children}
    </dialog>
  )
}
