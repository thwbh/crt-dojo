import React from 'react'
import Modal from './Modal'
import { Button } from '../button'
import type { ConfirmDialogProps } from './types'

const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  isOpen,
  onConfirm,
  onCancel,
  title,
  message,
  confirmText = 'CONFIRM',
  cancelText = 'CANCEL',
  variant = 'warning'
}) => {
  const getIcon = () => {
    switch (variant) {
      case 'danger': return '⚠️'
      case 'warning': return '⚡'
      case 'info': return 'ℹ️'
      default: return '⚡'
    }
  }

  const getConfirmVariant = () => {
    switch (variant) {
      case 'danger': return 'danger' as const
      case 'warning': return 'primary' as const
      case 'info': return 'primary' as const
      default: return 'primary' as const
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onCancel}>
      {/* Header */}
      <div className="p-4 border-b border-tui-border">
        <div className="flex items-center space-x-3">
          <span className="text-xl">{getIcon()}</span>
          <h2 className="text-tui-accent font-bold text-lg uppercase tracking-wide">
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
        <div className="flex justify-end space-x-3">
          <Button
            onClick={onCancel}
            variant="secondary"
            size="sm"
            className="uppercase tracking-wide"
          >
            {cancelText}
          </Button>
          <Button
            onClick={onConfirm}
            variant={getConfirmVariant()}
            size="sm"
            className="uppercase tracking-wide"
          >
            {confirmText}
          </Button>
        </div>
      </div>
    </Modal>
  )
}

export default ConfirmDialog