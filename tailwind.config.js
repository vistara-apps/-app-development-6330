/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'hsl(210, 80%, 50%)',
          50: 'hsl(210, 80%, 95%)',
          100: 'hsl(210, 80%, 90%)',
          500: 'hsl(210, 80%, 50%)',
          600: 'hsl(210, 80%, 45%)',
        },
        accent: {
          DEFAULT: 'hsl(140, 70%, 45%)',
          50: 'hsl(140, 70%, 95%)',
          100: 'hsl(140, 70%, 90%)',
          500: 'hsl(140, 70%, 45%)',
          600: 'hsl(140, 70%, 40%)',
        },
        background: 'hsl(210, 40%, 95%)',
        surface: 'hsl(210, 40%, 100%)',
        foreground: 'hsl(210, 40%, 15%)',
        muted: {
          DEFAULT: 'hsl(210, 40%, 85%)',
          foreground: 'hsl(210, 20%, 40%)',
        },
        border: 'hsl(210, 40%, 80%)',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
      },
      spacing: {
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210, 40%, 30%, 0.08)',
      },
      maxWidth: {
        'container': '80rem',
      },
      transitionDuration: {
        'fast': '100ms',
        'base': '200ms',
      }
    },
  },
  plugins: [],
}