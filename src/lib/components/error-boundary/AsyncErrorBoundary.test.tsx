import userEvent from '@testing-library/user-event'
import AsyncErrorBoundary from './AsyncErrorBoundary'
import { screen, render } from "@testing-library/react"
import { vi, describe, expect, it } from 'vitest'

describe('AsyncErrorBoundary', () => {
  it('renders children when no loading or error', () => {
    render(
      <AsyncErrorBoundary loading={false} error={null}>
        <div>Test Content</div>
      </AsyncErrorBoundary>
    )

    expect(screen.getByText('Test Content')).toBeInTheDocument()
  })

  it('renders loading state when loading is true', () => {
    render(
      <AsyncErrorBoundary loading={true} error={null}>
        <div>Test Content</div>
      </AsyncErrorBoundary>
    )

    expect(screen.getByText('Loading...')).toBeInTheDocument()
    expect(screen.queryByText('Test Content')).not.toBeInTheDocument()
  })

  it('renders custom loading message', () => {
    render(
      <AsyncErrorBoundary loading={true} error={null} loadingMessage="Fetching data...">
        <div>Test Content</div>
      </AsyncErrorBoundary>
    )

    expect(screen.getByText('Fetching data...')).toBeInTheDocument()
    expect(screen.queryByText('Loading...')).not.toBeInTheDocument()
  })

  it('renders error state when error is present', () => {
    render(
      <AsyncErrorBoundary loading={false} error="Something went wrong">
        <div>Test Content</div>
      </AsyncErrorBoundary>
    )

    expect(screen.getByText('Error')).toBeInTheDocument()
    expect(screen.getByText('Something went wrong')).toBeInTheDocument()
    expect(screen.queryByText('Test Content')).not.toBeInTheDocument()
  })

  it('renders retry button when onRetry is provided', async () => {
    const mockRetry = vi.fn()
    const user = userEvent;

    render(
      <AsyncErrorBoundary loading={false} error="Network error" onRetry={mockRetry}>
        <div>Test Content</div>
      </AsyncErrorBoundary>
    )

    const retryButton = screen.getByText('RETRY')
    expect(retryButton).toBeInTheDocument()

    await user.click(retryButton)
    expect(mockRetry).toHaveBeenCalledTimes(1)
  })

  it('does not render retry button when onRetry is not provided', () => {
    render(
      <AsyncErrorBoundary loading={false} error="Network error">
        <div>Test Content</div>
      </AsyncErrorBoundary>
    )

    expect(screen.queryByText('RETRY')).not.toBeInTheDocument()
  })

  it('renders custom fallback when provided', () => {
    const customFallback = (error: string) => <div>Custom error: {error}</div>

    render(
      <AsyncErrorBoundary loading={false} error="Test error" fallback={customFallback}>
        <div>Test Content</div>
      </AsyncErrorBoundary>
    )

    expect(screen.getByText('Custom error: Test error')).toBeInTheDocument()
    expect(screen.queryByText('Error')).not.toBeInTheDocument()
  })

  it('loading state takes precedence over error state', () => {
    render(
      <AsyncErrorBoundary loading={true} error="Some error">
        <div>Test Content</div>
      </AsyncErrorBoundary>
    )

    expect(screen.getByText('Loading...')).toBeInTheDocument()
    expect(screen.queryByText('Some error')).not.toBeInTheDocument()
  })
})
