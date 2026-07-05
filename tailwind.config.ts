import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './contexts/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        fredoka: ['var(--font-fredoka)', 'sans-serif'],
        nunito: ['var(--font-nunito)', 'sans-serif'],
      },
      colors: {
        'pm-navy': '#0A1B45',
        'pm-blue': '#2C7BE5',
        'pm-purple': '#7A4DD6',
        'pm-pink': '#E85B9E',
        'pm-gold': '#F5C33B',
        'pm-amber': '#F0902E',
        'pm-mint': '#5FE0A8',
        'pm-green': '#1E9E6A',
        'pm-cyan': '#35B6F0',
      },
      keyframes: {
        pmFloat: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        pmTwinkle: {
          '0%, 100%': { opacity: '0.25' },
          '50%': { opacity: '0.9' },
        },
        pmSpin: {
          to: { transform: 'rotate(360deg)' },
        },
        pmRise: {
          from: { opacity: '0', transform: 'translateY(14px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        pmToast: {
          from: { opacity: '0', transform: 'translateY(20px) scale(0.96)' },
          to: { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        pmSweep: {
          '0%': { transform: 'translateX(-120%)' },
          '100%': { transform: 'translateX(320%)' },
        },
        pmPop: {
          '0%': { transform: 'scale(0.6)', opacity: '0' },
          '60%': { transform: 'scale(1.08)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        pmDrift: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(40px, -30px) scale(1.12)' },
          '66%': { transform: 'translate(-30px, 25px) scale(0.94)' },
        },
        pmSparkFloat: {
          '0%': { transform: 'translateY(0) rotate(0deg) scale(1)', opacity: '0' },
          '15%': { opacity: '1' },
          '85%': { opacity: '0.9' },
          '100%': { transform: 'translateY(-46px) rotate(180deg) scale(1.3)', opacity: '0' },
        },
        pmGlow: {
          '0%, 100%': { opacity: '0.5', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.25)' },
        },
        pmShimmerText: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '200% 50%' },
        },
        pmPulse: {
          '0%, 100%': { opacity: '0.35', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.35)' },
        },
      },
      animation: {
        'pm-float': 'pmFloat 5s ease-in-out infinite',
        'pm-twinkle': 'pmTwinkle 3s ease-in-out infinite',
        'pm-spin': 'pmSpin 3s linear infinite',
        'pm-rise': 'pmRise 0.4s ease both',
        'pm-toast': 'pmToast 0.4s cubic-bezier(0.2, 0.9, 0.3, 1.2) both',
        'pm-sweep': 'pmSweep 3.5s ease-in-out infinite',
        'pm-pop': 'pmPop 0.45s ease both',
        'pm-drift-1': 'pmDrift 15s ease-in-out infinite',
        'pm-drift-2': 'pmDrift 19s ease-in-out 2s infinite reverse',
        'pm-drift-3': 'pmDrift 17s ease-in-out 1s infinite',
        'pm-drift-4': 'pmDrift 21s ease-in-out infinite',
        'pm-sparkfloat': 'pmSparkFloat 5s ease-in-out infinite',
        'pm-glow': 'pmGlow 5s ease-in-out infinite',
        'pm-shimmer': 'pmShimmerText 6s linear infinite',
        'pm-pulse': 'pmPulse 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

export default config
