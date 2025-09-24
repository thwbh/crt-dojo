export type FieldType =
  | 'text'
  | 'password'
  | 'email'
  | 'date'
  | 'datetime-local'
  | 'textarea'
  | 'select'
  | 'checkbox'
  | 'number'

export type ValidationRule = {
  type: 'required' | 'minLength' | 'maxLength' | 'pattern' | 'custom'
  value?: string | number
  message: string
  validator?: (value: any, formData: any) => boolean
}

export type ConditionalRule = {
  field: string
  operator: 'equals' | 'notEquals' | 'contains' | 'notContains' | 'exists' | 'notExists'
  value?: any
}

export type SelectOption = {
  label: string
  value: string | number
}

export type FormFieldConfig = {
  key: string
  type: FieldType
  label: string
  placeholder?: string
  helpText?: string
  required?: boolean
  disabled?: boolean

  // Field-specific props
  rows?: number // for textarea
  options?: SelectOption[] // for select
  min?: number // for number/date
  max?: number // for number/date
  step?: number // for number

  // Validation
  validation?: ValidationRule[]

  // Conditional display/enable
  showWhen?: ConditionalRule[]
  enableWhen?: ConditionalRule[]

  // Edit mode specific
  editModeOnly?: boolean
  createModeOnly?: boolean

  // Data accessor functions
  getValue: (data: any) => any
  setValue: (data: any, value: any) => any

  // Event handlers
  onChange?: (value: any, formData: any, fieldConfig: FormFieldConfig) => void
  onBlur?: (value: any, formData: any, fieldConfig: FormFieldConfig) => void
  onFocus?: (value: any, formData: any, fieldConfig: FormFieldConfig) => void
}

export type FormMode = 'create' | 'edit' | 'view'

export type ValidationTrigger = 'onChange' | 'onBlur' | 'onSubmit'

export type FormConfig = {
  title?: string
  editTitle?: string
  createTitle?: string

  // Form behavior
  mode: FormMode
  enableModeToggle?: boolean

  // Validation configuration
  validationTrigger?: ValidationTrigger // Default: 'onChange'

  // Submit configuration
  submitLabel?: string
  submitLoadingLabel?: string
  cancelLabel?: string
  editLabel?: string

  // Fields configuration
  fields: FormFieldConfig[]

  // Form-level validation
  customValidation?: (formData: any) => { [fieldKey: string]: string } | null

  // Event handlers
  onSubmit: (formData: any, mode: FormMode) => void | Promise<void>
  onCancel?: () => void
  onModeChange?: (newMode: FormMode) => void

  // Additional content
  headerContent?: React.ReactNode
  footerContent?: React.ReactNode
}

export type FormErrors = {
  [fieldKey: string]: string
}

export type FormState = {
  data: any
  errors: FormErrors
  touched: Set<string>
  isSubmitting: boolean
  mode: FormMode
}