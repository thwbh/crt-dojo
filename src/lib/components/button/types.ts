import { ReactNode, ButtonHTMLAttributes } from 'react'

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'close'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  children: ReactNode
  className?: string
  size?: 'sm' | 'md' | 'lg'
  fullWidth?: boolean
}

export interface CloseButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string
}