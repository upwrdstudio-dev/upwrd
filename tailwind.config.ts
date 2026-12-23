import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#1B1714',
        // The sunlit wall in the pictures, for behind them while they load.
        stone: '#C7B7A3',
        // Placeholder behind pictures while they load.
        mist: '#E3DDD4',
        // Logo blue.
        accent: '#2450F0',
      },
      fontFamily: {
        // Chinese falls back to the device's own font.
        sans: ['"Jost Variable"', 'Jost', 'Futura', '"PingFang SC"', '"Microsoft YaHei"', '"Noto Sans SC"', 'system-ui', 'sans-serif'],
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      maxWidth: {
        site: '1680px',
      },
    },
  },
  plugins: [],
} satisfies Config
