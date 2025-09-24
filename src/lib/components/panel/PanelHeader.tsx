import React from 'react'
import type { PanelHeaderProps } from './types'

const PanelHeader: React.FC<PanelHeaderProps> = ({ children, className = '' }) => {
  return (
    <div className={`tui-panel-header ${className}`}>
      {children}
    </div>
  )
}

export default PanelHeader