/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f4f8',
          100: '#d9e2ec',
          200: '#bcccdc',
          300: '#9fb3c8',
          400: '#829ab1',
          500: '#627d98',
          600: '#486581',
          700: '#334e68',
          800: '#102a43',
          900: '#0b1d3a',
          950: '#071226',
        },
        editorial: {
          bg: '#fdfdfc',
          paper: '#f8fafc',
          border: '#e2e8f0',
          muted: '#64748b',
          text: '#1e293b',
          heading: '#0b1d3a',
          accent: '#1e40af',
          tag: '#eff6ff',
        }
      },
      fontFamily: {
        serif: ['Newsreader', 'Georgia', 'Cambria', '"Times New Roman"', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
      },
      typography: {
        DEFAULT: {
          css: {
            color: '#1e293b',
            maxWidth: '65ch',
          },
        },
      },
    },
  },
  plugins: [],
};
