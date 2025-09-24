import { ReactNode, ComponentType } from 'react'

export interface NavigationItem {
  key: string           // Keyboard shortcut key
  label: string         // Display text
  page: string          // Page identifier
  icon?: ReactNode      // Optional icon
}

export interface NavigationConfig {
  // Navigation items
  items: NavigationItem[]

  // Sign out configuration
  signOutKey?: string    // Default: 'Escape'
  signOutLabel?: string  // Default: 'Sign Out'

  // Components
  headerComponent?: ComponentType<any>

  // Event handlers
  onPageChange?: (page: string) => void
  onSignOut?: () => void

  // Content rendering
  renderContent?: (page: string) => ReactNode

  // Initial state
  initialPage?: string

  // Keyboard behavior
  useModifierKey?: boolean     // Use Option/Alt + key instead of just key
  showHotkeys?: boolean        // Show [1] in navigation links (default: true)
  disableShortcutsOnInput?: boolean // Disable shortcuts when input is focused

  // Styling
  className?: string
}

export interface NavigationProps {
  config: NavigationConfig
}