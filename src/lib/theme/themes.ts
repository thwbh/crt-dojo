import type { Theme } from './types'

export const themes: Record<string, Theme> = {
  'crt-dojo': {
    name: 'CRT Dojo',
    colors: {
      dark: '#1e1628',          // Dark purplish background from logo
      darker: '#1e0f2a',        // Even darker version
      light: '#e0d4f0',         // Light purple-tinted text
      muted: '#8a7aa0',         // Muted purple
      accent: '#00ffcc',        // Bright teal/cyan from logo
      accentHover: '#00d4aa',   // Darker teal for hover
      red: '#ff6b9d',           // Pink-red that complements the palette
      green: '#00ff88',         // Bright green
      yellow: '#ffd700',        // Gold/yellow from logo accents
      border: '#4a3a5d'         // Purple-tinted border
    }
  },
  'green-terminal': {
    name: 'Green Terminal',
    colors: {
      dark: '#1a1a1a',
      darker: '#0f0f0f',
      light: '#e0e0e0',
      muted: '#888888',
      accent: '#00ff88',
      accentHover: '#00cc66',
      red: '#ff4444',
      green: '#00ff88',
      yellow: '#ffff00',
      border: '#333333'
    }
  },
  'blue-terminal': {
    name: 'Blue Terminal',
    colors: {
      dark: '#0a0f1a',
      darker: '#050a14',
      light: '#c0d0e0',
      muted: '#6688aa',
      accent: '#00aaff',
      accentHover: '#0088cc',
      red: '#ff4444',
      green: '#44ff44',
      yellow: '#ffff44',
      border: '#224466'
    }
  },
  'orange-terminal': {
    name: 'Orange Terminal',
    colors: {
      dark: '#1a1a1a',
      darker: '#0f0f0f',
      light: '#e0e0e0',
      muted: '#888888',
      accent: '#ff8c00',
      accentHover: '#ff7700',
      red: '#ff4444',
      green: '#00ff88',
      yellow: '#ffff00',
      border: '#333333'
    }
  },
  'retro': {
    name: 'Retro',
    colors: {
      dark: '#202920',
      darker: '#1c241a',
      light: '#d4ebd1',
      muted: '#94b69a',
      accent: '#cde5d3',
      accentHover: '#9bbaa1',
      red: '#f0f8ef',
      green: '#f0f8ef',
      yellow: '#f0f8ef',
      border: '#f0f8ef',
    }
  }
}