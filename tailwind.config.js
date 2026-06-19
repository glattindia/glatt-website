/** @type {import('tailwindcss').Config} */
import { brandColors } from './src/theme/colors.js';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        brand: ['Bebas Neue', 'Inter', 'system-ui', 'sans-serif'],
        tagline: ['Kalam', 'cursive'],
      },
      colors: {
        brand: {
          DEFAULT: brandColors.ink,
          ...brandColors,
        },
      },
    },
  },
  plugins: [],
};
