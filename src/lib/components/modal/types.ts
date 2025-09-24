import { ReactNode } from 'react'

export interface ModalProps {
  isOpen: boolean
  onClose: () => void
  children: ReactNode
  className?: string
  closeOnBackdrop?: boolean
  closeOnEscape?: boolean
}

export interface ConfirmDialogProps {
  isOpen: boolean
  onConfirm: () => void
  onCancel: () => void
  title: string
  message: string
  confirmText?: string
  cancelText?: string
  variant?: 'danger' | 'warning' | 'info'
}

export interface AlertDialogProps {
  isOpen: boolean
  onClose: () => void
  title: string
  message: string
  closeText?: string
  variant?: 'danger' | 'warning' | 'info' | 'success'
}