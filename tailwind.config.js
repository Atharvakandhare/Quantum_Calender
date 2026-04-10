/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
      },
      colors: {
        accent: {
          cyan: '#00f2ff',
          purple: '#bc13fe',
          pink: '#ff0080',
        },
        space: {
          darker: '#050505',
          dark: '#0a0a0c',
          card: 'rgba(15, 15, 20, 0.7)',
        }
      },
      backgroundImage: {
        'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0) 100%)',
      },
      boxShadow: {
        'neon-cyan': '0 0 10px rgba(0, 242, 255, 0.3)',
        'neon-purple': '0 0 10px rgba(188, 19, 254, 0.3)',
      }
    },
  },
  plugins: [],
}
