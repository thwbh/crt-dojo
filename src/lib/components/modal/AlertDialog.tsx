import React from 'react'
import Modal from './Modal'
import { Button } from '../button'
import type { AlertDialogProps } from './types'

const AlertDialog: React.FC<AlertDialogProps> = ({
  isOpen,
  onClose,
  title,
  message,
  closeText = 'OK',
  variant = 'info'
}) => {
  const getIcon = () => {
    switch (variant) {
      case 'danger': return '❌'
      case 'warning': return '⚠️'
      case 'success': return '✅'
      case 'info': return 'ℹ️'
      default: return 'ℹ️'
    }
  }

  const getTitleColor = () => {
    switch (variant) {
      case 'danger': return 'text-tui-red'
      case 'warning': return 'text-tui-yellow'
      case 'success': return 'text-tui-green'
      case 'info': return 'text-tui-accent'
      default: return 'text-tui-accent'
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      {/* Header */}
      <div className="p-4 border-b border-tui-border">
        <div className="flex items-center space-x-3">
          <span className="text-xl">{getIcon()}</span>
          <h2 className={`${getTitleColor()} font-bold text-lg uppercase tracking-wide`}>
            {title}
          </h2>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-tui-light font-mono text-sm leading-relaxed mb-6">
          {message}
        </p>

        {/* Actions */}
        <div className="flex justify-end">
          <Button
            onClick={onClose}
            variant="primary"
            size="sm"
            className="uppercase tracking-wide"
          >
            {closeText}
          </Button>
        </div>
      </div>
    </Modal>
  )
}

export default AlertDialog