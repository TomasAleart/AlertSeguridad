/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
    theme: {
      extend: {
        colors: {
          obsidian: '#080809',
          tactical: '#1C1C1E',
          'tactical-light': '#2A2A2D',
          amber: {
            DEFAULT: '#FFB800',
            50: '#FFF8E0',
            100: '#FFEDB3',
            200: '#FFE08A',
            300: '#FFD45C',
            400: '#FFC72E',
            500: '#FFB800',
            600: '#E5A500',
            700: '#B38200',
            800: '#806000',
            900: '#4D3900',
          },
          'cool-white': '#F2F2F7',
          'cool-white-60': 'rgba(242,242,247,0.6)',
        },
        fontFamily: {
          sans: ['Inter', 'system-ui', 'sans-serif'],
          display: ['Space Grotesk', 'Inter', 'sans-serif'],
          mono: ['JetBrains Mono', 'monospace'],
        },
        animation: {
          'fade-in': 'fadeIn 0.6s ease-out forwards',
          'fade-up': 'fadeUp 0.7s ease-out forwards',
          'scan': 'scan 2.5s ease-in-out infinite',
          'pulse-amber': 'pulseAmber 2s ease-in-out infinite',
          'glow': 'glow 3s ease-in-out infinite',
          'float': 'float 6s ease-in-out infinite',
          'shimmer': 'shimmer 2.5s linear infinite',
          'blink': 'blink 1.2s step-end infinite',
        },
        keyframes: {
          fadeIn: {
            '0%': { opacity: '0' },
            '100%': { opacity: '1' },
          },
          fadeUp: {
            '0%': { opacity: '0', transform: 'translateY(24px)' },
            '100%': { opacity: '1', transform: 'translateY(0)' },
          },
          scan: {
            '0%, 100%': { top: '0%' },
            '50%': { top: '100%' },
          },
          pulseAmber: {
            '0%, 100%': { boxShadow: '0 0 0 0 rgba(255, 184, 0, 0.4)' },
            '50%': { boxShadow: '0 0 0 12px rgba(255, 184, 0, 0)' },
          },
          glow: {
            '0%, 100%': { textShadow: '0 0 8px rgba(255, 184, 0, 0.3)' },
            '50%': { textShadow: '0 0 24px rgba(255, 184, 0, 0.6)' },
          },
          float: {
            '0%, 100%': { transform: 'translateY(0)' },
            '50%': { transform: 'translateY(-10px)' },
          },
          shimmer: {
            '0%': { backgroundPosition: '-200% 0' },
            '100%': { backgroundPosition: '200% 0' },
          },
          blink: {
            '0%, 100%': { opacity: '1' },
            '50%': { opacity: '0' },
          },
        },
      },
    },
    plugins: [],
  };
  