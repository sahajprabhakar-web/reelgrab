import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#f0f4ff',
          100: '#e0e9ff',
          400: '#6b8aff',
          500: '#4f6ef7',
          600: '#3a57e8',
          700: '#2d45cc',
          900: '#1a2a7a',
        },
        surface: {
          DEFAULT: '#0d0f1a',
          card:    '#13162a',
          border:  '#1e2340',
        },
        accent: '#a78bfa',   // purple for audio
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      },
      borderRadius: {
        xl2: '1.25rem',
        xl3: '1.75rem',
      },
      boxShadow: {
        glow: '0 0 40px 0 rgba(79,110,247,0.25)',
        'glow-accent': '0 0 40px 0 rgba(167,139,250,0.2)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4,0,0.6,1) infinite',
        'fade-in':    'fadeIn .4s ease forwards',
        'slide-up':   'slideUp .4s ease forwards',
      },
      keyframes: {
        fadeIn:  { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { opacity: '0', transform: 'translateY(16px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
      },
    },
  },
  plugins: [],
}
export default config
