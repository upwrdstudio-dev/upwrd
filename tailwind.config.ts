import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#111111',
          900: '#161616',
          800: '#1C1C1C',
          700: '#2A2A2A',
        },
        // Warm neutral for alternate sections and card bodies.
        sand: {
          DEFAULT: '#F6F4EF',
          dark: '#ECE8E0',
        },
        // Kept for the concept sites and older class names.
        paper: {
          DEFAULT: '#F6F4EF',
          dim: '#ECE8E0',
        },
        accent: {
          DEFAULT: '#2B5BFF',
          soft: '#8EB0FF',
          deep: '#1A44E0',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      maxWidth: {
        site: '1200px',
      },
    },
  },
  plugins: [],
} satisfies Config
