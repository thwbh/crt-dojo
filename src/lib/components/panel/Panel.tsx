import React from 'react'
import type { PanelProps } from './types'

const Panel: React.FC<PanelProps> = ({ children, className = '' }) => {
  return (
    <div className={`tui-panel ${className}`}>
      {children}
    </div>
  )
}

export default Panel