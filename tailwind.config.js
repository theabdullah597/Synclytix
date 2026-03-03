/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#0B1220',
        'bg-card': '#111827',
        'accent-blue': '#2F80ED',
        'accent-teal': '#00C2A8',
        'text-primary': '#E6F0FF',
        'text-secondary': '#9CA3AF',
        'border-subtle': 'rgba(47,128,237,0.15)',
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'accent-gradient': 'linear-gradient(135deg, #2F80ED, #00C2A8)',
        'accent-gradient-r': 'linear-gradient(to right, #2F80ED, #00C2A8)',
        'hero-grid': `
          linear-gradient(rgba(47,128,237,0.06) 1px, transparent 1px),
          linear-gradient(to right, rgba(47,128,237,0.06) 1px, transparent 1px)
        `,
      },
      backgroundSize: {
        'grid': '60px 60px',
      },
      borderRadius: {
        'card': '16px',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease forwards',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        }
      },
    },
  },
  plugins: [],
}
