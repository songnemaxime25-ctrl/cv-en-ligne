/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#050816",
        secondaryBg: "#111827",
        primary: "#6C63FF",
        secondary: "#8B5CF6",
        textmain: "#FFFFFF",
        graytext: "#94A3B8",
        bordercolor: "#1E293B"
      },
      fontFamily: {
        sora: ['Sora', 'sans-serif'],
        instrument: ['Instrument Serif', 'serif'],
        fira: ['Fira Code', 'monospace']
      },
      borderRadius: {
        '2rem': '2rem',
        '3rem': '3rem',
        '4rem': '4rem',
      },
      transitionTimingFunction: {
        'magnetic': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        'bounce-elastic': 'cubic-bezier(0.34, 1.56, 0.64, 1)'
      }
    },
  },
  plugins: [],
}
