import React, { useState, useCallback, useEffect, useMemo } from 'react'
import type { FormConfig, FormMode, FormState } from './types'
import { validateForm, validateField, checkConditionalRules } from './validation'
import FormField from './FormField'
import LoadingSpinner from '../loading-spinner/LoadingSpinner'

interface FormProps {
  config: FormConfig
  initialData?: any
  className?: string
}

const Form: React.FC<FormProps> = ({
  config,
  initialData = {},
  className = ''
}) => {
  const [state, setState] = useState<FormState>(() => ({
    data: initialData || {},
    errors: {},
    touched: new Set(),
    isSubmitting: false,
    mode: config.mode
  }))

  // Update mode when config changes
  useEffect(() => {
    setState(prev => ({
      ...prev,
      mode: config.mode
    }))
  }, [config.mode])

  // Memoize fields to prevent unnecessary re-renders
  const memoizedFields = useMemo(() => config.fields, [config.fields])
  const memoizedValidation = useMemo(() => config.customValidation, [config.customValidation])

  const updateFieldValue = useCallback((fieldKey: string, value: any) => {
    setState(prev => {
      const fieldConfig = config.fields.find(f => f.key === fieldKey)
      if (!fieldConfig) return prev

      const newData = { ...prev.data }
      fieldConfig.setValue(newData, value)

      // Call field-specific onChange handler
      if (fieldConfig.onChange) {
        fieldConfig.onChange(value, newData, fieldConfig)
      }

      // Only validate on change if validationTrigger is 'onChange' (default)
      const validationTrigger = config.validationTrigger || 'onChange'
      let newErrors = prev.errors
      let newTouched = prev.touched

      if (validationTrigger === 'onChange') {
        newErrors = validateForm(newData, memoizedFields, memoizedValidation)
        // Mark field as touched so errors are visible
        newTouched = new Set(prev.touched)
        newTouched.add(fieldKey)
      }

      return {
        ...prev,
        data: newData,
        errors: newErrors,
        touched: newTouched
      }
    })
  }, [memoizedFields, memoizedValidation, config.validationTrigger])

  const handleFieldBlur = useCallback((fieldKey: string) => {
    setState(prev => {
      const newTouched = new Set(prev.touched)
      newTouched.add(fieldKey)

      const fieldConfig = config.fields.find(f => f.key === fieldKey)
      if (fieldConfig?.onBlur) {
        const value = fieldConfig.getValue(prev.data)
        fieldConfig.onBlur(value, prev.data, fieldConfig)
      }

      // Validate single field on blur if validationTrigger is 'onBlur'
      const validationTrigger = config.validationTrigger || 'onChange'
      let newErrors = prev.errors

      if (validationTrigger === 'onBlur' && fieldConfig) {
        const value = fieldConfig.getValue(prev.data)
        const fieldError = validateField(value, fieldConfig, prev.data)

        newErrors = { ...prev.errors }
        if (fieldError) {
          newErrors[fieldKey] = fieldError
        } else {
          delete newErrors[fieldKey]
        }
      }

      return {
        ...prev,
        touched: newTouched,
        errors: newErrors
      }
    })
  }, [memoizedFields, config.validationTrigger])

  const handleFieldFocus = useCallback((fieldKey: string) => {
    const fieldConfig = memoizedFields.find(f => f.key === fieldKey)
    if (fieldConfig?.onFocus) {
      const value = fieldConfig.getValue(state.data)
      fieldConfig.onFocus(value, state.data, fieldConfig)
    }
  }, [memoizedFields, state.data])

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault()

    // Mark all fields as touched for validation display
    const allTouched = new Set(memoizedFields.map(f => f.key))
    setState(prev => ({
      ...prev,
      touched: allTouched,
      isSubmitting: true
    }))

    const errors = validateForm(state.data, memoizedFields, memoizedValidation)

    if (Object.keys(errors).length > 0) {
      setState(prev => ({
        ...prev,
        errors,
        isSubmitting: false
      }))
      return
    }

    try {
      await config.onSubmit(state.data, state.mode)
      setState(prev => ({
        ...prev,
        isSubmitting: false,
        touched: new Set() // Reset touched state after successful submit
      }))
    } catch (error) {
      setState(prev => ({
        ...prev,
        isSubmitting: false
      }))
    }
  }, [state.data, state.mode, memoizedFields, memoizedValidation, config.onSubmit])

  const handleModeChange = useCallback((newMode: FormMode) => {
    setState(prev => ({
      ...prev,
      mode: newMode,
      errors: {}, // Clear errors when changing modes
      touched: new Set() // Reset touched state
    }))

    if (config.onModeChange) {
      config.onModeChange(newMode)
    }
  }, [config])

  const getFormTitle = () => {
    switch (state.mode) {
      case 'edit':
        return config.editTitle || config.title
      case 'create':
        return config.createTitle || config.title
      default:
        return config.title
    }
  }

  const getVisibleFields = useMemo(() => {
    return memoizedFields.filter(field => {
      // Check mode-specific visibility
      if (field.editModeOnly && state.mode !== 'edit') return false
      if (field.createModeOnly && state.mode !== 'create') return false

      // Check conditional visibility
      if (field.showWhen && !checkConditionalRules(field.showWhen, state.data)) {
        return false
      }

      return true
    })
  }, [memoizedFields, state.mode, state.data])

  const isFieldEnabled = useCallback((fieldKey: string) => {
    const field = memoizedFields.find(f => f.key === fieldKey)
    if (!field) return true

    // Check conditional enable rules
    if (field.enableWhen && !checkConditionalRules(field.enableWhen, state.data)) {
      return false
    }

    return true
  }, [memoizedFields, state.data])

  const visibleFields = getVisibleFields
  const hasErrors = Object.keys(state.errors).length > 0

  const submitLabel = state.isSubmitting
    ? (config.submitLoadingLabel || 'Processing...')
    : (config.submitLabel ||
      (state.mode === 'edit' ? 'Update' :
        state.mode === 'create' ? 'Create' : 'Submit'))

  return (
    <div className={`p-4 border-b border-tui-border bg-tui-darker ${className}`}>
      {/* Header */}
      {(getFormTitle() || config.headerContent) && (
        <div className="mb-4">
          {getFormTitle() && (
            <h3 className="text-tui-accent text-sm font-mono mb-2">
              {getFormTitle()}
            </h3>
          )}
          {config.headerContent}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Form Fields */}
        {visibleFields.map((field) => {
          const value = field.getValue(state.data)
          const error = state.errors[field.key]
          const touched = state.touched.has(field.key)
          const enabled = isFieldEnabled(field.key)

          return (
            <FormField
              key={field.key}
              config={field}
              value={value}
              error={error}
              onChange={(newValue) => updateFieldValue(field.key, newValue)}
              onBlur={() => handleFieldBlur(field.key)}
              onFocus={() => handleFieldFocus(field.key)}
              mode={state.mode}
              disabled={!enabled}
              touched={touched}
            />
          )
        })}

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-2 pt-2">
          {state.mode !== 'view' && (
            <button
              type="submit"
              disabled={state.isSubmitting}
              className="tui-button disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {state.isSubmitting && (
                <span className="inline-flex items-center">
                  <LoadingSpinner size="sm" className="mr-2" />
                </span>
              )}
              {submitLabel}
            </button>
          )}

          {config.enableModeToggle && state.mode === 'view' && (
            <button
              type="button"
              onClick={() => handleModeChange('edit')}
              className="text-tui-accent hover:text-tui-accent-hover text-sm"
            >
              {config.editLabel || 'Edit'}
            </button>
          )}

          {state.mode !== 'view' && config.onCancel && (
            <button
              type="button"
              onClick={config.onCancel}
              className="text-tui-muted hover:text-tui-accent text-sm"
            >
              {config.cancelLabel || 'Cancel'}
            </button>
          )}

          {config.enableModeToggle && state.mode !== 'view' && (
            <button
              type="button"
              onClick={() => handleModeChange('view')}
              className="text-tui-muted hover:text-tui-accent text-sm"
            >
              View
            </button>
          )}
        </div>

        {/* Footer Content */}
        {config.footerContent && (
          <div className="pt-4">
            {config.footerContent}
          </div>
        )}
      </form>

      {/* Debug Info in Development */}
      {process.env.NODE_ENV === 'development' && hasErrors && (
        <div className="mt-4 p-2 bg-tui-red bg-opacity-10 border border-tui-red rounded text-xs">
          <strong>Form Errors:</strong>
          <pre>{JSON.stringify(state.errors, null, 2)}</pre>
        </div>
      )}
    </div>
  )
}

export default Form
