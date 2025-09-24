import React from 'react'
import type { FormFieldConfig, FormMode } from './types'

interface FormFieldProps {
  config: FormFieldConfig
  value: any
  error?: string
  onChange: (value: any) => void
  onBlur: () => void
  onFocus: () => void
  mode: FormMode
  disabled?: boolean
  touched: boolean
}

const FormField: React.FC<FormFieldProps> = ({
  config,
  value,
  error,
  onChange,
  onBlur,
  onFocus,
  mode,
  disabled = false,
  touched
}) => {
  const isDisabled = disabled || config.disabled || mode === 'view'
  const hasError = error && touched
  const displayValue = value ?? ''

  const baseInputClasses = `
    w-full bg-tui-dark border p-2 text-tui-light font-mono
    focus:outline-none transition-colors
    ${hasError
      ? 'border-tui-red focus:border-tui-red'
      : 'border-tui-border focus:border-tui-accent'
    }
    ${isDisabled ? 'opacity-50 cursor-not-allowed' : ''}
  `.trim()

  const renderField = () => {
    switch (config.type) {
      case 'textarea':
        return (
          <textarea
            id={fieldId}
            value={displayValue}
            onChange={(e) => onChange(e.target.value)}
            onBlur={onBlur}
            onFocus={onFocus}
            placeholder={config.placeholder}
            disabled={isDisabled}
            rows={config.rows || 3}
            className={baseInputClasses}
          />
        )

      case 'select':
        return (
          <select
            id={fieldId}
            value={displayValue}
            onChange={(e) => onChange(e.target.value)}
            onBlur={onBlur}
            onFocus={onFocus}
            disabled={isDisabled}
            className={baseInputClasses}
          >
            {config.placeholder && (
              <option value="" disabled>
                {config.placeholder}
              </option>
            )}
            {config.options?.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        )

      case 'checkbox':
        return (
          <div className="flex items-center">
            <input
              id={fieldId}
              type="checkbox"
              checked={Boolean(value)}
              onChange={(e) => onChange(e.target.checked)}
              onBlur={onBlur}
              onFocus={onFocus}
              disabled={isDisabled}
              className="mr-2 accent-tui-accent"
            />
            <label htmlFor={fieldId} className={`text-tui-light ${isDisabled ? 'opacity-50' : ''}`}>
              {config.label}
            </label>
          </div>
        )

      case 'date':
        // Handle date format conversion
        const dateValue = displayValue ? (
          typeof displayValue === 'string' && displayValue.includes('T')
            ? displayValue.split('T')[0]
            : displayValue
        ) : ''

        return (
          <input
            id={fieldId}
            type="date"
            value={dateValue}
            onChange={(e) => {
              // For date fields, return just the date without time component
              onChange(e.target.value)
            }}
            onBlur={onBlur}
            onFocus={onFocus}
            placeholder={config.placeholder}
            disabled={isDisabled}
            min={config.min}
            max={config.max}
            className={baseInputClasses}
          />
        )

      case 'datetime-local':
        return (
          <input
            id={fieldId}
            type="datetime-local"
            value={displayValue}
            onChange={(e) => onChange(e.target.value)}
            onBlur={onBlur}
            onFocus={onFocus}
            placeholder={config.placeholder}
            disabled={isDisabled}
            min={config.min}
            max={config.max}
            className={baseInputClasses}
          />
        )

      case 'number':
        return (
          <input
            id={fieldId}
            type="number"
            value={displayValue}
            onChange={(e) => onChange(e.target.valueAsNumber || '')}
            onBlur={onBlur}
            onFocus={onFocus}
            placeholder={config.placeholder}
            disabled={isDisabled}
            min={config.min}
            max={config.max}
            step={config.step}
            className={baseInputClasses}
          />
        )

      default:
        return (
          <input
            id={fieldId}
            type={config.type}
            value={displayValue}
            onChange={(e) => onChange(e.target.value)}
            onBlur={onBlur}
            onFocus={onFocus}
            placeholder={config.placeholder}
            disabled={isDisabled}
            className={baseInputClasses}
          />
        )
    }
  }

  // Don't render checkbox labels separately since they're handled in the checkbox case
  const showLabel = config.type !== 'checkbox'

  const fieldId = `field-${config.key}`

  return (
    <div className="space-y-2">
      {showLabel && (
        <label htmlFor={fieldId} className="block text-tui-muted text-sm">
          {config.label}
          {config.required && mode !== 'view' && (
            <span className="text-tui-red ml-1">*</span>
          )}
        </label>
      )}

      {renderField()}

      {config.helpText && (
        <p className="text-tui-muted text-xs">
          {config.helpText}
        </p>
      )}

      {hasError && (
        <p className="text-tui-red text-xs">
          {error}
        </p>
      )}
    </div>
  )
}

export default FormField
