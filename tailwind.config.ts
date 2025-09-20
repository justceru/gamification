import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'quest-gold': '#FFD700',
        'quest-silver': '#C0C0C0',
        'quest-bronze': '#CD7F32',
        'quest-purple': '#8B5CF6',
        'quest-blue': '#3B82F6',
        'quest-green': '#10B981',
        'quest-red': '#EF4444',
        'quest-orange': '#F97316',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 2s infinite',
        'spin-slow': 'spin 3s linear infinite',
      },
      fontFamily: {
        'game': ['Orbitron', 'monospace'],
      },
    },
  },
  plugins: [],
}
export default config
