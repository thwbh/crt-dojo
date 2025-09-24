import LoadingSpinner from './LoadingSpinner'
import {render} from "@testing-library/react";
import {describe, expect, it } from 'vitest'

describe('LoadingSpinner', () => {
  it('renders with default props', () => {
    const { container } = render(<LoadingSpinner />)

    const spinner = container.querySelector('.animate-spin')
    expect(spinner).toBeDefined()
    expect(spinner).toHaveClass('animate-spin', 'w-6', 'h-6')
  })

  it('renders with small size', () => {
    const { container } = render(<LoadingSpinner size="sm" />)

    const spinner = container.querySelector('.animate-spin')
    expect(spinner).toHaveClass('w-4', 'h-4')
  })

  it('renders with large size', () => {
    const { container } = render(<LoadingSpinner size="lg" />)

    const spinner = container.querySelector('.animate-spin')
    expect(spinner).toHaveClass('w-8', 'h-8')
  })

  it('applies custom className', () => {
    const { container } = render(<LoadingSpinner className="custom-class" />)

    const spinner = container.querySelector('.animate-spin')
    expect(spinner).toHaveClass('custom-class')
  })
})