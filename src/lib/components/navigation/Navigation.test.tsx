import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import Navigation from './Navigation'
import type { NavigationConfig } from './types'

describe('Navigation', () => {
  const mockOnPageChange = vi.fn()
  const mockOnSignOut = vi.fn()
  const mockRenderContent = vi.fn((page: string) => <div>Content for {page}</div>)

  const defaultConfig: NavigationConfig = {
    items: [
      { key: '1', label: 'Dashboard', page: 'dashboard' },
      { key: '2', label: 'Settings', page: 'settings' },
      { key: '3', label: 'Profile', page: 'profile' }
    ],
    initialPage: 'dashboard',
    onPageChange: mockOnPageChange,
    onSignOut: mockOnSignOut,
    renderContent: mockRenderContent,
    showHotkeys: true,
    disableShortcutsOnInput: true
  }

  beforeEach(() => {
    mockOnPageChange.mockClear()
    mockOnSignOut.mockClear()
    mockRenderContent.mockClear()
  })

  afterEach(() => {
    vi.clearAllMocks()
  })

  it('renders navigation items', () => {
    render(<Navigation config={defaultConfig} />)

    expect(screen.getByText(/Dashboard/)).toBeInTheDocument()
    expect(screen.getByText(/Settings/)).toBeInTheDocument()
    expect(screen.getByText(/Profile/)).toBeInTheDocument()
  })

  it('shows hotkeys when showHotkeys is true', () => {
    render(<Navigation config={defaultConfig} />)

    expect(screen.getByText(/\[1\]/)).toBeInTheDocument()
    expect(screen.getByText(/\[2\]/)).toBeInTheDocument()
    expect(screen.getByText(/\[3\]/)).toBeInTheDocument()
  })

  it('hides hotkeys when showHotkeys is false', () => {
    const config = { ...defaultConfig, showHotkeys: false }
    render(<Navigation config={config} />)

    expect(screen.queryByText(/\[1\]/)).not.toBeInTheDocument()
    expect(screen.queryByText(/\[2\]/)).not.toBeInTheDocument()
    expect(screen.queryByText(/\[3\]/)).not.toBeInTheDocument()
  })

  it('renders sign out button when onSignOut is provided', () => {
    render(<Navigation config={defaultConfig} />)

    expect(screen.getByText(/Sign Out/)).toBeInTheDocument()
    expect(screen.getByText(/\[ESC\]/)).toBeInTheDocument()
  })

  it('does not render sign out button when onSignOut is not provided', () => {
    const config = { ...defaultConfig, onSignOut: undefined }
    render(<Navigation config={config} />)

    expect(screen.queryByText(/Sign Out/)).not.toBeInTheDocument()
  })

  it('renders initial page content', () => {
    render(<Navigation config={defaultConfig} />)

    expect(screen.getByText('Content for dashboard')).toBeInTheDocument()
  })

  it('highlights current page', () => {
    render(<Navigation config={defaultConfig} />)

    const dashboardButton = screen.getByText(/Dashboard/).closest('button')
    expect(dashboardButton).toHaveClass('text-tui-accent', 'border-b', 'border-tui-accent')
  })

  it('changes page when navigation item is clicked', async () => {
    render(<Navigation config={defaultConfig} />)

    const settingsButton = screen.getByText(/Settings/)
    fireEvent.click(settingsButton)

    expect(mockOnPageChange).toHaveBeenCalledWith('settings')
    await waitFor(() => {
      expect(screen.getByText('Content for settings')).toBeInTheDocument()
    })
  })

  it('calls onSignOut when sign out button is clicked', () => {
    render(<Navigation config={defaultConfig} />)

    const signOutButton = screen.getByText(/Sign Out/)
    fireEvent.click(signOutButton)

    expect(mockOnSignOut).toHaveBeenCalled()
  })

  it('handles keyboard navigation', () => {
    render(<Navigation config={defaultConfig} />)

    fireEvent.keyDown(document, { key: '2' })

    expect(mockOnPageChange).toHaveBeenCalledWith('settings')
  })

  it('handles ESC key for sign out', () => {
    render(<Navigation config={defaultConfig} />)

    fireEvent.keyDown(document, { key: 'Escape' })

    expect(mockOnSignOut).toHaveBeenCalled()
  })

  it('requires modifier key when useModifierKey is true', () => {
    const config = { ...defaultConfig, useModifierKey: true }
    render(<Navigation config={config} />)

    // Without Alt key - should not trigger
    fireEvent.keyDown(document, { key: '2' })
    expect(mockOnPageChange).not.toHaveBeenCalled()

    // With Alt key - should trigger
    fireEvent.keyDown(document, { key: '2', altKey: true })
    expect(mockOnPageChange).toHaveBeenCalledWith('settings')
  })

  it('ignores shortcuts when input is focused and disableShortcutsOnInput is true', () => {
    render(<Navigation config={defaultConfig} />)

    // Create and focus an input element
    const input = document.createElement('input')
    document.body.appendChild(input)
    input.focus()

    fireEvent.keyDown(document, { key: '2' })

    expect(mockOnPageChange).not.toHaveBeenCalled()

    document.body.removeChild(input)
  })

  it('blurs input when ESC is pressed and input is focused', () => {
    render(<Navigation config={defaultConfig} />)

    // Create and focus an input element
    const input = document.createElement('input')
    document.body.appendChild(input)
    input.focus()

    const blurSpy = vi.spyOn(input, 'blur')
    fireEvent.keyDown(document, { key: 'Escape' })

    expect(blurSpy).toHaveBeenCalled()

    document.body.removeChild(input)
  })

  it('allows shortcuts when disableShortcutsOnInput is false', () => {
    const config = { ...defaultConfig, disableShortcutsOnInput: false }
    render(<Navigation config={config} />)

    // Create and focus an input element
    const input = document.createElement('input')
    document.body.appendChild(input)
    input.focus()

    fireEvent.keyDown(document, { key: '2' })

    expect(mockOnPageChange).toHaveBeenCalledWith('settings')

    document.body.removeChild(input)
  })

  it('renders header component when provided', () => {
    const HeaderComponent = () => <div>Custom Header</div>
    const config = { ...defaultConfig, headerComponent: HeaderComponent }

    render(<Navigation config={config} />)

    expect(screen.getByText('Custom Header')).toBeInTheDocument()
  })

  it('renders custom sign out label', () => {
    const config = { ...defaultConfig, signOutLabel: 'Logout' }
    render(<Navigation config={config} />)

    expect(screen.getByText(/Logout/)).toBeInTheDocument()
  })

  it('uses custom sign out key', () => {
    const config = { ...defaultConfig, signOutKey: 'q' }
    render(<Navigation config={config} />)

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(mockOnSignOut).toHaveBeenCalled()
  })

  it('handles missing renderContent gracefully', () => {
    const config = { ...defaultConfig, renderContent: undefined }
    render(<Navigation config={config} />)

    expect(screen.getByText(/No content renderer provided for page: dashboard/)).toBeInTheDocument()
  })

  it('applies custom className', () => {
    const config = { ...defaultConfig, className: 'custom-nav' }
    const { container } = render(<Navigation config={config} />)

    expect(container.firstChild).toHaveClass('custom-nav')
  })
})