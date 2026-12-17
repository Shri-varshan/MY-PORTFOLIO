/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#000000',
          900: '#0A0A0A',
          850: '#121212',
          800: '#1A1A1A',
          700: '#262626',
          600: '#3D3D3D',
          500: '#636363',
          400: '#9A9A9A',
          300: '#C9C9C9',
          200: '#E5E5E5',
          100: '#FFFFFF',
        },
        amber: {
          300: '#FF4D4D',
          400: '#FF0A0A',
          500: '#E60000',
          600: '#B80000',
        },
        psycho: {
          50: '#FFECEC',
          300: '#FF4D4D',
          400: '#FF0A0A',
          500: '#E60000',
          600: '#B80000',
          900: '#0D0D0D',
          950: '#000000',
        },
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        sans: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
    },
  },
  plugins: [],
};
