import React from 'react'
import type { PanelContentProps } from './types'

const PanelContent: React.FC<PanelContentProps> = ({ children, className = '', padding = 'md' }) => {
  const paddingClasses = {
    none: 'p-0',
    sm: 'p-3',
    md: 'p-6',
    lg: 'p-8'
  }

  return (
    <div className={`${paddingClasses[padding]} ${className}`}>
      {children}
    </div>
  )
}

export default PanelContent