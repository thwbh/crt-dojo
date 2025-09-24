import React from 'react'
import type { CloseButtonProps } from './types'

const CloseButton: React.FC<CloseButtonProps> = ({
  className = '',
  children = '×',
  ...props
}) => {
  return (
    <button
      className={`tui-close-button ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export default CloseButton