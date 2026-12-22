import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#111111',
        // Placeholder behind pictures while they load.
        mist: '#EDEDED',
        // Logo blue: links and the contact section.
        accent: '#2450F0',
      },
      fontFamily: {
        // Archivo is close to the logo's lettering. Chinese falls back to the
        // device's own font.
        sans: ['"Archivo Variable"', 'Archivo', '"PingFang SC"', '"Microsoft YaHei"', '"Noto Sans SC"', 'system-ui', 'sans-serif'],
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
