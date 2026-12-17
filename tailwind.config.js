/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        lavender: { DEFAULT: '#c4b5fd', light: '#ede9fe', dark: '#7c3aed' },
        sky: { soft: '#bae6fd', light: '#e0f2fe' },
        cream: '#fef9f0',
        'pale-pink': '#fce7f3',
        butter: '#fef9c3',
        'muted-purple': '#a855f7',
        navy: { deep: '#1e1b4b', mid: '#312e81' },
        'star-gold': '#fbbf24',
        universe: { bg: '#0a0814', surface: '#12102a', card: '#1a1735' },
      },
      fontFamily: {
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      backgroundImage: {
        'universe': 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
        'soft-gradient': 'linear-gradient(135deg, #fce7f3 0%, #ede9fe 50%, #e0f2fe 100%)',
        'ai-gradient': 'linear-gradient(135deg, #1e1b4b 0%, #312e81 60%, #4c1d95 100%)',
        'web-gradient': 'linear-gradient(135deg, #064e3b 0%, #065f46 60%, #047857 100%)',
        'blockchain-gradient': 'linear-gradient(135deg, #1e1b4b 0%, #3730a3 60%, #1d4ed8 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 8s ease-in-out infinite',
        'twinkle': 'twinkle 2s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'orbit': 'orbit 10s linear infinite',
        'bounce-gentle': 'bounce-gentle 2s ease-in-out infinite',
        'slide-up': 'slide-up 0.6s ease-out forwards',
        'scale-in': 'scale-in 0.4s ease-out forwards',
        'wave': 'wave 1s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'neural-pulse': 'neural-pulse 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '33%': { transform: 'translateY(-12px) rotate(1deg)' },
          '66%': { transform: 'translateY(-6px) rotate(-1deg)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.3', transform: 'scale(0.7)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(168,85,247,0.4)' },
          '50%': { boxShadow: '0 0 60px rgba(168,85,247,0.8), 0 0 100px rgba(196,181,253,0.3)' },
        },
        orbit: {
          from: { transform: 'rotate(0deg) translateX(80px) rotate(0deg)' },
          to: { transform: 'rotate(360deg) translateX(80px) rotate(-360deg)' },
        },
        'bounce-gentle': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'slide-up': {
          from: { opacity: '0', transform: 'translateY(40px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'scale-in': {
          from: { opacity: '0', transform: 'scale(0.8)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        wave: {
          '0%, 100%': { transform: 'rotate(-15deg)' },
          '50%': { transform: 'rotate(15deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'neural-pulse': {
          '0%, 100%': { opacity: '0.3' },
          '50%': { opacity: '1' },
        },
      },
      backdropBlur: { xs: '2px' },
      boxShadow: {
        'glow-purple': '0 0 40px rgba(168, 85, 247, 0.4)',
        'glow-blue': '0 0 40px rgba(99, 102, 241, 0.4)',
        'glow-green': '0 0 40px rgba(16, 185, 129, 0.4)',
        'glow-gold': '0 0 40px rgba(251, 191, 36, 0.4)',
        'card-soft': '0 4px 24px rgba(0,0,0,0.12)',
        'card-hover': '0 8px 48px rgba(168, 85, 247, 0.2)',
      },
    },
  },
  plugins: [],
};
