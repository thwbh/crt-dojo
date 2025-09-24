import type { FormFieldConfig, ValidationRule, ConditionalRule, FormErrors } from './types'

export const validateField = (
  value: any,
  config: FormFieldConfig,
  formData: any
): string | null => {
  if (!config.validation) return null

  for (const rule of config.validation) {
    const error = validateRule(value, rule, formData)
    if (error) return error
  }

  return null
}

export const validateRule = (
  value: any,
  rule: ValidationRule,
  formData: any
): string | null => {
  switch (rule.type) {
    case 'required':
      if (value === null || value === undefined || value === '') {
        return rule.message
      }
      break

    case 'minLength':
      if (value && typeof value === 'string' && value.length < (rule.value as number)) {
        return rule.message
      }
      break

    case 'maxLength':
      if (value && typeof value === 'string' && value.length > (rule.value as number)) {
        return rule.message
      }
      break

    case 'pattern':
      if (value && typeof value === 'string') {
        const regex = new RegExp(rule.value as string)
        if (!regex.test(value)) {
          return rule.message
        }
      }
      break

    case 'custom':
      if (rule.validator && !rule.validator(value, formData)) {
        return rule.message
      }
      break
  }

  return null
}

export const validateForm = (
  formData: any,
  fields: FormFieldConfig[],
  customValidation?: (data: any) => { [key: string]: string } | null
): FormErrors => {
  const errors: FormErrors = {}

  // Validate individual fields
  for (const field of fields) {
    const value = field.getValue(formData)
    const error = validateField(value, field, formData)
    if (error) {
      errors[field.key] = error
    }
  }

  // Apply custom form-level validation
  if (customValidation) {
    const customErrors = customValidation(formData)
    if (customErrors) {
      Object.assign(errors, customErrors)
    }
  }

  return errors
}

export const checkConditionalRules = (
  rules: ConditionalRule[],
  formData: any
): boolean => {
  if (!rules || rules.length === 0) return true

  return rules.every(rule => checkConditionalRule(rule, formData))
}

export const checkConditionalRule = (
  rule: ConditionalRule,
  formData: any
): boolean => {
  const fieldValue = getNestedValue(formData, rule.field)

  switch (rule.operator) {
    case 'equals':
      return fieldValue === rule.value

    case 'notEquals':
      return fieldValue !== rule.value

    case 'contains':
      return typeof fieldValue === 'string' &&
        typeof rule.value === 'string' &&
        fieldValue.includes(rule.value)

    case 'notContains':
      return typeof fieldValue === 'string' &&
        typeof rule.value === 'string' &&
        !fieldValue.includes(rule.value)

    case 'exists':
      return fieldValue !== null && fieldValue !== undefined && fieldValue !== ''

    case 'notExists':
      return fieldValue === null || fieldValue === undefined || fieldValue === ''

    default:
      return true
  }
}

// Helper function to get nested values from objects
const getNestedValue = (obj: any, path: string): any => {
  return path.split('.').reduce((current, key) => {
    return current && current[key] !== undefined ? current[key] : undefined
  }, obj)
}
