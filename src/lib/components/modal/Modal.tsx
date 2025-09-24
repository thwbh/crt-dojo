import React, { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import type { ModalProps } from './types'

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  children,
  className = '',
  closeOnBackdrop = true,
  closeOnEscape = true
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const lastActiveElement = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isOpen) {
      // Store the currently focused element
      lastActiveElement.current = document.activeElement as HTMLElement

      // Show modal dialog
      dialog.showModal()

      // Focus the first focusable element in the modal
      const firstFocusable = dialog.querySelector(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      ) as HTMLElement
      firstFocusable?.focus()
    } else {
      dialog.close()
      // Restore focus to the element that was focused before opening
      lastActiveElement.current?.focus()
    }
  }, [isOpen])

  // Handle ESC key and backdrop clicks
  useEffect(() => {
    if (!isOpen) return

    const dialog = dialogRef.current
    if (!dialog) return

    const handleClose = (event: Event) => {
      event.preventDefault()
      if (closeOnEscape) {
        onClose()
      }
    }

    const handleClick = (event: MouseEvent) => {
      if (closeOnBackdrop && event.target === dialog) {
        // Clicked on backdrop (outside modal content)
        onClose()
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Tab') {
        // Handle focus trapping
        const focusableElements = dialog.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
        const firstElement = focusableElements[0] as HTMLElement
        const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement

        if (event.shiftKey) {
          // Shift + Tab
          if (document.activeElement === firstElement) {
            lastElement?.focus()
            event.preventDefault()
          }
        } else {
          // Tab
          if (document.activeElement === lastElement) {
            firstElement?.focus()
            event.preventDefault()
          }
        }
      }
    }

    dialog.addEventListener('close', handleClose)
    dialog.addEventListener('click', handleClick)
    dialog.addEventListener('keydown', handleKeyDown)

    return () => {
      dialog.removeEventListener('close', handleClose)
      dialog.removeEventListener('click', handleClick)
      dialog.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose, closeOnEscape, closeOnBackdrop])

  return createPortal(
    <dialog
      ref={dialogRef}
      className="animate-fade-in"
      style={{
        padding: 0,
        margin: 0,
        border: 'none',
        backgroundColor: 'transparent',
        maxWidth: '100vw',
        maxHeight: '100vh',
        width: '100vw',
        height: '100vh',
        display: isOpen ? 'flex' : 'none'
      }}
    >
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'rgba(0, 0, 0, 0.75)'
        }}
      >
        <div
          className={`animate-scale-in ${className}`}
          style={{
            backgroundColor: 'var(--tui-dark)',
            border: '2px solid var(--tui-accent)',
            borderRadius: '0.25rem',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
            maxWidth: '28rem',
            width: '100%',
            margin: '0 1rem'
          }}
        >
          {isOpen ? children : null}
        </div>
      </div>
    </dialog>,
    document.body
  )
}

export default Modal