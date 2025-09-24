import { ReactNode } from 'react'
import { SortingState, OnChangeFn } from '@tanstack/react-table'

// Action button configuration
export interface DataTableAction<T> {
  label: string
  variant?: 'primary' | 'secondary' | 'danger' | 'warning'
  onClick: (item: T) => void
  disabled?: (item: T) => boolean
  hidden?: (item: T) => boolean
  icon?: ReactNode
}

// Column configuration for the data table
export interface DataTableColumn<T> {
  key: string
  header: string
  accessor: keyof T | ((item: T) => any)
  cell?: (value: any, item: T) => ReactNode
  sortable?: boolean
  width?: string
  className?: string
}

// Main configuration interface
export interface DataTableConfig<T = any> {
  // Data and columns
  data: T[]
  columns: DataTableColumn<T>[]

  // Sorting
  sorting?: SortingState
  onSortingChange?: OnChangeFn<SortingState>

  // Actions
  actions?: DataTableAction<T>[]

  // Styling
  className?: string
  rowClassName?: (item: T) => string

  // Empty state
  emptyMessage?: string
  emptyIcon?: ReactNode

  // Loading state
  loading?: boolean
  loadingMessage?: string

  // Selection (future expansion)
  selectable?: boolean
  selectedItems?: T[]
  onSelectionChange?: (selectedItems: T[]) => void
}

export interface DataTableProps<T = any> {
  config: DataTableConfig<T>
}