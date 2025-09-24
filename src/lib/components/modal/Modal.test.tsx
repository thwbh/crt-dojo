import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import Modal from './Modal'

// Mock createPortal
vi.mock('react-dom', () => ({
  createPortal: vi.fn((element) => element)
}))

describe('Modal', () => {
  const mockOnClose = vi.fn()

  beforeEach(() => {
    mockOnClose.mockClear()
    // Mock showModal and close methods
    HTMLDialogElement.prototype.showModal = vi.fn()
    HTMLDialogElement.prototype.close = vi.fn()
  })

  afterEach(() => {
    vi.clearAllMocks()
  })

  it('renders when isOpen is true', () => {
    render(
      <Modal isOpen={true} onClose={mockOnClose}>
        <div>Modal Content</div>
      </Modal>
    )

    expect(screen.getByText('Modal Content')).toBeInTheDocument()
  })

  it('does not render when isOpen is false', () => {
    render(
      <Modal isOpen={false} onClose={mockOnClose}>
        <div>Modal Content</div>
      </Modal>
    )

    // The modal dialog element exists in DOM when using createPortal, but its content should not be visible/accessible
    expect(screen.queryByText('Modal Content')).not.toBeInTheDocument()
  })

  it('calls showModal when opened', () => {
    const { rerender } = render(
      <Modal isOpen={false} onClose={mockOnClose}>
        <div>Modal Content</div>
      </Modal>
    )

    rerender(
      <Modal isOpen={true} onClose={mockOnClose}>
        <div>Modal Content</div>
      </Modal>
    )

    expect(HTMLDialogElement.prototype.showModal).toHaveBeenCalled()
  })

  it('calls close when closed', () => {
    const { rerender } = render(
      <Modal isOpen={true} onClose={mockOnClose}>
        <div>Modal Content</div>
      </Modal>
    )

    rerender(
      <Modal isOpen={false} onClose={mockOnClose}>
        <div>Modal Content</div>
      </Modal>
    )

    expect(HTMLDialogElement.prototype.close).toHaveBeenCalled()
  })

  it('focuses first focusable element when opened', async () => {
    render(
      <Modal isOpen={true} onClose={mockOnClose}>
        <div>
          <button>First Button</button>
          <button>Second Button</button>
        </div>
      </Modal>
    )

    await waitFor(() => {
      expect(screen.getByText('First Button')).toHaveFocus()
    })
  })

  it('handles Tab key for focus trapping', () => {
    render(
      <Modal isOpen={true} onClose={mockOnClose}>
        <div>
          <button>First Button</button>
          <button>Second Button</button>
        </div>
      </Modal>
    )

    const firstButton = screen.getByText('First Button')
    const secondButton = screen.getByText('Second Button')

    // Focus the second button, then Tab should wrap to first
    secondButton.focus()
    fireEvent.keyDown(secondButton, { key: 'Tab' })

    // Should wrap around to first button (focus trapping)
    expect(firstButton).toHaveFocus()
  })

  it('handles Shift+Tab for reverse focus trapping', () => {
    render(
      <Modal isOpen={true} onClose={mockOnClose}>
        <div>
          <button>First Button</button>
          <button>Second Button</button>
        </div>
      </Modal>
    )

    const firstButton = screen.getByText('First Button')
    const secondButton = screen.getByText('Second Button')

    firstButton.focus()
    fireEvent.keyDown(firstButton, { key: 'Tab', shiftKey: true })

    // Should wrap to last button
    expect(secondButton).toHaveFocus()
  })

  it('calls onClose when backdrop is clicked and closeOnBackdrop is true', () => {
    render(
      <Modal isOpen={true} onClose={mockOnClose} closeOnBackdrop={true}>
        <div>Modal Content</div>
      </Modal>
    )

    const dialog = document.querySelector('dialog')
    fireEvent.click(dialog!)

    expect(mockOnClose).toHaveBeenCalled()
  })

  it('does not call onClose when backdrop is clicked and closeOnBackdrop is false', () => {
    render(
      <Modal isOpen={true} onClose={mockOnClose} closeOnBackdrop={false}>
        <div>Modal Content</div>
      </Modal>
    )

    const dialog = document.querySelector('dialog')
    fireEvent.click(dialog!)

    expect(mockOnClose).not.toHaveBeenCalled()
  })

  it('calls onClose when close event is fired and closeOnEscape is true', () => {
    render(
      <Modal isOpen={true} onClose={mockOnClose} closeOnEscape={true}>
        <div>Modal Content</div>
      </Modal>
    )

    const dialog = document.querySelector('dialog')
    fireEvent(dialog!, new Event('close'))

    expect(mockOnClose).toHaveBeenCalled()
  })

  it('prevents close when closeOnEscape is false', () => {
    render(
      <Modal isOpen={true} onClose={mockOnClose} closeOnEscape={false}>
        <div>Modal Content</div>
      </Modal>
    )

    const dialog = document.querySelector('dialog')
    fireEvent(dialog!, new Event('close'))

    expect(mockOnClose).not.toHaveBeenCalled()
  })

  it('applies custom className', () => {
    render(
      <Modal isOpen={true} onClose={mockOnClose} className="custom-class">
        <div>Modal Content</div>
      </Modal>
    )

    const modalContent = document.querySelector('.custom-class')
    expect(modalContent).toBeInTheDocument()
  })

  it('restores focus to previously focused element when closed', async () => {
    const button = document.createElement('button')
    document.body.appendChild(button)
    button.focus()

    const { rerender } = render(
      <Modal isOpen={false} onClose={mockOnClose}>
        <div>Modal Content</div>
      </Modal>
    )

    rerender(
      <Modal isOpen={true} onClose={mockOnClose}>
        <div>Modal Content</div>
      </Modal>
    )

    rerender(
      <Modal isOpen={false} onClose={mockOnClose}>
        <div>Modal Content</div>
      </Modal>
    )

    await waitFor(() => {
      expect(button).toHaveFocus()
    })

    document.body.removeChild(button)
  })
})