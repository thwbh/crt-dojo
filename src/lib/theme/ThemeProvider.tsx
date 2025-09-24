import React, { createContext, useContext, useEffect, useState } from 'react'
import type { Theme, ThemeName } from './types'
import { themes } from './themes'

interface ThemeContextType {
  theme: Theme
  themeName: ThemeName
  setTheme: (themeName: ThemeName) => void
  availableThemes: ThemeName[]
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

interface ThemeProviderProps {
  children: React.ReactNode
  defaultTheme?: ThemeName
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  defaultTheme = 'crt-dojo'
}) => {
  const [themeName, setThemeName] = useState<ThemeName>(defaultTheme)
  const theme = themes[themeName]

  const applyThemeToDOM = (theme: Theme) => {
    const root = document.documentElement
    Object.entries(theme.colors).forEach(([key, value]) => {
      const cssVar = `--tui-${key.replace(/([A-Z])/g, '-$1').toLowerCase()}`
      root.style.setProperty(cssVar, value)
    })
  }

  useEffect(() => {
    applyThemeToDOM(theme)
  }, [theme])

  const availableThemes = Object.keys(themes) as ThemeName[]

  const contextValue: ThemeContextType = {
    theme,
    themeName,
    setTheme: setThemeName,
    availableThemes
  }

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}