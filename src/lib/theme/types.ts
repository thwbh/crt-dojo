export interface Theme {
  name: string
  colors: {
    dark: string
    darker: string
    light: string
    muted: string
    accent: string
    accentHover: string
    red: string
    green: string
    yellow: string
    border: string
  }
}

export type ThemeName = 'crt-dojo' | 'green-terminal' | 'blue-terminal' | 'orange-terminal' | 'crt'