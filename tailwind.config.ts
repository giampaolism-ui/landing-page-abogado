/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#861F2E',
          dark: '#6E1926',
          light: '#A83244',
          50: '#FBF4F5',
          100: '#F5E2E5',
          200: '#E5BEC4',
          300: '#D2949E',
          400: '#B85C6B',
          500: '#861F2E',
          600: '#6E1926',
          700: '#571420',
          800: '#3E0E16',
          900: '#26080D',
        },
        ink: {
          DEFAULT: '#000000',
          soft: '#111111',
          charcoal: '#2C2C2C',
          gray: '#4D4D4D',
        },
        warm: '#F5F3F0',
        camel: {
          DEFAULT: '#C8A15B',
          light: '#DCC08A',
          dark: '#A9813F',
        },
      },
      fontFamily: {
        serif: ['Raleway', 'system-ui', 'sans-serif'],
        sans: ['Raleway', 'system-ui', 'sans-serif'],
        hero: ['Raleway', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        xs: ['0.72rem', '0.96rem'],
        sm: ['0.84rem', '1.2rem'],
        base: ['0.96rem', '1.44rem'],
        lg: ['1.08rem', '1.68rem'],
        xl: ['1.2rem', '1.68rem'],
        '2xl': ['1.44rem', '1.92rem'],
        '3xl': ['1.8rem', '2.16rem'],
        '4xl': ['2.16rem', '2.4rem'],
        '5xl': ['2.88rem', '1'],
        '6xl': ['3.6rem', '1'],
        '7xl': ['4.32rem', '1'],
        '8xl': ['5.76rem', '1'],
        '9xl': ['7.68rem', '1'],
      },
      letterSpacing: {
        widest2: '0.2em',
      },
    },
  },
  plugins: [],
}
