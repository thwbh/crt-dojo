import React, { useState, useCallback, useEffect } from 'react'
import type { NavigationProps } from './types'

const Navigation: React.FC<NavigationProps> = ({ config }) => {
  const {
    items,
    signOutKey = 'ESC',
    signOutLabel = 'Sign Out',
    headerComponent: HeaderComponent,
    onPageChange,
    onSignOut,
    renderContent,
    initialPage,
    useModifierKey = false,
    showHotkeys = true,
    disableShortcutsOnInput = false,
    className = ''
  } = config

  // Initialize with first item or provided initial page
  const [currentPage, setCurrentPage] = useState<string>(
    initialPage || items[0]?.page || ''
  )

  const handlePageChange = useCallback((page: string) => {
    setCurrentPage(page)
    onPageChange?.(page)
  }, [onPageChange])

  const isInputFocused = useCallback(() => {
    const activeElement = document.activeElement
    if (!activeElement) return false

    const tagName = activeElement.tagName.toLowerCase()
    const isContentEditable = activeElement.getAttribute('contenteditable') === 'true'
    const isInput = ['input', 'textarea', 'select'].includes(tagName)

    return isInput || isContentEditable
  }, [])

  const handleGlobalKeyDown = useCallback((event: KeyboardEvent) => {
    // If shortcuts are disabled when input is focused and an input is focused
    if (disableShortcutsOnInput && isInputFocused()) {
      // Allow ESC to blur input elements
      if (event.key === 'Escape') {
        const activeElement = document.activeElement as HTMLElement
        activeElement?.blur()
      }
      return
    }

    // Handle navigation shortcuts with optional modifier key
    const item = items.find(item => item.key === event.key)
    if (item) {
      // Check if modifier key requirement is met
      if (useModifierKey && !event.altKey) {
        return // Require Alt/Option key but it wasn't pressed
      }
      if (!useModifierKey && event.altKey) {
        return // Don't want modifier key but it was pressed
      }

      event.preventDefault()
      handlePageChange(item.page)
      return
    }

    // Handle sign out shortcut (Escape doesn't typically need modifier)
    if (event.key === 'Escape') {
      event.preventDefault()
      onSignOut?.()
      return
    }
  }, [items, handlePageChange, onSignOut, useModifierKey, disableShortcutsOnInput, isInputFocused])

  // Set up global keyboard listeners
  useEffect(() => {
    document.addEventListener('keydown', handleGlobalKeyDown)
    return () => {
      document.removeEventListener('keydown', handleGlobalKeyDown)
    }
  }, [handleGlobalKeyDown])

  // Only set initial page on mount if it differs from default
  useEffect(() => {
    if (initialPage && initialPage !== (items[0]?.page || '')) {
      setCurrentPage(initialPage)
    }
  }, []) // Empty dependency array - only run on mount

  return (
    <div
      className={`h-full flex flex-col ${className}`}
    >
      {/* Navigation Bar */}
      <div className="bg-tui-dark border-b border-tui-border p-4">
        <div className="flex items-center justify-between">
          {/* Header Component */}
          {HeaderComponent && <HeaderComponent />}

          {/* Navigation Items */}
          <div className="flex items-center space-x-6">
            {useModifierKey && (<span className="text-sm text-tui-muted">'Modifier: ⌥'</span>)}

            {items.map(item => (
              <button
                key={item.page}
                onClick={() => handlePageChange(item.page)}
                className={`px-3 py-1 text-sm uppercase tracking-wide transition-colors ${currentPage === item.page
                  ? 'text-tui-accent border-b border-tui-accent'
                  : 'text-tui-muted hover:text-tui-light'
                  }`}
                title={useModifierKey ? `Alt+${item.key} to navigate` : `${item.key} to navigate`}
              >
                {item.icon && <span className="mr-2">{item.icon}</span>}
                {showHotkeys && (
                  <span>
                    [{item.key}]{' '}
                  </span>
                )}
                {item.label}
              </button>
            ))}

            {/* Sign Out Button */}
            {onSignOut && (
              <button
                onClick={onSignOut}
                className="px-3 py-1 text-sm uppercase tracking-wide text-tui-red hover:text-tui-red-light transition-colors"
                title="Escape to sign out"
              >
                {showHotkeys && <span>[ESC] </span>}
                {signOutLabel}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-hidden">
        {renderContent ? renderContent(currentPage) : (
          <div className="p-6 text-tui-muted">
            <p>No content renderer provided for page: {currentPage}</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Navigation
