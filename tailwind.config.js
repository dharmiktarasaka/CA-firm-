/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#14213D',
          dark: '#0B132B',
          light: '#243A66',
        },
        royal: {
          DEFAULT: '#1F4E78',
          light: '#2B6B9E',
          dark: '#143552',
        },
        emerald: {
          DEFAULT: '#2A9D8F',
          light: '#3CBBAE',
          dark: '#1E7066',
        },
        gold: {
          DEFAULT: '#D4A84F',
          light: '#E2C284',
          dark: '#B0842E',
        },
        cream: {
          DEFAULT: '#FAF8F3',
          dark: '#F3EFE3',
        },
        lightblue: {
          DEFAULT: '#EEF4F8',
          dark: '#D9E6F0',
        },
        darktext: '#1C2430',
        mutedtext: '#6B7280',
        customborder: '#DCE4EA',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'Manrope', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'premium': '0 4px 20px -2px rgba(20, 33, 61, 0.05), 0 2px 10px -1px rgba(20, 33, 61, 0.03)',
        'premium-hover': '0 10px 30px -5px rgba(20, 33, 61, 0.08), 0 8px 20px -6px rgba(20, 33, 61, 0.05)',
        'gold-glow': '0 0 15px rgba(212, 168, 79, 0.2)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
