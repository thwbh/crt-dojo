import LoadingState from './LoadingState'
import { screen, render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

describe('LoadingState', () => {
  it('renders with default message', () => {
    const { container } = render(<LoadingState />)

    expect(screen.getByText('Loading...')).toBeInTheDocument()
    expect(container.querySelector('.animate-spin')).toHaveClass('animate-spin')
  })

  it('renders with custom message', () => {
    render(<LoadingState message="Loading data..." />)

    expect(screen.getByText('Loading data...')).toBeInTheDocument()
    expect(screen.queryByText('Loading...')).not.toBeInTheDocument()
  })

  it('applies fullHeight class when fullHeight is true', () => {
    render(<LoadingState fullHeight />)

    const container = screen.getByText('Loading...').closest('div')
    expect(container).toHaveClass('min-h-64')
  })

  it('applies custom className', () => {
    render(<LoadingState className="custom-loading" />)

    const container = screen.getByText('Loading...').closest('div')
    expect(container).toHaveClass('custom-loading')
  })

  it('renders LoadingSpinner with correct size', () => {
    const { container } = render(<LoadingState />)

    const spinner = container.querySelector('.animate-spin')
    expect(spinner).toHaveClass('w-8', 'h-8', 'mb-4')
  })
})
