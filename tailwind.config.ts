import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0C0C0D',
          900: '#111112',
          800: '#1B1B1C',
          700: '#2A2A2B',
        },
        // Warm light grey for alternate sections and cards.
        stone: {
          DEFAULT: '#F2F1EC',
          dark: '#E6E4DD',
        },
        // Older names, still used by the concept sites.
        sand: {
          DEFAULT: '#F2F1EC',
          dark: '#E6E4DD',
        },
        paper: {
          DEFAULT: '#F2F1EC',
          dim: '#E6E4DD',
        },
        // Logo blue: used sparingly, for small details only.
        accent: {
          DEFAULT: '#2B5BFF',
          soft: '#8EB0FF',
          deep: '#1A44E0',
        },
      },
      fontFamily: {
        sans: ['"Inter Variable"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Inter Tight Variable"', '"Inter Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      maxWidth: {
        site: '1320px',
      },
    },
  },
  plugins: [],
} satisfies Config
