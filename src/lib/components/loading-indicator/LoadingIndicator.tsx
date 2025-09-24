import React, { useState, useEffect } from 'react'

export type LoadingIndicatorVariant =
  | 'rotating-chars'
  | 'progress-dots'
  | 'bracket-progress'
  | 'block-chars'
  | 'blinking-text'
  | 'terminal-cursor'
  | 'retro-spinner'

export interface LoadingIndicatorProps {
  variant?: LoadingIndicatorVariant
  message?: string
  speed?: 'slow' | 'normal' | 'fast'
  progress?: number // 0-100 for bracket-progress and block-chars
  className?: string
}

const LoadingIndicator: React.FC<LoadingIndicatorProps> = ({
  variant = 'rotating-chars',
  message = 'Loading',
  speed = 'normal',
  progress = 0,
  className = ''
}) => {
  const [currentFrame, setCurrentFrame] = useState(0)

  // Animation speed mapping
  const speedMs = {
    slow: 800,
    normal: 500,
    fast: 200
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFrame(prev => {
        switch (variant) {
          case 'rotating-chars':
            return (prev + 1) % 4
          case 'progress-dots':
            return (prev + 1) % 4
          case 'bracket-progress':
            return (prev + 1) % 11 // 0-10 for smooth progress
          case 'block-chars':
            return (prev + 1) % 11 // 0-10 for smooth progress
          case 'blinking-text':
            return (prev + 1) % 2
          case 'terminal-cursor':
            return (prev + 1) % 2
          case 'retro-spinner':
            return (prev + 1) % 4
          default:
            return 0
        }
      })
    }, speedMs[speed])

    return () => clearInterval(interval)
  }, [variant, speed])

  const renderIndicator = () => {
    switch (variant) {
      case 'rotating-chars':
        { const rotatingChars = ['|', '/', '-', '\\']
        return (
          <span className="font-mono">
            {message} {rotatingChars[currentFrame]}
          </span>
        ) }

      case 'progress-dots':
        { const dots = ['', '.', '..', '...']
        return (
          <span className="font-mono">
            {message}{dots[currentFrame]}
          </span>
        ) }

      case 'bracket-progress':
        { const actualProgress = progress > 0 ? Math.floor(progress / 10) : currentFrame
        const filled = '='.repeat(actualProgress)
        const empty = ' '.repeat(10 - actualProgress)
        const percentage = progress > 0 ? progress : actualProgress * 10
        return (
          <span className="font-mono">
            [{filled}{empty}] {percentage}%
          </span>
        ) }

      case 'block-chars':
        { const blockProgress = progress > 0 ? Math.floor(progress / 10) : currentFrame
        const blocks = '█'.repeat(blockProgress)
        const shades = '░'.repeat(10 - blockProgress)
        return (
          <span className="font-mono">
            {message} {blocks}{shades}
          </span>
        ) }

      case 'blinking-text':
        return (
          <span
            className={`font-mono font-bold transition-opacity duration-300 ${
              currentFrame === 0 ? 'opacity-100' : 'opacity-30'
            }`}
            style={{ color: 'var(--tui-accent)' }}
          >
&gt;&gt;&gt; {message.toUpperCase()} &lt;&lt;&lt;
          </span>
        )

      case 'terminal-cursor':
        return (
          <span className="font-mono">
            {message}
            <span
              className={`transition-opacity duration-300 ${
                currentFrame === 0 ? 'opacity-100' : 'opacity-0'
              }`}
              style={{ backgroundColor: 'var(--tui-light)' }}
            >
              █
            </span>
          </span>
        )

      case 'retro-spinner':
        { const spinnerChars = ['◐', '◓', '◑', '◒']
        return (
          <span className="font-mono">
            <span style={{ color: 'var(--tui-accent)' }}>
              {spinnerChars[currentFrame]}
            </span>
            {' '}{message}...
          </span>
        ) }

      default:
        return <span className="font-mono">{message}</span>
    }
  }

  return (
    <div className={`inline-block ${className}`} style={{ color: 'var(--tui-light)' }}>
      {renderIndicator()}
    </div>
  )
}

export default LoadingIndicator