/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        maroon: {
          50: '#FDF2F4',
          100: '#FCE7EB',
          200: '#F7C5CF',
          300: '#EE96A7',
          400: '#E15F79',
          500: '#CD2E50',
          600: '#AA1E3D',
          700: '#87142D',
          800: '#701528',
          900: '#520D1B',
          950: '#34060E',
        },
        gold: {
          50: '#FFFDF0',
          100: '#FFF9C6',
          200: '#FFF18C',
          300: '#FFE247',
          400: '#FFD214',
          500: '#EAB308',
          600: '#C5A059',
          700: '#A17A2A',
          800: '#7D5A1E',
          900: '#5C3F16',
        },
        cream: {
          50: '#FFFFFF',
          100: '#FAF8F5',
          200: '#F3EFE9',
          300: '#E8E2D7',
          400: '#D5CCA7',
        }
      },
      fontFamily: {
        serif: ['Merriweather', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out forwards',
        'slide-up': 'slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}
