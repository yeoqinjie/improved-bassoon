import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Medical Red Theme
        'medical-red': '#DC143C',
        'deep-red': '#B22222',
        'soft-red': '#FFE5E5',
        // Supporting Colors
        'trust-blue': '#2C5F8D',
        'success-green': '#10B981',
        'warning-orange': '#F59E0B',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
