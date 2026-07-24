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
        background: '#060A17',
        surface: {
          DEFAULT: '#0F172A',
          hover: '#15213D',
          border: '#1E293B',
        },
        brand: {
          light: '#60A5FA',
          DEFAULT: '#3B82F6',
          cobalt: '#2563EB',
          cyan: '#38BDF8',
          glow: 'rgba(59, 130, 246, 0.2)',
        },
        neutral: {
          slate: '#94A3B8',
          muted: '#64748B',
          dark: '#020617',
        }
      },
      fontFamily: {
        title: ['Space Grotesk', 'Outfit', 'sans-serif'],
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        mono: ['Fira Code', 'JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'cobalt-glow': '0 0 35px -5px rgba(37, 99, 235, 0.3)',
        'cobalt-subtle': '0 4px 20px -2px rgba(59, 130, 246, 0.15)',
        'spacious': '0 25px 50px -12px rgba(0, 0, 0, 0.75)',
      },
      backgroundImage: {
        'cobalt-gradient': 'linear-gradient(135deg, #3B82F6 0%, #2563EB 50%, #1D4ED8 100%)',
        'sapphire-radial': 'radial-gradient(circle at 50% 0%, rgba(37, 99, 235, 0.12) 0%, rgba(6, 10, 23, 1) 75%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        }
      }
    },
  },
  plugins: [],
}
export default config
