import React from 'react'
import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import SimpleChart from './SimpleChart'

describe('SimpleChart', () => {
  const sampleData = [
    { label: 'Website A', value: 100, color: 'text-blue-500' },
    { label: 'Website B', value: 80, color: 'text-red-500' },
    { label: 'Website C', value: 60, color: 'text-green-500' },
    { label: 'Website D', value: 40, color: 'text-yellow-500' }
  ]

  it('renders chart with data', () => {
    render(
      <SimpleChart
        data={sampleData}
        showPercentage={true}
        showValues={true}
      />
    )

    // Check that all labels are rendered
    expect(screen.getByText('Website A')).toBeInTheDocument()
    expect(screen.getByText('Website B')).toBeInTheDocument()
    expect(screen.getByText('Website C')).toBeInTheDocument()
    expect(screen.getByText('Website D')).toBeInTheDocument()

    // Check that values are shown when showValues is true
    expect(screen.getByText('100')).toBeInTheDocument()
    expect(screen.getByText('80')).toBeInTheDocument()
    expect(screen.getByText('60')).toBeInTheDocument()
    expect(screen.getByText('40')).toBeInTheDocument()
  })

  it('shows percentages when showPercentage is true', () => {
    render(
      <SimpleChart
        data={sampleData}
        showPercentage={true}
        showValues={false}
      />
    )

    // Total is 280, so percentages should be (rounded to whole numbers):
    // Website A: 36%
    // Website B: 29%
    // Website C: 21%
    // Website D: 14%

    expect(screen.getByText('36%')).toBeInTheDocument()
    expect(screen.getByText('29%')).toBeInTheDocument()
    expect(screen.getByText('21%')).toBeInTheDocument()
    expect(screen.getByText('14%')).toBeInTheDocument()
  })

  it('hides values when showValues is false', () => {
    render(
      <SimpleChart
        data={sampleData}
        showPercentage={false}
        showValues={false}
      />
    )

    expect(screen.queryByText('100')).not.toBeInTheDocument()
    expect(screen.queryByText('80')).not.toBeInTheDocument()
    expect(screen.queryByText('60')).not.toBeInTheDocument()
    expect(screen.queryByText('40')).not.toBeInTheDocument()
  })

  it('shows both values and percentages when both flags are true', () => {
    render(
      <SimpleChart
        data={sampleData}
        showPercentage={true}
        showValues={true}
      />
    )

    // Should show both values and percentages
    expect(screen.getByText('100')).toBeInTheDocument()
    expect(screen.getByText('36%')).toBeInTheDocument()
  })

  it('shows empty state when no data is provided', () => {
    render(<SimpleChart data={[]} />)

    expect(screen.getByText('No data')).toBeInTheDocument()
    expect(screen.getByText('Insufficient data to display chart.')).toBeInTheDocument()
  })

  it('calculates progress bar widths correctly', () => {
    const { container } = render(
      <SimpleChart data={sampleData} />
    )

    // Total value is 280 (100+80+60+40), so percentages should be:
    // Website A: 35.7% ~ 36% width
    // Website B: 28.6% ~ 29% width
    // Website C: 21.4% ~ 21% width
    // Website D: 14.3% ~ 14% width

    const progressBars = container.querySelectorAll('.bg-tui-accent')
    expect(progressBars).toHaveLength(4)

    const barStyles = Array.from(progressBars).map(bar => bar.getAttribute('style'))

    // Check for the actual calculated percentages (full precision values)
    expect(barStyles.some(style => style?.includes('35.714285714285715%'))).toBeTruthy()
    expect(barStyles.some(style => style?.includes('28.57142857142857%'))).toBeTruthy()
    expect(barStyles.some(style => style?.includes('21.428571428571427%'))).toBeTruthy()
    expect(barStyles.some(style => style?.includes('14.285714285714285%'))).toBeTruthy()
  })

  it('applies color classes to labels', () => {
    const { container } = render(
      <SimpleChart data={sampleData} showValues={true} />
    )

    // The color classes are applied to the value elements (when showValues is true)
    const valueElements = container.querySelectorAll('.text-blue-500, .text-red-500, .text-green-500, .text-yellow-500')
    expect(valueElements.length).toBeGreaterThan(0)

    // Check that the specific color classes exist
    expect(container.querySelector('.text-blue-500')).toBeInTheDocument()
    expect(container.querySelector('.text-red-500')).toBeInTheDocument()
    expect(container.querySelector('.text-green-500')).toBeInTheDocument()
    expect(container.querySelector('.text-yellow-500')).toBeInTheDocument()
  })

  it('handles zero values correctly', () => {
    const dataWithZeros = [
      { label: 'Zero', value: 0, color: 'text-gray-500' },
      { label: 'Non-zero', value: 50, color: 'text-blue-500' }
    ]

    render(
      <SimpleChart
        data={dataWithZeros}
        showValues={true}
        showPercentage={true}
      />
    )

    expect(screen.getByText('Zero')).toBeInTheDocument()
    expect(screen.getByText('Non-zero')).toBeInTheDocument()
    expect(screen.getByText('0')).toBeInTheDocument()
    expect(screen.getByText('50')).toBeInTheDocument()
    expect(screen.getByText('0%')).toBeInTheDocument()
    expect(screen.getByText('100%')).toBeInTheDocument()
  })

  it('handles single data point correctly', () => {
    const singleData = [{ label: 'Only', value: 42, color: 'text-purple-500' }]

    render(
      <SimpleChart
        data={singleData}
        showValues={true}
        showPercentage={true}
      />
    )

    expect(screen.getByText('Only')).toBeInTheDocument()
    expect(screen.getByText('42')).toBeInTheDocument()
    expect(screen.getByText('100%')).toBeInTheDocument()
  })

  it('applies custom className', () => {
    const { container } = render(
      <SimpleChart data={sampleData} className="custom-chart" />
    )

    expect(container.firstChild).toHaveClass('custom-chart')
  })

  it('handles all zero values by showing empty state', () => {
    const allZeroData = [
      { label: 'Zero A', value: 0, color: 'text-gray-500' },
      { label: 'Zero B', value: 0, color: 'text-gray-500' }
    ]

    render(<SimpleChart data={allZeroData} />)

    expect(screen.getByText('No data')).toBeInTheDocument()
    expect(screen.getByText('Insufficient data to display chart.')).toBeInTheDocument()
  })

  it('ensures minimum bar width for very small values', () => {
    const smallValueData = [
      { label: 'Big', value: 1000, color: 'text-blue-500' },
      { label: 'Tiny', value: 1, color: 'text-red-500' }
    ]

    const { container } = render(<SimpleChart data={smallValueData} />)

    const progressBars = container.querySelectorAll('.bg-tui-accent')
    const tinyBarStyle = progressBars[1].getAttribute('style')

    // Should have minimum width even for very small values
    expect(tinyBarStyle).toContain('min-width')
  })

  it('rounds percentages to whole numbers', () => {
    const unevenData = [
      { label: 'A', value: 333, color: 'text-blue-500' },
      { label: 'B', value: 334, color: 'text-red-500' },
      { label: 'C', value: 333, color: 'text-green-500' }
    ]

    render(
      <SimpleChart
        data={unevenData}
        showPercentage={true}
      />
    )

    // Total is 1000, so percentages should be 33%, 33%, 33%
    const thirtyThreePercents = screen.getAllByText('33%')
    expect(thirtyThreePercents.length).toBeGreaterThanOrEqual(2) // At least 2 elements with 33%
  })
})