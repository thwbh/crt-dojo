import React from 'react'
import type { ButtonProps } from './types'

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  children,
  className = '',
  ...props
}) => {
  const getVariantClass = (variant: string) => {
    switch (variant) {
      case 'secondary':
        return 'border-tui-muted text-tui-muted hover:bg-tui-muted hover:text-tui-dark'
      case 'danger':
        return 'border-tui-red text-tui-red hover:bg-tui-red hover:text-tui-dark'
      case 'close':
        return 'tui-close-button'
      default:
        return 'tui-button'
    }
  }

  const getSizeClass = (size: string) => {
    switch (size) {
      case 'sm':
        return 'px-3 py-1 text-sm'
      case 'lg':
        return 'px-6 py-3 text-lg'
      default:
        return 'px-4 py-2'
    }
  }

  const baseClasses = variant === 'close'
    ? 'tui-close-button'
    : `tui-button ${getVariantClass(variant)}`

  const sizeClasses = variant === 'close' ? '' : getSizeClass(size)
  const widthClasses = fullWidth ? 'w-full' : ''

  return (
    <button
      className={`${baseClasses} ${sizeClasses} ${widthClasses} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button