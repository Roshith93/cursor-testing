/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f2f7ff',
          100: '#e6f0ff',
          200: '#bfd6ff',
          300: '#99bdff',
          400: '#4d8cff',
          500: '#1f6aff',
          600: '#1552db',
          700: '#103ea8',
          800: '#0b2b75',
          900: '#071b4d',
        },
        neon: {
          pink: '#ff3fd1',
          blue: '#3dffff',
          lime: '#baff3f',
          violet: '#8b5cf6',
        },
        ink: '#0b0f1a',
      },
      fontFamily: {
        grotesk: ['SpaceGrotesk_400Regular', 'SpaceGrotesk_500Medium', 'SpaceGrotesk_600SemiBold', 'SpaceGrotesk_700Bold'],
      },
      borderRadius: {
        '2xl': 24,
        '3xl': 32,
      },
    },
  },
  plugins: [],
};