import React, { useMemo, useCallback } from 'react'
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
  createColumnHelper,
  ColumnDef
} from '@tanstack/react-table'
import type { DataTableProps, DataTableColumn, DataTableAction } from './types'
import LoadingSpinner from '../loading-spinner/LoadingSpinner'

function DataTable<T = any>({ config }: DataTableProps<T>) {
  const {
    data,
    columns: columnConfigs,
    sorting,
    onSortingChange,
    actions,
    className = '',
    rowClassName,
    emptyMessage = 'No data available',
    emptyIcon,
    loading,
    loadingMessage = 'Loading...'
  } = config

  const columnHelper = createColumnHelper<T>()

  // Convert column configurations to TanStack columns
  const columns = useMemo(() => {
    const tableColumns: ColumnDef<T, any>[] = columnConfigs.map((col: DataTableColumn<T>) => {
      const accessor = typeof col.accessor === 'function'
        ? col.accessor
        : (row: T) => row[col.accessor as keyof T]

      return columnHelper.accessor(accessor as any, {
        id: col.key,
        header: col.header,
        cell: info => {
          const value = info.getValue()
          const item = info.row.original

          if (col.cell) {
            return col.cell(value, item)
          }

          // Default cell rendering with TUI styling based on data type
          if (typeof value === 'boolean') {
            return <span className={value ? 'text-tui-green' : 'text-tui-red'}>
              {value ? '✓' : '✗'}
            </span>
          }

          if (typeof value === 'number') {
            return <span className="text-tui-accent font-mono">{value}</span>
          }

          if (value instanceof Date) {
            return <span className="text-tui-muted">{value.toLocaleString()}</span>
          }

          return <span className="text-tui-light">{String(value || '')}</span>
        },
        enableSorting: col.sortable !== false,
        size: col.width ? parseInt(col.width) : undefined
      })
    })

    // Add actions column if actions are provided
    if (actions && actions.length > 0) {
      tableColumns.push(
        columnHelper.display({
          id: 'actions',
          header: 'Actions',
          cell: ({ row }) => (
            <div className="flex items-center space-x-2">
              {actions.map((action: DataTableAction<T>, index) => {
                const item = row.original

                if (action.hidden?.(item)) {
                  return null
                }

                const isDisabled = action.disabled?.(item)

                return (
                  <button
                    key={index}
                    onClick={() => !isDisabled && action.onClick(item)}
                    disabled={isDisabled}
                    className={`px-2 py-1 text-xs font-mono transition-colors ${
                      getActionButtonClass(action.variant || 'primary', isDisabled)
                    }`}
                    title={action.label}
                  >
                    {action.icon && <span className="mr-1">{action.icon}</span>}
                    {action.label}
                  </button>
                )
              })}
            </div>
          )
        })
      )
    }

    return tableColumns
  }, [columnConfigs, actions, columnHelper])

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
    },
    onSortingChange,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  })

  const getActionButtonClass = useCallback((variant: string, disabled?: boolean) => {
    const baseClasses = 'rounded border'

    if (disabled) {
      return `${baseClasses} opacity-50 cursor-not-allowed text-tui-muted border-tui-muted`
    }

    switch (variant) {
      case 'danger':
        return `${baseClasses} text-tui-red border-tui-red hover:bg-tui-red hover:text-tui-dark`
      case 'warning':
        return `${baseClasses} text-tui-yellow border-tui-yellow hover:bg-tui-yellow hover:text-tui-dark`
      case 'secondary':
        return `${baseClasses} text-tui-muted border-tui-muted hover:bg-tui-muted hover:text-tui-dark`
      default:
        return `${baseClasses} text-tui-accent border-tui-accent hover:bg-tui-accent hover:text-tui-dark`
    }
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <LoadingSpinner size="md" />
        <span className="ml-3 text-tui-muted">{loadingMessage}</span>
      </div>
    )
  }

  if (!data || data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-tui-muted">
        {emptyIcon && <div className="mb-4">{emptyIcon}</div>}
        <p>{emptyMessage}</p>
      </div>
    )
  }

  return (
    <div className={`p-0 ${className}`}>
      <table className="tui-table">
        <thead>
          {table.getHeaderGroups().map(headerGroup => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map(header => (
                <th
                  key={header.id}
                  className={header.column.getCanSort() ? 'cursor-pointer select-none' : ''}
                  onClick={header.column.getToggleSortingHandler()}
                >
                  <div className="flex items-center space-x-1">
                    <span>
                      {flexRender(header.column.columnDef.header, header.getContext())}
                    </span>
                    {header.column.getCanSort() && (
                      <span className="text-tui-muted">
                        {{
                          asc: '↑',
                          desc: '↓',
                        }[header.column.getIsSorted() as string] ?? '↕'}
                      </span>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map(row => (
            <tr
              key={row.id}
              className={rowClassName ? rowClassName(row.original) : ''}
            >
              {row.getVisibleCells().map(cell => (
                <td key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default DataTable