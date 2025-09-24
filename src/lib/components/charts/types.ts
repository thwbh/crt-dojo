import {ReactNode} from 'react';

export interface ChartDataPoint {
  label: string
  value: number
  category?: string
  percentage?: number
  color?: string
}

export interface BarChartProps {
  data: ChartDataPoint[]
  className?: string
  maxValue?: number
  showValues?: boolean
  valueFormatter?: (value: number) => string
  getCategoryColor?: (category?: string) => string
  emptyComponent?: ReactNode
}

export interface SimpleChartProps {
  data: ChartDataPoint[]
  className?: string
  showPercentage?: boolean
  showValues?: boolean
  valueFormatter?: (value: number) => string
  emptyComponent?: ReactNode
}

export interface ChartBarProps {
  width: string
  className?: string
  animated?: boolean
}