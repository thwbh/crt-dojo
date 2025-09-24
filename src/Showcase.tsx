import React, { useState } from 'react'
import Form from './lib/components/form/Form'
import LoadingSpinner from './lib/components/loading-spinner/LoadingSpinner'
import LoadingState from './lib/components/loading-state/LoadingState'
import ErrorDisplay from './lib/components/error-display/ErrorDisplay'
import Background from './lib/components/background/Background'
import ErrorBoundary from './lib/components/error-boundary/ErrorBoundary'
import Checkbox from './lib/components/checkbox/Checkbox'
import LoadingIndicator from './lib/components/loading-indicator/LoadingIndicator'
import { ThemeProvider, useTheme } from './lib/theme/ThemeProvider'
import type { FormConfig } from './lib/components/form/types'
import type { CheckboxVariant } from './lib/components/checkbox/Checkbox'
import type { LoadingIndicatorVariant } from './lib/components/loading-indicator/LoadingIndicator'

// Sample form configurations
const userFormConfig: FormConfig = {
  title: 'User Profile',
  mode: 'edit',
  enableModeToggle: true,
  fields: [
    {
      key: 'name',
      type: 'text',
      label: 'Full Name',
      placeholder: 'Enter your full name',
      required: true,
      getValue: (data) => data.name || '',
      setValue: (data, value) => data.name = value,
      validation: [
        { type: 'required', message: 'Name is required' },
        { type: 'minLength', value: 2, message: 'Name must be at least 2 characters' }
      ]
    },
    {
      key: 'email',
      type: 'email',
      label: 'Email',
      placeholder: 'Enter your email',
      required: true,
      getValue: (data) => data.email || '',
      setValue: (data, value) => data.email = value,
      validation: [
        { type: 'required', message: 'Email is required' }
      ]
    },
    {
      key: 'role',
      type: 'select',
      label: 'Role',
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'User', value: 'user' },
        { label: 'Guest', value: 'guest' }
      ],
      getValue: (data) => data.role || 'user',
      setValue: (data, value) => data.role = value
    },
    {
      key: 'bio',
      type: 'textarea',
      label: 'Bio',
      placeholder: 'Tell us about yourself',
      rows: 4,
      getValue: (data) => data.bio || '',
      setValue: (data, value) => data.bio = value
    },
    {
      key: 'notifications',
      type: 'checkbox',
      label: 'Enable Notifications',
      getValue: (data) => data.notifications || false,
      setValue: (data, value) => data.notifications = value
    }
  ],
  onSubmit: async (data) => {
    console.log('Form submitted:', data)
    await new Promise(resolve => setTimeout(resolve, 1000))
    alert('Form submitted successfully!')
  }
}

const contactFormConfig: FormConfig = {
  title: 'Contact Us',
  mode: 'create',
  fields: [
    {
      key: 'subject',
      type: 'text',
      label: 'Subject',
      placeholder: 'What is this regarding?',
      required: true,
      getValue: (data) => data.subject || '',
      setValue: (data, value) => data.subject = value
    },
    {
      key: 'message',
      type: 'textarea',
      label: 'Message',
      placeholder: 'Your message here...',
      rows: 6,
      required: true,
      getValue: (data) => data.message || '',
      setValue: (data, value) => data.message = value,
      validation: [
        { type: 'required', message: 'Message is required' },
        { type: 'minLength', value: 10, message: 'Message must be at least 10 characters' }
      ]
    }
  ],
  onSubmit: async (data) => {
    console.log('Contact form submitted:', data)
    await new Promise(resolve => setTimeout(resolve, 1500))
    alert('Message sent!')
  }
}

const ComponentSection: React.FC<{ title: string, children: React.ReactNode, className?: string }> = ({
  title,
  children,
  className = ''
}) => (
  <div className={`tui-panel mb-6 ${className}`}>
    <div className="tui-panel-header">
      <h2 className="text-lg font-mono" style={{ color: 'var(--tui-accent)' }}>{title}</h2>
    </div>
    <div className="p-4 space-y-4">
      {children}
    </div>
  </div>
)

