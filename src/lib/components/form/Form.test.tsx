import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Form from './Form'
import type { FormConfig, FormFieldConfig } from './types'
import { vi, describe, beforeEach, expect, it } from 'vitest'

interface UserData {
    username?: string
    email?: string
    password?: string
}

const getUsernameValue = (data: UserData) => data['username'] || ''
const setUsernameValue = (data: UserData, value: string) => { data['username'] = value }
const getEmailValue = (data: UserData) => data['email'] || ''
const setEmailValue = (data: UserData, value: string) => { data['email'] = value }

const basicFields: FormFieldConfig[] = [
  {
    key: 'username',
    type: 'text',
    label: 'Username',
    placeholder: 'Enter username',
    required: true,
    getValue: getUsernameValue,
    setValue: setUsernameValue,
    validation: [
      { type: 'required', message: 'Username is required' },
      { type: 'minLength', value: 3, message: 'Username must be at least 3 characters' }
    ]
  },
  {
    key: 'email',
    type: 'email',
    label: 'Email',
    placeholder: 'Enter email',
    getValue: getEmailValue,
    setValue: setEmailValue,
    validation: [
      { type: 'pattern', value: '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$', message: 'Invalid email format' }
    ]
  }
]

// Stable initial data objects to prevent infinite loops
// const emptyInitialData = {}
const testUserData = { username: 'testuser', email: 'test@example.com' }
const testData = { username: 'test', email: 'test@example.com' }
const testUsernameData = { username: 'test' }

// Helper function to create a basic form config
const createBasicFormConfig = (overrides: Partial<FormConfig> = {}): FormConfig => ({
  title: 'Test Form',
  mode: 'create',
  fields: basicFields,
  onSubmit: vi.fn(() => new Promise<void>(resolve => setTimeout(resolve, 100))),
  ...overrides
})

