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
        background: '#000205',
        foreground: '#e8f1ef',
        card: {
          DEFAULT: 'rgba(0, 7, 15, 0.55)',
          foreground: '#e8f1ef',
        },
        primary: {
          DEFAULT: '#ff2d39',
          foreground: '#ffffff',
          dark: '#e40014',
          light: '#ff4d58',
        },
        secondary: {
          DEFAULT: '#f79200',
          foreground: '#000205',
        },
        muted: {
          DEFAULT: '#010d16',
          foreground: '#98a09e',
        },
        border: 'rgba(8, 24, 34, 0.65)',
        accent: '#f79200',
      },
      fontFamily: {
        'space-grotesk': ['"Space Grotesk"', 'sans-serif'],
        'dm-sans': ['"DM Sans"', 'sans-serif'],
      },
      animation: {
        'pulse-glow': 'pulseGlow 2.5s infinite ease-in-out',
        'float': 'float 4s ease-in-out infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': {
            boxShadow: '0 0 20px rgba(255, 45, 57, 0.45), 0 0 40px rgba(255, 45, 57, 0.2)',
          },
          '50%': {
            boxShadow: '0 0 35px rgba(255, 45, 57, 0.75), 0 0 65px rgba(247, 146, 0, 0.35)',
          },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
