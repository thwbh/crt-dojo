import React, { useMemo } from 'react'
import type { BarChartProps } from './types'

const BarChart: React.FC<BarChartProps> = ({
  data,
  className = '',
  maxValue,
  showValues = true,
  valueFormatter = (value) => value.toString(),
  getCategoryColor = () => 'text-tui-accent',
  emptyComponent
}) => {
  const computedMaxValue = useMemo(() => {
    return maxValue ?? Math.max(...data.map(d => d.value))
  }, [data, maxValue])

  const defaultCategoryColor = (category?: string) => {
    // Simple category color mapping for terminal aesthetics
    switch (category) {
      case 'high': return 'text-tui-green'
      case 'medium': return 'text-tui-yellow'
      case 'low': return 'text-tui-red'
      default: return 'text-tui-accent'
    }
  }

  const getColor = getCategoryColor || defaultCategoryColor

  if (data.length === 0 || computedMaxValue === 0) {
    return emptyComponent ? emptyComponent : (
        <div className={`text-center py-8 ${className}`}>
            <div className="text-tui text-sm font-mono mb-2">No data</div>
            <div className="text-tui-muted text-xs">
                Insufficient data to display chart.
            </div>
        </div>
    )
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {data.map((item, index) => (
        <div key={index} className="flex items-center space-x-4">
          {/* Label */}
          <div className="w-12 text-tui-muted text-sm font-mono shrink-0">
            {item.label}
          </div>

          {/* Bar and Value */}
          <div className="flex-1 flex items-center">
            {/* Bar */}
            <div
              className="bg-tui-accent h-6 mr-2 transition-all duration-300"
              style={{
                width: `${computedMaxValue > 0 ? (item.value / computedMaxValue) * 100 : 0}%`,
                minWidth: item.value > 0 ? '2px' : '0'
              }}
            />

            {/* Value */}
            {showValues && (
              <span className={`text-sm font-mono ${getColor(item.category)}`}>
                {valueFormatter(item.value)}
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

export default BarChart