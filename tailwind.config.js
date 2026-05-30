/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Vault design system — single source of truth
        vault: {
          surface: '#131313',
          'surface-lowest': '#0e0e0e',
          'surface-low': '#1c1b1b',
          'surface-mid': '#201f1f',
          'surface-high': '#2a2a2a',
          'surface-highest': '#353534',
          primary: '#4be277',
          'primary-container': '#22c55e',
          'primary-fixed': '#6bff8f',
          'on-surface': '#e5e2e1',
          'on-surface-variant': '#bccbb9',
          outline: '#869585',
          'outline-variant': '#3d4a3d',
          secondary: '#96d59d',
          'secondary-container': '#175428',
          tertiary: '#ffb5ab',
          error: '#ffb4ab',
        },
        // Legacy aadhaar tokens (kept for compatibility)
        aadhaar: {
          orange: '#F37021',
          red: '#E03A3E',
          blue: '#1A3C6E',
          dark: '#0F1724',
          surface: '#151D2E',
          card: '#1C2640',
          border: '#2A3654',
          accent: '#F37021',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      animation: {
        'shimmer': 'shimmer 2.5s infinite linear',
      },
      keyframes: {
        shimmer: {
          '0%': { transform: 'translateX(-150%)' },
          '100%': { transform: 'translateX(150%)' },
        },
      }
    },
  },
  plugins: [],
}
