import React from 'react'

export type CheckboxVariant = 'terminal' | 'led' | 'binary' | 'ascii' | 'scanline' | 'switch'

export interface CheckboxProps {
  checked: boolean
  onChange: (checked: boolean) => void
  label: string
  variant?: CheckboxVariant
  disabled?: boolean
  className?: string
  id?: string
}

const Checkbox: React.FC<CheckboxProps> = ({
  checked,
  onChange,
  label,
  variant = 'terminal',
  disabled = false,
  className = '',
  id
}) => {
  const handleChange = () => {
    if (!disabled) {
      onChange(!checked)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault()
      handleChange()
    }
  }

  const renderCheckbox = () => {
    switch (variant) {
      case 'terminal':
        return (
          <span className="font-mono text-lg leading-none select-none">
            [{checked ? 'X' : ' '}]
          </span>
        )

      case 'led':
        return (
          <span
            className={`inline-block w-4 h-4 rounded-full border-2 transition-all duration-200 ${
              checked
                ? 'bg-tui-accent border-tui-accent shadow-lg'
                : 'border-tui-muted bg-tui-darker'
            }`}
            style={{
              boxShadow: checked ? '0 0 12px var(--tui-accent), 0 0 6px var(--tui-accent)' : 'none'
            }}
          >
            {checked && (
              <span
                className="block w-2 h-2 bg-white rounded-full m-0.5"
                style={{
                  boxShadow: '0 0 4px white'
                }}
              />
            )}
          </span>
        )

      case 'binary':
        return (
          <span className="font-mono text-lg leading-none select-none border border-tui-border px-1">
            {checked ? '1' : '0'}
          </span>
        )

      case 'ascii':
        return (
          <span className="font-mono text-lg leading-none select-none border border-tui-border px-1">
            {checked ? '√' : '_'}
          </span>
        )

      case 'scanline':
        return (
          <div
            className={`relative w-6 h-6 border-2 transition-all duration-200 ${
              checked
                ? 'border-tui-accent bg-tui-accent'
                : 'border-tui-muted bg-tui-darker'
            }`}
            style={{
              imageRendering: 'pixelated'
            }}
          >
            {checked && (
              <>
                {/* Scanline effect */}
                <div
                  className="absolute inset-0 opacity-30"
                  style={{
                    background: 'repeating-linear-gradient(0deg, transparent, transparent 1px, rgba(0,0,0,0.5) 1px, rgba(0,0,0,0.5) 2px)',
                    animation: 'scanline 2s linear infinite'
                  }}
                />
                {/* Status text */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xs font-mono text-tui-dark font-bold">✓</span>
                </div>
              </>
            )}
          </div>
        )

      case 'switch':
        return (
          <div
            className={`relative w-12 h-6 rounded-full border-2 transition-all duration-300 cursor-pointer ${
              checked
                ? 'bg-tui-accent border-tui-accent'
                : 'bg-tui-darker border-tui-muted'
            }`}
          >
            {/* Switch track labels */}
            <div className="absolute inset-0 flex items-center justify-between px-1 text-xs font-mono font-bold select-none">
              <span className={`transition-opacity duration-300 ${checked ? 'opacity-100 text-tui-dark' : 'opacity-0'}`}>
                ON
              </span>
              <span className={`transition-opacity duration-300 ${!checked ? 'opacity-100 text-tui-light' : 'opacity-0'}`}>
                OFF
              </span>
            </div>
            {/* Switch handle */}
            <div
              className={`absolute top-0.5 w-5 h-5 bg-white rounded-full border border-tui-border shadow-lg transition-all duration-300 transform ${
                checked ? 'translate-x-6' : 'translate-x-0.5'
              }`}
              style={{
                boxShadow: checked
                  ? '0 2px 4px rgba(0,0,0,0.3), 0 0 8px var(--tui-accent)'
                  : '0 2px 4px rgba(0,0,0,0.3)'
              }}
            />
          </div>
        )

      default:
        return null
    }
  }

  return (
    <label
      htmlFor={id}
      className={`flex items-center gap-2 cursor-pointer font-mono transition-opacity duration-200 ${
        disabled ? 'opacity-50 cursor-not-allowed' : 'hover:opacity-80'
      } ${className}`}
    >
      <div
        role="checkbox"
        aria-checked={checked}
        tabIndex={disabled ? -1 : 0}
        onKeyDown={handleKeyDown}
        onClick={handleChange}
        className="focus:outline-none focus:ring-2 focus:ring-tui-accent focus:ring-offset-2 focus:ring-offset-tui-dark rounded"
      >
        {renderCheckbox()}
      </div>
      <span className={disabled ? 'text-tui-muted' : 'text-tui-light'}>
        {label}
      </span>
      <input
        type="checkbox"
        id={id}
        checked={checked}
        onChange={() => {}}
        className="sr-only"
        disabled={disabled}
      />
    </label>
  )
}

export default Checkbox