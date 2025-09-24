import React from 'react'
import type { SimpleChartProps } from './types'

const SimpleChart: React.FC<SimpleChartProps> = ({
  data,
  className = '',
  showPercentage = true,
  showValues = true,
  valueFormatter = (value) => value.toString(),
  emptyComponent
}) => {
  const totalValue = data.reduce((sum, item) => sum + item.value, 0)

  if (data.length === 0 || totalValue === 0) {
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
      {data.map((item, index) => {
        const percentage = totalValue > 0 ? (item.value / totalValue) * 100 : 0
        const color = item.color || 'text-tui-accent'

        return (
          <div key={index} className="flex items-center justify-between">
            {/* Label and Progress Bar */}
            <div className="flex-1 mr-4">
              <div className="flex items-center justify-between mb-1">
                <span className="text-tui-light text-sm font-mono">{item.label}</span>
                {showValues && (
                  <span className={`text-sm font-mono ${color}`}>
                    {valueFormatter(item.value)}
                  </span>
                )}
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-tui-darker h-3 rounded-sm overflow-hidden">
                <div
                  className="bg-tui-accent h-full transition-all duration-300"
                  style={{
                    width: `${Math.max(percentage, 2)}%`, // Minimum 2% width for visibility
                    minWidth: percentage > 0 ? '4px' : '0px' // Minimum pixel width
                  }}
                />
              </div>
            </div>

            {/* Percentage */}
            {showPercentage && (
              <div className="text-tui-muted text-sm font-mono w-12 text-right">
                {percentage.toFixed(0)}%
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

export default SimpleChart