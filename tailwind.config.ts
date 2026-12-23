import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // The dark room, and behind everything dark.
        night: '#08080A',
        ink: '#0C0C0F',
        // Panels on white, and placeholders while pictures load.
        fog: '#F2F2F0',
        // Logo blue, and a lighter one that can be read on black.
        accent: '#2450F0',
        sky: '#93A8FF',
      },
      fontFamily: {
        // Chinese falls back to the device's own font.
        sans: ['"UPWRD Sans"', '"PingFang SC"', '"Microsoft YaHei"', '"Noto Sans SC"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: 'clamp(20px, 2vw, 32px)',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      maxWidth: {
        site: '1560px',
      },
    },
  },
  plugins: [],
} satisfies Config
