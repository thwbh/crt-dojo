import { ReactNode } from 'react'

export interface PanelProps {
  children: ReactNode
  className?: string
}

export interface PanelHeaderProps {
  children: ReactNode
  className?: string
}

export interface PanelContentProps {
  children: ReactNode
  className?: string
  padding?: 'none' | 'sm' | 'md' | 'lg'
}