const ShowcaseContent: React.FC = () => {
  const { setTheme, themeName } = useTheme()
  const [showError, setShowError] = useState(false)
  const [loadingDemo, setLoadingDemo] = useState(false)
  const [checkboxStates, setCheckboxStates] = useState<Record<CheckboxVariant, boolean>>({
    terminal: true,
    led: false,
    binary: true,
    ascii: false,
    scanline: true,
    switch: false
  })

  const handleLoadingDemo = async () => {
    setLoadingDemo(true)
    await new Promise(resolve => setTimeout(resolve, 2000))
    setLoadingDemo(false)
  }

  const ErrorComponent = () => {
    if (showError) {
      throw new Error('This is a demo error!')
    }
    return <div>No error - click the button above to trigger one</div>
  }

  return (
    <Background>
      <div className="min-h-screen p-6" style={{ color: 'var(--tui-light)' }}>
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-mono mb-4" style={{ color: 'var(--tui-accent)' }}>CRT-Dojo Component Showcase</h1>
          <p style={{ color: 'var(--tui-muted)' }}>A terminal-inspired UI component library</p>

          {/* Theme Switcher */}
          <div className="mt-4 flex justify-center gap-2 flex-wrap">
            <button
              onClick={() => setTheme('crt-dojo')}
              className={`tui-button ${themeName === 'crt-dojo' ? 'text-black' : ''}`}
              style={themeName === 'crt-dojo' ? { backgroundColor: 'var(--tui-accent)' } : {}}
            >
              CRT Dojo
            </button>
            <button
              onClick={() => setTheme('green-terminal')}
              className={`tui-button ${themeName === 'green-terminal' ? 'text-black' : ''}`}
              style={themeName === 'green-terminal' ? { backgroundColor: 'var(--tui-accent)' } : {}}
            >
              Green
            </button>
            <button
              onClick={() => setTheme('blue-terminal')}
              className={`tui-button ${themeName === 'blue-terminal' ? 'text-black' : ''}`}
              style={themeName === 'blue-terminal' ? { backgroundColor: 'var(--tui-accent)' } : {}}
            >
              Blue
            </button>
            <button
              onClick={() => setTheme('orange-terminal')}
              className={`tui-button ${themeName === 'orange-terminal' ? 'text-black' : ''}`}
              style={themeName === 'orange-terminal' ? { backgroundColor: 'var(--tui-accent)' } : {}}
            >
              Orange
            </button>
              <button
                  onClick={() => setTheme('retro')}
                  className={`tui-button ${themeName === 'retro' ? 'text-black' : ''}`}
                  style={themeName === 'retro' ? { backgroundColor: 'var(--tui-accent)' } : {}}
              >
                  CRT
              </button>
          </div>
        </div>

          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Form Components */}
            <ComponentSection title="Configurable Form - User Profile">
              <Form
                config={userFormConfig}
                initialData={{
                  name: 'John Doe',
                  email: 'john@example.com',
                  role: 'admin',
                  bio: 'Software developer with 5 years experience',
                  notifications: true
                }}
              />
            </ComponentSection>

            <ComponentSection title="Configurable Form - Contact">
              <Form config={contactFormConfig} />
            </ComponentSection>

            {/* Loading Components */}
            <ComponentSection title="Loading Components">
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-mono mb-2" style={{ color: 'var(--tui-accent)' }}>Loading Spinners</h3>
                  <div className="flex gap-4 items-center">
                    <LoadingSpinner size="sm" />
                    <LoadingSpinner size="md" />
                    <LoadingSpinner size="lg" />
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-mono mb-2" style={{ color: 'var(--tui-accent)' }}>Loading State</h3>
                  <button onClick={handleLoadingDemo} className="tui-button mb-2">
                    Demo Loading State
                  </button>
                  {loadingDemo ? (
                    <LoadingState message="Processing your request..." />
                  ) : (
                    <div className="p-4 border border-tui-border rounded bg-tui-darker">
                      Content loaded successfully!
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="text-sm font-mono mb-2" style={{ color: 'var(--tui-accent)' }}>Retro Loading Indicators</h3>
                  <div className="space-y-2">
                    {(['rotating-chars', 'progress-dots', 'bracket-progress', 'block-chars', 'blinking-text', 'terminal-cursor', 'retro-spinner'] as LoadingIndicatorVariant[]).map((variant) => (
                      <div key={variant} className="flex items-center justify-between p-2 border border-tui-border rounded bg-tui-darker">
                        <span className="text-xs font-mono capitalize" style={{ color: 'var(--tui-muted)' }}>
                          {variant.replace('-', ' ')}:
                        </span>
                        <LoadingIndicator
                          variant={variant}
                          message={variant === 'bracket-progress' || variant === 'block-chars' ? 'Installing' : 'Processing'}
                          speed="normal"
                          progress={variant === 'bracket-progress' || variant === 'block-chars' ? undefined : 0}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ComponentSection>

            {/* Error Components */}
            <ComponentSection title="Error Handling">
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-mono mb-2" style={{ color: 'var(--tui-accent)' }}>Error Display</h3>
                  <ErrorDisplay
                    error="This is a sample error message"
                    onClearError={() => {}}
                  />
                </div>

                <div>
                  <h3 className="text-sm font-mono mb-2" style={{ color: 'var(--tui-accent)' }}>Error Boundary</h3>
                  <button
                    onClick={() => setShowError(!showError)}
                    className="tui-button mb-2"
                  >
                    {showError ? 'Reset Error' : 'Trigger Error'}
                  </button>
                  <ErrorBoundary>
                    <ErrorComponent />
                  </ErrorBoundary>
                </div>
              </div>
            </ComponentSection>

            {/* Checkbox Components */}
            <ComponentSection title="Retro Checkboxes" className="lg:col-span-2">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {(['terminal', 'led', 'binary', 'ascii', 'scanline', 'switch'] as CheckboxVariant[]).map((variant) => (
                  <div key={variant} className="space-y-2">
                    <h3 className="text-sm font-mono mb-2 capitalize" style={{ color: 'var(--tui-accent)' }}>
                      {variant} Style
                    </h3>
                    <Checkbox
                      variant={variant}
                      checked={checkboxStates[variant]}
                      onChange={(checked) => setCheckboxStates(prev => ({ ...prev, [variant]: checked }))}
                      label="Enable Notifications"
                    />
                    <Checkbox
                      variant={variant}
                      checked={false}
                      onChange={() => {}}
                      label="Disabled Option"
                      disabled
                    />
                  </div>
                ))}
              </div>
            </ComponentSection>

            {/* Basic UI Elements */}
            <ComponentSection title="UI Elements" className="lg:col-span-2">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <h3 className="text-sm font-mono mb-2" style={{ color: 'var(--tui-accent)' }}>Buttons</h3>
                  <div className="space-y-2">
                    <button className="tui-button w-full">Primary Button</button>
                    <button className="tui-close-button">×</button>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-mono mb-2" style={{ color: 'var(--tui-accent)' }}>Table</h3>
                  <table className="tui-table w-full">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Component A</td>
                        <td>Active</td>
                      </tr>
                      <tr>
                        <td>Component B</td>
                        <td>Inactive</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div>
                  <h3 className="text-sm font-mono mb-2" style={{ color: 'var(--tui-accent)' }}>Colors</h3>
                  <div className="space-y-1 text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-tui-accent"></div>
                      <span>Accent</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-tui-green"></div>
                      <span>Green</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-tui-yellow"></div>
                      <span>Yellow</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-tui-red"></div>
                      <span>Red</span>
                    </div>
                  </div>
                </div>
              </div>
            </ComponentSection>
          </div>

        {/* Footer */}
        <div className="text-center mt-12 text-tui-muted">
          <p className="text-sm font-mono">
            CRT-Dojo UI Library • Terminal-inspired components for modern web applications
          </p>
        </div>
      </div>
    </Background>
  )
}

const Showcase: React.FC = () => {
  return (
    <ThemeProvider defaultTheme="crt-dojo">
      <ShowcaseContent />
    </ThemeProvider>
  )
}

export default Showcase