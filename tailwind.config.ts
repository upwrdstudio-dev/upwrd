import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0B0B0D',
        // The off-white used on the Instagram posts.
        paper: '#F2F2EE',
        // Placeholder behind pictures while they load.
        mist: '#E4E4E0',
        // Logo blue.
        accent: '#2450F0',
      },
      fontFamily: {
        // Geist is what the logo's wordmark and the Instagram posts are set in.
        // Chinese falls back to the device's own font.
        sans: ['"Geist Variable"', 'Geist', '"PingFang SC"', '"Microsoft YaHei"', '"Noto Sans SC"', 'system-ui', 'sans-serif'],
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
