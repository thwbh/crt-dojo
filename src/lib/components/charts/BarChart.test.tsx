import React from 'react'
import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import BarChart from './BarChart'

describe('BarChart', () => {
  const mockGetCategoryColor = vi.fn((category?: string) => {
    switch (category) {
      case 'high': return 'text-red-500'
      case 'medium': return 'text-yellow-500'
      case 'low': return 'text-green-500'
      default: return 'text-gray-500'
    }
  })

  const sampleData = [
    { label: 'Jan', value: 100, category: 'high' },
    { label: 'Feb', value: 80, category: 'medium' },
    { label: 'Mar', value: 60, category: 'low' },
    { label: 'Apr', value: 90, category: 'high' }
  ]

  beforeEach(() => {
    mockGetCategoryColor.mockClear()
  })

  it('renders chart with data', () => {
    render(
      <BarChart
        data={sampleData}
        getCategoryColor={mockGetCategoryColor}
      />
    )

    // Check that all labels are rendered
    expect(screen.getByText('Jan')).toBeInTheDocument()
    expect(screen.getByText('Feb')).toBeInTheDocument()
    expect(screen.getByText('Mar')).toBeInTheDocument()
    expect(screen.getByText('Apr')).toBeInTheDocument()

    // Check that all values are rendered
    expect(screen.getByText('100')).toBeInTheDocument()
    expect(screen.getByText('80')).toBeInTheDocument()
    expect(screen.getByText('60')).toBeInTheDocument()
    expect(screen.getByText('90')).toBeInTheDocument()
  })

  it('shows empty state when no data is provided', () => {
    const EmptyComponent = <div>No chart data available</div>

    render(
      <BarChart
        data={[]}
        getCategoryColor={mockGetCategoryColor}
        emptyComponent={EmptyComponent}
      />
    )

    expect(screen.getByText('No chart data available')).toBeInTheDocument()
  })

  it('shows default empty state when no data and no emptyComponent', () => {
    render(
      <BarChart
        data={[]}
        getCategoryColor={mockGetCategoryColor}
      />
    )

    expect(screen.getByText('No data')).toBeInTheDocument()
    expect(screen.getByText('Insufficient data to display chart.')).toBeInTheDocument()
  })

  it('calls getCategoryColor for each data item', () => {
    render(
      <BarChart
        data={sampleData}
        getCategoryColor={mockGetCategoryColor}
      />
    )

    expect(mockGetCategoryColor).toHaveBeenCalledWith('high')
    expect(mockGetCategoryColor).toHaveBeenCalledWith('medium')
    expect(mockGetCategoryColor).toHaveBeenCalledWith('low')
    expect(mockGetCategoryColor).toHaveBeenCalledTimes(4)
  })

  it('calculates bar widths as percentages of maximum value', () => {
    const { container } = render(
      <BarChart
        data={sampleData}
        getCategoryColor={mockGetCategoryColor}
      />
    )

    // Max value is 100, so bars should be:
    // Jan: 100% width
    // Feb: 80% width
    // Mar: 60% width
    // Apr: 90% width

    const bars = container.querySelectorAll('.bg-tui-accent')
    expect(bars).toHaveLength(4)

    // Check that bars have different widths based on values
    const barStyles = Array.from(bars).map(bar => bar.getAttribute('style'))
    expect(barStyles.some(style => style?.includes('100%'))).toBeTruthy()
    expect(barStyles.some(style => style?.includes('80%'))).toBeTruthy()
    expect(barStyles.some(style => style?.includes('60%'))).toBeTruthy()
    expect(barStyles.some(style => style?.includes('90%'))).toBeTruthy()
  })

  it('applies custom className', () => {
    const { container } = render(
      <BarChart
        data={sampleData}
        getCategoryColor={mockGetCategoryColor}
        className="custom-chart"
      />
    )

    expect(container.firstChild).toHaveClass('custom-chart')
  })

  it('handles zero values correctly', () => {
    const dataWithZeros = [
      { label: 'Jan', value: 0, category: 'low' },
      { label: 'Feb', value: 50, category: 'medium' }
    ]

    render(
      <BarChart
        data={dataWithZeros}
        getCategoryColor={mockGetCategoryColor}
      />
    )

    expect(screen.getByText('0')).toBeInTheDocument()
    expect(screen.getByText('50')).toBeInTheDocument()
  })

  it('handles single data point correctly', () => {
    const singleData = [{ label: 'Only', value: 42, category: 'high' }]

    render(
      <BarChart
        data={singleData}
        getCategoryColor={mockGetCategoryColor}
      />
    )

    expect(screen.getByText('Only')).toBeInTheDocument()
    expect(screen.getByText('42')).toBeInTheDocument()
  })

  it('handles all zero values by showing empty state', () => {
    const allZeroData = [
      { label: 'Jan', value: 0, category: 'low' },
      { label: 'Feb', value: 0, category: 'low' }
    ]

    render(
      <BarChart
        data={allZeroData}
        getCategoryColor={mockGetCategoryColor}
      />
    )

    expect(screen.getByText('No data')).toBeInTheDocument()
    expect(screen.getByText('Insufficient data to display chart.')).toBeInTheDocument()
  })

  it('does not call getCategoryColor when showing empty state', () => {
    render(
      <BarChart
        data={[]}
        getCategoryColor={mockGetCategoryColor}
      />
    )

    expect(mockGetCategoryColor).not.toHaveBeenCalled()
  })
})