describe('Form', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('Basic Rendering', () => {
    it('renders form with title and fields', () => {
      const config = createBasicFormConfig()
      render(<Form config={config} />)

      expect(screen.getByText('Test Form')).toBeInTheDocument()
      expect(screen.getByLabelText(/username/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
      expect(screen.getByRole('button', { name: /create/i })).toBeInTheDocument()
    })

    it('renders with initial data', () => {
      const config = createBasicFormConfig()

      render(<Form config={config} initialData={testUserData} />)

      expect(screen.getByDisplayValue('testuser')).toBeInTheDocument()
      expect(screen.getByDisplayValue('test@example.com')).toBeInTheDocument()
    })

    it('applies custom className', () => {
      const config = createBasicFormConfig()
      const { container } = render(<Form config={config} className="custom-form" />)

      expect(container.firstChild).toHaveClass('custom-form')
    })
  })

  describe('Form Modes', () => {
    it('renders in create mode with Create button', () => {
      const config = createBasicFormConfig({ mode: 'create' })
      render(<Form config={config} />)

      expect(screen.getByRole('button', { name: /create/i })).toBeInTheDocument()
    })

    it('renders in edit mode with Update button', () => {
      const config = createBasicFormConfig({ mode: 'edit' })
      render(<Form config={config} />)

      expect(screen.getByRole('button', { name: /update/i })).toBeInTheDocument()
    })

    it('renders in view mode without submit button', () => {
      const config = createBasicFormConfig({ mode: 'view' })
      render(<Form config={config} />)

      expect(screen.queryByRole('button', { name: /submit/i })).not.toBeInTheDocument()
      expect(screen.queryByRole('button', { name: /create/i })).not.toBeInTheDocument()
      expect(screen.queryByRole('button', { name: /update/i })).not.toBeInTheDocument()
    })

    it('shows mode toggle buttons when enableModeToggle is true', () => {
      const config = createBasicFormConfig({
        mode: 'view',
        enableModeToggle: true,
        onModeChange: vi.fn()
      })
      render(<Form config={config} />)

      expect(screen.getByRole('button', { name: /edit/i })).toBeInTheDocument()
    })
  })

  describe('Validation Triggers', () => {
    it('validates on change by default (onChange trigger)', async () => {
      const config = createBasicFormConfig()
      render(<Form config={config} />)

      const usernameInput = screen.getByLabelText(/username/i)

      // Type invalid input (less than 3 characters)
      await userEvent.type(usernameInput, 'ab')

      // Error should appear immediately
      await waitFor(() => {
        expect(screen.getByText('Username must be at least 3 characters')).toBeInTheDocument()
      })
    })

    it('validates only on blur when validationTrigger is onBlur', async () => {
      const config = createBasicFormConfig({ validationTrigger: 'onBlur' })
      render(<Form config={config} />)

      const usernameInput = screen.getByLabelText(/username/i)

      // Type invalid input (less than 3 characters)
      await userEvent.type(usernameInput, 'ab')

      // Error should NOT appear immediately
      expect(screen.queryByText('Username must be at least 3 characters')).not.toBeInTheDocument()

      // Blur the input
      fireEvent.blur(usernameInput)

      // Error should appear after blur
      await waitFor(() => {
        expect(screen.getByText('Username must be at least 3 characters')).toBeInTheDocument()
      })
    })

    it('validates only on submit when validationTrigger is onSubmit', async () => {
      const config = createBasicFormConfig({ validationTrigger: 'onSubmit' })
      render(<Form config={config} />)

      const usernameInput = screen.getByLabelText(/username/i)
      const submitButton = screen.getByRole('button', { name: /create/i })

      // Type invalid input and blur
      await userEvent.type(usernameInput, 'ab')
      fireEvent.blur(usernameInput)

      // Error should NOT appear
      expect(screen.queryByText('Username must be at least 3 characters')).not.toBeInTheDocument()

      // Click submit
      fireEvent.click(submitButton)

      // Error should appear after submit attempt
      await waitFor(() => {
        expect(screen.getByText('Username must be at least 3 characters')).toBeInTheDocument()
      })
    })
  })

  describe('Form Validation', () => {
    it('shows required field errors on submit', async () => {
      const config = createBasicFormConfig()
      render(<Form config={config} />)

      const submitButton = screen.getByRole('button', { name: /create/i })
      fireEvent.click(submitButton)

      await waitFor(() => {
        expect(screen.getByText('Username is required')).toBeInTheDocument()
      })
    })

    it('shows validation errors for invalid input', async () => {
      const config = createBasicFormConfig()
      render(<Form config={config} />)

      const emailInput = screen.getByLabelText(/email/i)
      userEvent.type(emailInput, 'invalid-email')

      await waitFor(() => {
        expect(screen.getByText('Invalid email format')).toBeInTheDocument()
      })
    })

    it('clears validation errors when input becomes valid', async () => {
      const config = createBasicFormConfig()
      render(<Form config={config} />)

      const usernameInput = screen.getByLabelText(/username/i)

      // Enter invalid input
      userEvent.type(usernameInput, 'ab')
      await waitFor(() => {
        expect(screen.getByText('Username must be at least 3 characters')).toBeInTheDocument()
      })

      // Fix the input
      userEvent.clear(usernameInput)
      userEvent.type(usernameInput, 'validusername')

      await waitFor(() => {
        expect(screen.queryByText('Username must be at least 3 characters')).not.toBeInTheDocument()
      })
    })

    it('applies custom form-level validation', async () => {
      const config = createBasicFormConfig({
        customValidation: (data) => {
          const errors: { [key: string]: string } = {}
          if (data.username === 'admin' && data.email !== 'admin@example.com') {
            errors.email = 'Admin must use admin@example.com'
          }
          return Object.keys(errors).length > 0 ? errors : null
        }
      })

      render(<Form config={config} />)

      const usernameInput = screen.getByLabelText(/username/i)
      const emailInput = screen.getByLabelText(/email/i)

      fireEvent.change(usernameInput, { target: { value: 'admin' } })
      fireEvent.change(emailInput, { target: { value: 'user@example.com' } })

      await waitFor(() => {
        expect(screen.getByText('Admin must use admin@example.com')).toBeInTheDocument()
      })
    })
  })

  describe('Form Submission', () => {
    it('calls onSubmit with form data when valid', async () => {
      const onSubmit = vi.fn()
      const config = createBasicFormConfig({ onSubmit })

      render(<Form config={config} />)

      const usernameInput = screen.getByLabelText(/username/i)
      const emailInput = screen.getByLabelText(/email/i)
      const submitButton = screen.getByRole('button', { name: /create/i })

      fireEvent.change(usernameInput, { target: { value: 'testuser' } })
      fireEvent.change(emailInput, { target: { value: 'test@example.com' } })
      fireEvent.click(submitButton)

      await waitFor(() => {
        expect(onSubmit).toHaveBeenCalledWith(
          { username: 'testuser', email: 'test@example.com' },
          'create'
        )
      })
    })

    it('does not call onSubmit when form is invalid', async () => {
      const onSubmit = vi.fn()
      const config = createBasicFormConfig({ onSubmit })

      render(<Form config={config} />)

      const submitButton = screen.getByRole('button', { name: /create/i })
      fireEvent.click(submitButton)

      await waitFor(() => {
        expect(screen.getByText('Username is required')).toBeInTheDocument()
      })

      expect(onSubmit).not.toHaveBeenCalled()
    })

    it('shows loading state during submission', async () => {
      const config = createBasicFormConfig({ submitLoadingLabel: 'Submitting...' })

      render(<Form config={config} initialData={testData} />)

      const submitButton = screen.getByRole('button', { name: /create/i })
      fireEvent.click(submitButton)

      await waitFor(() => {
        expect(screen.getByText('Submitting...')).toBeInTheDocument()
      })
    })
  })

  describe('Conditional Fields', () => {
    it('shows/hides fields based on showWhen conditions', async () => {
      const config = createBasicFormConfig({
        fields: [
          ...createBasicFormConfig().fields,
          {
            key: 'adminEmail',
            type: 'email',
            label: 'Admin Email',
            getValue: (data) => data.adminEmail || '',
            setValue: (data, value) => { data.adminEmail = value },
            showWhen: [{ field: 'username', operator: 'equals', value: 'admin' }]
          }
        ]
      })

      render(<Form config={config} />)

      // Admin email field should not be visible initially
      expect(screen.queryByLabelText(/admin email/i)).not.toBeInTheDocument()

      // Type 'admin' in username
      const usernameInput = screen.getByLabelText(/username/i)
      fireEvent.change(usernameInput, { target: { value: 'admin' } })

      // Admin email field should now be visible
      await waitFor(() => {
        expect(screen.getByLabelText(/admin email/i)).toBeInTheDocument()
      })
    })

    it('enables/disables fields based on enableWhen conditions', async () => {
      const config = createBasicFormConfig({
        fields: [
          ...createBasicFormConfig().fields,
          {
            key: 'confirmEmail',
            type: 'email',
            label: 'Confirm Email',
            getValue: (data) => data.confirmEmail || '',
            setValue: (data, value) => { data.confirmEmail = value },
            enableWhen: [{ field: 'email', operator: 'exists' }]
          }
        ]
      })

      render(<Form config={config} />)

      const confirmEmailInput = screen.getByLabelText(/confirm email/i)

      // Should be disabled initially
      expect(confirmEmailInput).toBeDisabled()

      // Enter email
      const emailInput = screen.getByLabelText(/^email$/i)
      await userEvent.type(emailInput, 'test@example.com')

      // Should be enabled now
      await waitFor(() => {
        expect(confirmEmailInput).toBeEnabled()
      })
    })
  })

  describe('Mode-Specific Fields', () => {
    it('shows createModeOnly fields only in create mode', () => {
      const config = createBasicFormConfig({
        fields: [
          {
            key: 'password',
            type: 'password',
            label: 'Password',
            createModeOnly: true,
            getValue: (data) => data.password || '',
            setValue: (data, value) => { data.password = value }
          }
        ]
      })

      // Render in create mode
      const { rerender } = render(<Form config={{ ...config, mode: 'create' }} />)
      expect(screen.getByLabelText(/password/i)).toBeInTheDocument()

      // Rerender in edit mode
      rerender(<Form config={{ ...config, mode: 'edit' }} />)
      expect(screen.queryByLabelText(/password/i)).not.toBeInTheDocument()
    })

    it('shows editModeOnly fields only in edit mode', () => {
      const config = createBasicFormConfig({
        fields: [
          {
            key: 'lastModified',
            type: 'text',
            label: 'Last Modified',
            editModeOnly: true,
            getValue: (data) => data.lastModified || '',
            setValue: (data, value) => { data.lastModified = value }
          }
        ]
      })

      // Render in create mode
      const { rerender } = render(<Form config={{ ...config, mode: 'create' }} />)
      expect(screen.queryByLabelText(/last modified/i)).not.toBeInTheDocument()

      // Rerender in edit mode
      rerender(<Form config={{ ...config, mode: 'edit' }} />)
      expect(screen.getByLabelText(/last modified/i)).toBeInTheDocument()
    })
  })

  describe('Field Event Handlers', () => {
    it('calls field onChange handler', async () => {
      const onChange = vi.fn()
      const config = createBasicFormConfig({
        fields: [
          {
            ...createBasicFormConfig().fields[0],
            onChange
          }
        ]
      })

      render(<Form config={config} />)

      const usernameInput = screen.getByLabelText(/username/i)
      await userEvent.type(usernameInput, 'test')

      expect(onChange).toHaveBeenCalledWith('test', { username: 'test' }, expect.any(Object))
    })

    it('calls field onBlur handler', () => {
      const onBlur = vi.fn()
      const config = createBasicFormConfig({
        fields: [
          {
            ...createBasicFormConfig().fields[0],
            onBlur
          }
        ]
      })

      render(<Form config={config} initialData={testUsernameData} />)

      const usernameInput = screen.getByLabelText(/username/i)
      fireEvent.blur(usernameInput)

      expect(onBlur).toHaveBeenCalledWith('test', { username: 'test' }, expect.any(Object))
    })

    it('calls field onFocus handler', () => {
      const onFocus = vi.fn()
      const config = createBasicFormConfig({
        fields: [
          {
            ...createBasicFormConfig().fields[0],
            onFocus
          }
        ]
      })

      render(<Form config={config} initialData={testUsernameData} />)

      const usernameInput = screen.getByLabelText(/username/i)
      fireEvent.focus(usernameInput)

      expect(onFocus).toHaveBeenCalledWith('test', { username: 'test' }, expect.any(Object))
    })
  })

  describe('Form Titles', () => {
    it('shows different titles for different modes', () => {
      const config = createBasicFormConfig({
        title: 'Default Title',
        createTitle: 'Create User',
        editTitle: 'Edit User'
      })

      // Create mode
      const { rerender } = render(<Form config={{ ...config, mode: 'create' }} />)
      expect(screen.getByText('Create User')).toBeInTheDocument()

      // Edit mode
      rerender(<Form config={{ ...config, mode: 'edit' }} />)
      expect(screen.getByText('Edit User')).toBeInTheDocument()

      // View mode falls back to default title
      rerender(<Form config={{ ...config, mode: 'view' }} />)
      expect(screen.getByText('Default Title')).toBeInTheDocument()
    })
  })

  describe('Header and Footer Content', () => {
    it('renders header content', () => {
      const config = createBasicFormConfig({
        headerContent: <div data-testid="header-content">Custom Header</div>
      })

      render(<Form config={config} />)
      expect(screen.getByTestId('header-content')).toBeInTheDocument()
    })

    it('renders footer content', () => {
      const config = createBasicFormConfig({
        footerContent: <div data-testid="footer-content">Custom Footer</div>
      })

      render(<Form config={config} />)
      expect(screen.getByTestId('footer-content')).toBeInTheDocument()
    })
  })
})
